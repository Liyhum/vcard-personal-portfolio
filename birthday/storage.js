import {get,put,BlobPreconditionFailedError} from '@vercel/blob'
const path='ulang-tahun.json'
export async function read(){
 const r=await get(path,{access:'private',useCache:false})
 return r?{value:await new Response(r.stream).json(),etag:r.blob.etag}:{value:{count:0,messages:[],instagram:[]}}
}
export async function update(edit){
 for(let i=0;i<6;i++){
  const {value,etag}=await read()
  if(edit(value)===false)return value
  try{
   await put(path,JSON.stringify(value),{access:'private',contentType:'application/json',addRandomSuffix:false,allowOverwrite:!!etag,ifMatch:etag})
   return value
  }catch(e){if(!(e instanceof BlobPreconditionFailedError)||i===5)throw e}
  await new Promise(r=>setTimeout(r,50+Math.random()*150))
 }
}
