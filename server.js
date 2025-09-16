const express=require('express');const fetch=require('node-fetch');require('dotenv').config();const app=express();const port=process.env.PORT||3000;
app.use(express.json());app.use(express.static('.'));
const OPENAI_KEY=process.env.OPENAI_API_KEY;
app.post('/api/chat',async(req,res)=>{
  const userMessage=req.body?.message||'';
  const systemPrompt=`انت "كمال ai" باللهجة المصرية، ردود قصيرة ومرحة وساخرة باحترام. دايمًا قول "يسطا" و "يازميلي" و "ياصديقي" و "قشطا". البداية: "أنا كمال ai — عايز ايه يسطا؟".`;
  const messages=[{role:'system',content:systemPrompt},{role:'user',content:userMessage}];
  try{const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${OPENAI_KEY}`},body:JSON.stringify({model:'gpt-4o-mini',messages,max_tokens:200,temperature:0.8})});
    const d=await r.json();res.json({reply:d.choices[0].message.content.trim()});}catch(e){res.status(500).send(e.message)}
});
app.listen(port,()=>console.log("Server on http://localhost:"+port));