import {update,read} from '../storage.js'
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 if(req.method==='GET')return res.json({count:(await read()).value.count})
 if(req.method!=='POST'||req.headers['sec-fetch-site']!=='same-origin')return res.status(403).end()
 const {count}=await update(d=>{d.count++})
 res.json({count})
}
