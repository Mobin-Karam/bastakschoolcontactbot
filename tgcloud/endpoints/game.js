import {db,EndpointError} from 'sdk';
import {sql} from 'sdk/db';
const OWNER=1030999487;
const fail=s=>{throw new EndpointError(s,{code:'INVALID'});};
const str=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
export default async function(input,ctx){
 const u=ctx.initData?.user;if(!u?.id)fail('ورود از تلگرام الزامی است');const id=u.id,admin=id===OWNER,a=input?.action;
 if(!admin&&!await db.get(sql`SELECT id FROM access_grants WHERE id=${id}`))fail("ابتدا با رمز در ربات وارد شوید");
 const player=await db.get(sql`SELECT id,name FROM game_players WHERE id=${id}`);
 if(a==='me')return {admin,player};
 if(a==='register'){if(!player)fail('ابتدا شماره خود را در ربات ثبت کنید');const name=str(input.name,100);if(!name)fail('نام را وارد کنید');await db.run(sql`UPDATE game_players SET name=${name},username=${u.username||''} WHERE id=${id}`);return {ok:true};}
 if(a==='create'){if(!admin)fail('دسترسی ندارید');const title=str(input.title,150),kind=input.kind;if(!title||!['quiz','poll'].includes(kind)||!Array.isArray(input.questions))fail('اطلاعات نامعتبر');const qs=input.questions.map(q=>({text:str(q?.text,500),options:Array.isArray(q?.options)?q.options.map(x=>str(x,200)):[],correct:kind==='quiz'?q?.correct:null}));if((kind==='quiz'?qs.length<5:qs.length!==1)||qs.some(q=>!q.text||q.options.length<2||q.options.length>10||q.options.some(x=>!x)|| (kind==='quiz'&&(!Number.isInteger(q.correct)||q.correct<0||q.correct>=q.options.length))))fail('سؤالات یا گزینه‌ها ناقص هستند');await db.run(sql`INSERT INTO game_events(kind,title,body) VALUES(${kind},${title},${JSON.stringify(qs)})`);return {ok:true};}
 if(!admin&&!player?.name)fail('ابتدا ثبت‌نام را کامل کنید');
 if(a==='list'){return db.all(sql`SELECT id,kind,title,status FROM game_events ORDER BY id DESC`);}
 if(a==='players'){if(!admin)fail('دسترسی ندارید');return db.all(sql`SELECT id,name,username,phone FROM game_players WHERE name<>'' ORDER BY name`);}
 const eid=Number(input.id);if(!Number.isSafeInteger(eid))fail('شناسه نامعتبر');const e=await db.get(sql`SELECT * FROM game_events WHERE id=${eid}`);if(!e)fail('یافت نشد');const qs=JSON.parse(e.body);
 if(a==='close'){if(!admin)fail('دسترسی ندارید');await db.run(sql`UPDATE game_events SET status='closed' WHERE id=${eid}`);return {ok:true};}
 if(a==='detail'){const entry=await db.get(sql`SELECT score FROM game_entries WHERE key=${`${eid}:${id}`}`);return {id:e.id,title:e.title,kind:e.kind,status:e.status,questions:qs.map(({text,options})=>({text,options})),entry};}
 if(a==='submit'){if(!player?.name||admin)fail('ثبت‌نام لازم است');const ans=input.answers;if(!Array.isArray(ans)||ans.length!==qs.length||ans.some((x,i)=>!Number.isInteger(x)||x<0||x>=qs[i].options.length))fail('پاسخ نامعتبر');const score=e.kind==='quiz'?ans.reduce((n,x,i)=>n+(x===qs[i].correct?1:0),0):0;const r=await db.run(sql`INSERT INTO game_entries(key,event,uid,answers,score,created) SELECT ${`${eid}:${id}`},${eid},${id},${JSON.stringify(ans)},${score},${Date.now()} WHERE EXISTS(SELECT 1 FROM game_events WHERE id=${eid} AND status='open') ON CONFLICT(key) DO NOTHING`);if(!r.rowsAffected){const previous=await db.get(sql`SELECT score FROM game_entries WHERE key=${`${eid}:${id}`}`);if(previous)return {score:previous.score,alreadySubmitted:true};fail('مسابقه بسته است');}return {score};}
 if(a==='results'){const total=(await db.get(sql`SELECT count(*) AS n FROM game_players WHERE name<>'' AND id<>${OWNER}`)).n;const votes=(await db.get(sql`SELECT count(*) AS n FROM game_entries WHERE event=${eid}`)).n;if(e.kind==='quiz'){const ranks=await db.all(sql`SELECT p.name,g.score FROM game_entries g JOIN game_players p ON p.id=g.uid WHERE g.event=${eid} ORDER BY g.score DESC,g.created ASC,g.uid ASC LIMIT 100`);return {total,votes,ranks};}const rows=await db.all(sql`SELECT answers, count(*) AS n FROM game_entries WHERE event=${eid} GROUP BY answers`);const counts=qs[0].options.map(()=>0);for(const r of rows)counts[JSON.parse(r.answers)[0]]+=r.n;return {total,votes,options:qs[0].options,counts};}
 fail('عملیات نامعتبر');
}
