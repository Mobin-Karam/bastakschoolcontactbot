const tg=window.Telegram?.WebApp;
const pending=new Map();
export function call(action,data={}){
 const read=['me','list','detail','results','players'].includes(action), key=JSON.stringify([action,data]);
 if(read&&pending.has(key))return pending.get(key);
 const job=new Promise((resolve,reject)=>{if(!tg?.Serverless?.call)return reject(Error('مینی‌اپ را از تلگرام باز کنید.'));const timer=setTimeout(()=>reject(Error('زمان انتظار تمام شد؛ دوباره تلاش کنید.')),15000);try{tg.Serverless.call('game',{action,...data},(err,result)=>{clearTimeout(timer);err?reject(Error(err.message)):resolve(result)})}catch(e){clearTimeout(timer);reject(e)}});
 if(read){pending.set(key,job);job.then(()=>pending.delete(key),()=>pending.delete(key))}return job;
}
