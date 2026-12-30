import {update} from '../storage.js'
export default async function handler(req,res){
 const key=process.env.IG_IMPORT_KEY?.trim()
 if(!key||req.method!=='POST'||req.headers.authorization!=='Bearer '+key)return res.status(403).end()
 const {name,date}=req.body||{}
 if(typeof name!=='string'||!name.trim()||name.length>100||!/^20\d\d-\d\d-\d\d$/.test(date))return res.status(400).end()
 await update(d=>{
  if(d.instagram.some(m=>m.name===name&&m.date===date))return false
  d.instagram.push({name,date,type:'HBD'})
 })
 res.json({ok:true})
}
