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
const positions=new Map()
let drag=null,redraw=false,layer=0
function putBubble(node,x,y){
 const px=node.offsetWidth/2+12,py=node.offsetHeight/2+19
 const w=sky.clientWidth,h=sky.clientHeight
 x=Math.max(px,Math.min(w-px,x))
 const form=$('flow').getBoundingClientRect(),left=sky.getBoundingClientRect().left
 const aboveForm=x+px>form.left-left&&x-px<form.right-left
 const bottom=aboveForm?form.top-sky.getBoundingClientRect().top:h
 y=Math.max(66+py,Math.min(bottom-py,y))
 node.style.left=x+'px'
 node.style.top=y+'px'
 return {x:x/w,y:y/h}
}
sky.addEventListener('pointerdown',e=>{
 const node=e.target.closest('.bubble')
 if(!node||drag||!e.isPrimary||e.button!==0)return
 e.preventDefault()
 node.setPointerCapture(e.pointerId)
 node.classList.add('held')
 node.style.zIndex=++layer
 drag={node,startX:e.clientX,startY:e.clientY,id:e.pointerId,x:parseFloat(node.style.left)-e.clientX,y:parseFloat(node.style.top)-e.clientY}
})
sky.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<6)return
 drag.moved=true
 const {node,x,y}=drag
 positions.set(node.dataset.key,putBubble(node,x+e.clientX,y+e.clientY))
})
function drop(e){
 if(!drag||drag.id!==e.pointerId)return
 drag.node.classList.remove('held')
 if(e.type==='pointerup'&&!drag.moved){
  const item=JSON.parse(drag.node.dataset.key)
  book.classList.add('single')
  wall.replaceChildren(bubble({name:item[0],message:item[1]},Number(drag.node.dataset.index)))
  book.querySelector('header').firstChild.textContent='Ucapan ♡'
  book.showModal()
  book.scrollTop=0
 }
 drag=null
 if(redraw)drawSky()
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])sky.addEventListener(type,drop)

function drawSky(){
 if(drag){redraw=true;return}
 redraw=false
 const narrow=innerWidth<681,w=sky.clientWidth,h=sky.clientHeight
 const points=narrow?[[19,.26],[81,.38],[18,.58],[81,.82],[19,.84],[80,.03],[24,-.46]]:[[18,.18],[80,.28],[12,.62],[87,.73],[23,.91],[77,-.11],[23,-.12],[74,.53],[25,.44],[84,1.02]]
 sky.replaceChildren()
 for(let i=0;i<Math.min(feed.length,narrow?12:24);i++){
  const idx=(offset+i)%feed.length
  const node=bubble(feed[idx],idx)
  const [x,y]=points[i]||[10+(i*37)%80,(i*.618)%1]
  node.style.setProperty('--speed',3+i%5*.77+'s')
  node.style.setProperty('--delay',-i*1.33+'s')
  node.dataset.index=idx
  node.classList.toggle('long',feed[idx].message.length>85)
  sky.append(node)
  if(node.offsetHeight>Math.max(200,innerHeight*.42))node.classList.add('huge')
  node.dataset.key=JSON.stringify([feed[idx].name,feed[idx].message])
  const pos=positions.get(node.dataset.key)
  if(pos)putBubble(node,pos.x*w,pos.y*h)
  else putBubble(node,w*x/100,stage.offsetTop+stage.offsetHeight*y)
 }
}
function setFeed(items){
 if(JSON.stringify(items)===JSON.stringify(feed))return
 feed=items;offset=0
 $('total').textContent=feed.length
 if(!book.classList.contains('single'))wall.replaceChildren(...feed.map(bubble).reverse())
 drawSky()
}
async function loadWishes(){
 if(document.hidden)return
 try{
  const r=await fetch('/api/wishes')
  if(r.ok)setFeed(await r.json())
 }catch{}
}
$('clouds').onclick=()=>{
 book.classList.remove('single')
 book.querySelector('header').firstChild.textContent='Semua ucapan ♡'
 wall.replaceChildren(...feed.map(bubble).reverse())
 book.showModal()
 book.scrollTop=0
}
$('dismiss').onclick=()=>book.close()
new ResizeObserver(drawSky).observe(stage)
new ResizeObserver(drawSky).observe($('page'))
$('letter').addEventListener('toggle',drawSky)
loadWishes()
setInterval(loadWishes,30000)
document.addEventListener('visibilitychange',loadWishes)
setInterval(()=>{
 if(!drag&&!document.hidden&&!reduced&&feed.length>sky.childElementCount){
  offset=(offset+1)%feed.length;drawSky()
 }
},7000)

