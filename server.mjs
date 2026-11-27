import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app=express(); app.use(cors()); app.use(express.json());
const __dirname=path.dirname(fileURLToPath(import.meta.url));
const port=Number(process.env.PORT||3000);
const client=process.env.OPENAI_API_KEY?new OpenAI({apiKey:process.env.OPENAI_API_KEY}):null;
app.get('/api/health',(_,res)=>res.json({ok:true,service:'inngest-compatible-decision-runner'}));
async function decide(prompt){
  if(client){const r=await client.chat.completions.create({model:process.env.OPENAI_MODEL||'gpt-4o-mini',temperature:0,max_tokens:4,messages:[{role:'system',content:'Return exactly YES or NO.'},{role:'user',content:prompt}]});return /YES/i.test(r.choices[0]?.message?.content||'')?'YES':'NO'}
  const noWords=['not','no','refund','bug','broken','issue','complaint','support'];
  return noWords.some(word=>prompt.toLowerCase().includes(word))?'NO':'YES';
}
app.post('/api/execute',async(req,res)=>{
  const {nodes=[],edges=[],startId='start'}=req.body||{};
  if(!nodes.length)return res.status(400).json({error:'No workflow nodes provided'});
  const map=new Map(nodes.map(n=>[n.id,n])); const state={}; const logs=[]; const visited=[]; let current=startId;
  const started=Date.now();
  try{
    while(current && map.has(current) && visited.length<nodes.length+2){
      const node=map.get(current); state[current]='active'; const t=Date.now(); const decision=await decide(node.data?.prompt||'Should this continue?');
      const branch=decision==='YES'?'yes':'no'; const next=edges.find(e=>e.source===current && (e.sourceHandle||e.data?.branch?.toLowerCase())===branch);
      state[current]='completed'; visited.push(current); logs.push({nodeId:current,nodeTitle:node.data?.title||current,prompt:node.data?.prompt,decision,path:branch.toUpperCase(),duration:Date.now()-t}); current=next?.target;
      if(!next)break;
    }
    for(const n of nodes)if(!state[n.id])state[n.id]='skipped';
    res.json({ok:true,result:`Completed in ${Date.now()-started}ms`,states:state,logs,visited,usedModel:Boolean(client)});
  }catch(error){if(current)state[current]='failed';res.status(500).json({error:error.message,states:state,logs,visited})}
});
app.use(express.static(path.join(__dirname,'dist'))); app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'dist','index.html')));
app.listen(port,'0.0.0.0',()=>console.log(`Decision Flow server listening on ${port}`));
