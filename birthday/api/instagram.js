import {update} from '../storage.js'
export default async function handler(req,res){
 const key=process.env.IG_IMPORT_KEY?.trim()
 if(!key||req.method!=='POST'||req.headers.authorization!=='Bearer '+key)return res.status(403).end()
 const {name,date,message,approved}=req.body||{}
 if(typeof name!=='string'||!name.trim()||name.length>100||typeof date!=='string'||!/^20\d\d-\d\d-\d\d$/.test(date))return res.status(400).end()
 if(message!==undefined&&(approved!==true||typeof message!=='string'||message.length>3000))return res.status(400).end()
 await update(d=>{
  let entry=d.instagram.find(m=>m.name===name&&m.date===date)
  if(!entry){
   if(message==='')return false
   entry={name,date,type:'HBD'}
   d.instagram.push(entry)
  }else if(message===undefined||entry.publishedText===message)return false
  if(message)entry.publishedText=message
  else delete entry.publishedText
 })
 res.json({ok:true})
}
