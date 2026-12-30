import {update} from '../storage.js'
const recent=new Map()
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 if(req.method!=='POST')return res.status(405).end()
 if(req.headers['sec-fetch-site']!=='same-origin'||!req.headers['content-type']?.startsWith('application/json'))return res.status(403).end()
 const {name,message}=req.body||{}
 if(typeof name!=='string'||typeof message!=='string'||!name.trim()||!message.trim()||name.length>24||message.length>320)return res.status(400).end()
 const ip=req.headers['x-real-ip']||req.headers['x-forwarded-for']
 const now=Date.now()
 for(const [k,t] of recent)if(now-t>4000)recent.delete(k)
 if(recent.has(ip))return res.status(429).end()
 recent.set(ip,now)
 await update(d=>{
  if(d.messages.some(m=>m.public===(req.body.public===true)&&m.name===name.trim()&&m.message===message.trim()))return false
  if(d.messages.length>=2500)throw Error('full')
  d.messages.push({public:req.body.public===true,name:name.trim(),message:message.trim(),at:new Date().toISOString()})
 })
 res.json({ok:true})
}

