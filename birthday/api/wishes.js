import {read} from '../storage.js'
export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).end()
 const {value}=await read()
 const feed=value.instagram.filter(m=>m.type==='HBD').map(m=>({name:'@'+m.name,message:m.publishedText||'HBD ♡'}))
 for(const m of value.messages){
  if(m.public===true)feed.push({name:m.name,message:m.message})
 }
 res.setHeader('Cache-Control','public, max-age=0, s-maxage=10')
 res.json(feed)
}

