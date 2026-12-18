const endpoint='https://malaca1511-scores.todak-5944.chatgpt.site/api/scores';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 const post=req.method==='POST';
 if(!post&&req.method!=='GET')return res.status(405).end();
 if(post&&(!req.headers['content-type']?.startsWith('application/json')||req.headers['sec-fetch-site']==='cross-site')){
  return res.status(403).json({error:'Invalid submission'})
 }
 try{
  const url=endpoint+(!post&&req.query.start==='1'?'?start=1':'');
  const {name,ticket,score,wave}=req.body||{};
  const response=await fetch(url,{
   method:req.method,redirect:'error',signal:AbortSignal.timeout(9500),
   ...(post?{headers:{'Content-Type':'application/json'},body:JSON.stringify({name,ticket,score,wave})}:{})
  });
  return res.status(response.status).json(await response.json())
 }catch{
  return res.status(503).json({error:'Leaderboard unavailable'})
 }
}
