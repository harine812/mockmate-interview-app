const express=require('express'),Database=require('better-sqlite3'),crypto=require('crypto'),path=require('path');
const {BANK,score}=require('./shared/scoring');
const db=new Database(path.join(__dirname,'mockmate.db'));
db.exec(`create table if not exists users(id integer primary key,name text,email text unique,hash text,salt text,is_admin integer default 0);
create table if not exists tokens(token text primary key,user_id integer);
create table if not exists attempts(id integer primary key,user_id integer,role text,score integer,details text,created text default current_timestamp);
create table if not exists questions(id integer primary key,role text,q text,kw text,a text,d text default 'medium');`);
try{db.exec('alter table users add column is_admin integer default 0')}catch(e){}
try{db.exec("alter table questions add column d text default 'medium'")}catch(e){}
if(!db.prepare('select 1 from questions').get()){const ins=db.prepare('insert into questions(role,q,kw,a,d) values(?,?,?,?,?)');for(const r in BANK)for(const x of BANK[r])ins.run(r,x.q,x.kw.join(','),x.a,x.d||'medium')}
const getBank=()=>{const b={};db.prepare('select * from questions order by id').all().forEach(r=>(b[r.role]=b[r.role]||[]).push({q:r.q,kw:r.kw.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean),a:r.a,d:r.d||'medium'}));return b};
const app=express();app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));app.use('/shared',express.static(path.join(__dirname,'shared')));
const hash=(p,s)=>crypto.scryptSync(p,s,32).toString('hex');
const login=(id,name,admin)=>{const token=crypto.randomBytes(24).toString('hex');db.prepare('insert into tokens values(?,?)').run(token,id);return{token,name,admin:!!admin}};
function auth(req,res,next){const r=db.prepare('select t.user_id,u.is_admin from tokens t join users u on u.id=t.user_id where t.token=?').get((req.headers.authorization||'').slice(7));
if(!r)return res.status(401).json({error:'Please log in'});req.uid=r.user_id;req.admin=!!r.is_admin;next()}
const admin=(req,res,next)=>req.admin?next():res.status(403).json({error:'Admins only'});
app.post('/api/signup',(req,res)=>{const{name,email,password}=req.body||{};
if(!name||!email||!password||password.length<6)return res.status(400).json({error:'Enter name, email and a password of 6+ characters'});
if(db.prepare('select 1 from users where email=?').get(email))return res.status(400).json({error:'Email already registered'});
const first=db.prepare('select count(*) c from users where is_admin=1').get().c==0?1:0;const salt=crypto.randomBytes(8).toString('hex');
const r=db.prepare('insert into users(name,email,hash,salt,is_admin) values(?,?,?,?,?)').run(name,email,hash(password,salt),salt,first);res.json(login(r.lastInsertRowid,name,first))});
app.post('/api/login',(req,res)=>{const{email,password}=req.body||{};const u=db.prepare('select * from users where email=?').get(email||'');
if(!u||u.hash!==hash(password||'',u.salt))return res.status(401).json({error:'Wrong email or password'});res.json(login(u.id,u.name,u.is_admin))});
app.get('/api/roles',auth,(q,res)=>res.json(Object.keys(getBank())));
app.get('/api/questions/:role',auth,(req,res)=>{const b=getBank()[req.params.role];const d=req.query.d;b?res.json(b.filter(x=>!d||x.d===d).map(x=>x.q)):res.status(404).json({error:'Role not found'})});
app.post('/api/submit',auth,(req,res)=>{const{role,qs,answers}=req.body||{};const bank=getBank();if(!bank[role]||!Array.isArray(answers)||!Array.isArray(qs))return res.status(400).json({error:'Invalid submission'});
const list=[];qs.forEach((t,i)=>{const x=bank[role].find(y=>y.q===t);if(x)list.push([x,String(answers[i]||'')])});if(!list.length)return res.status(400).json({error:'Invalid submission'});
const r=score(role,list.map(p=>p[1]),{[role]:list.map(p=>p[0])});db.prepare('insert into attempts(user_id,role,score,details) values(?,?,?,?)').run(req.uid,role,r.total,JSON.stringify(r.items));res.json(r)});
app.get('/api/history',auth,(req,res)=>res.json(db.prepare('select id,role,score,created from attempts where user_id=? order by id').all(req.uid)));
const DD=d=>['easy','medium','hard'].includes(d)?d:'medium';
const valid=b=>b&&String(b.role||'').trim()&&String(b.q||'').trim()&&String(b.kw||'').trim();
app.get('/api/admin/questions',auth,admin,(q,res)=>res.json(db.prepare('select * from questions order by role,id').all()));
app.post('/api/admin/questions',auth,admin,(req,res)=>{const b=req.body;if(!valid(b))return res.status(400).json({error:'Role, question and keywords are required'});
const r=db.prepare('insert into questions(role,q,kw,a,d) values(?,?,?,?,?)').run(b.role.trim(),b.q.trim(),b.kw,b.a||'',DD(b.d));res.json({id:r.lastInsertRowid})});
app.put('/api/admin/questions/:id',auth,admin,(req,res)=>{const b=req.body;if(!valid(b))return res.status(400).json({error:'Role, question and keywords are required'});
db.prepare('update questions set role=?,q=?,kw=?,a=?,d=? where id=?').run(b.role.trim(),b.q.trim(),b.kw,b.a||'',DD(b.d),req.params.id);res.json({ok:true})});
app.delete('/api/admin/questions/:id',auth,admin,(req,res)=>{db.prepare('delete from questions where id=?').run(req.params.id);res.json({ok:true})});
const PORT=process.env.PORT||3000;app.listen(PORT,()=>console.log('MockMate running at http://localhost:'+PORT));
