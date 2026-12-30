const sky=$('sky'), book=$('book'), wall=$('wall')
let feed=[],offset=0
function bubble(item,i){
 const node=document.createElement('div'),name=document.createElement('b'),msg=document.createElement('span')
 node.className='bubble'
 name.textContent=item.name
 msg.textContent=item.message
 node.style.setProperty('--tint',['#fff0a9','#ffe1ed','#d1f6ee','#ecdeff','#ffdfcb','#dcf1ff','#ffdae6'][i%7])
 node.append(name,msg)
 return node
}
function drawSky(){
 const narrow=innerWidth<681,w=sky.clientWidth,h=sky.clientHeight
 const points=narrow?[[19,.26],[81,.38],[18,.58],[81,.82],[19,.84],[80,.03],[24,-.46]]:[[18,.18],[80,.28],[12,.62],[87,.73],[23,.91],[77,-.11],[23,-.12],[74,.53],[25,.44],[84,1.02]]
 sky.replaceChildren()
 for(let i=0;i<Math.min(feed.length,narrow?12:24);i++){
  const idx=(offset+i)%feed.length
  const node=bubble(feed[idx],idx)
  const [x,y]=points[i]||[10+(i*37)%80,(i*.618)%1]
  node.style.setProperty('--speed',3+i%5*.77+'s')
  node.style.setProperty('--delay',-i*1.33+'s')
  sky.append(node)
  const pad=node.offsetWidth/2+12
  node.style.left=Math.max(pad,Math.min(w-pad,w*x/100))+'px'
  node.style.top=Math.min(h-node.offsetHeight/2-10,Math.max(96,stage.offsetTop+stage.offsetHeight*y))+'px'
 }
}
function setFeed(items){
 if(JSON.stringify(items)===JSON.stringify(feed))return
 feed=items;offset=0
 $('total').textContent=feed.length
 wall.replaceChildren(...feed.map(bubble).reverse())
 drawSky()
}
async function loadWishes(){
 if(document.hidden)return
 try{
  const r=await fetch('/api/wishes')
  if(r.ok)setFeed(await r.json())
 }catch{}
}
$('clouds').onclick=()=>book.showModal()
$('dismiss').onclick=()=>book.close()
new ResizeObserver(drawSky).observe(stage)
new ResizeObserver(drawSky).observe($('page'))
$('letter').addEventListener('toggle',drawSky)
loadWishes()
setInterval(loadWishes,30000)
document.addEventListener('visibilitychange',loadWishes)
setInterval(()=>{
 if(!document.hidden&&!reduced&&feed.length>sky.childElementCount){
  offset=(offset+1)%feed.length;drawSky()
 }
},7000)

