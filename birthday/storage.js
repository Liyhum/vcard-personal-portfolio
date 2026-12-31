import {get,put,BlobPreconditionFailedError} from '@vercel/blob'
const path='ulang-tahun.json'
export async function read(){
 // Compressed responses carry weak ETags that cannot be used with If-Match.
 const r=await get(path,{access:'private',useCache:false,headers:{'Accept-Encoding':'identity'}})
 return r?{value:await new Response(r.stream).json(),etag:r.blob.etag}:{value:{count:0,messages:[],instagram:[]}}
}
let queue=Promise.resolve()
export function update(edit){
 const task=queue.then(()=>writeLatest(edit))
 queue=task.catch(()=>{})
 return task
}
async function writeLatest(edit){
 for(let i=0;i<6;i++){
  const {value,etag}=await read()
  const previous=value.messages.map(m=>JSON.stringify(m))
  if(edit(value)===false)return value
  // Guestbook writes must only append. Fail closed before touching the blob.
  if(previous.some((entry,i)=>JSON.stringify(value.messages[i])!==entry)){
   throw Error('Refusing to overwrite existing guestbook entries')
  }
  try{
   await put(path,JSON.stringify(value),{access:'private',contentType:'application/json',addRandomSuffix:false,allowOverwrite:!!etag,ifMatch:etag})
   return value
  }catch(e){const conflict=e instanceof BlobPreconditionFailedError||e.name==='BlobPreconditionFailedError'||/ETag mismatch/i.test(e.message)
   if(!conflict||i===5)throw e}
  await new Promise(r=>setTimeout(r,(0.5+Math.random())*Math.min(450,60*2**i)))
 }
}

