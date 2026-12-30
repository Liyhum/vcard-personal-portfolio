const sky=$('sky'), book=$('book'), wall=$('wall')
let feed=[],offset=0
function bubble(item,i){
 const node=document.createElement('div'),name=document.createElement('b'),msg=document.createElement('span')
 node.className='bubble'
 name.textContent=item.name
 msg.textContent=item.message
 node.style.setProperty('--tint',['#ffcf6d','#fff9ec','#b5dafa','#f9fcff','#ffbe83','#cae7ff','#fff5d9'][i%7])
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
function openGreeting(node){
  const item=JSON.parse(node.dataset.key)
  book.classList.add('single')
  wall.replaceChildren(bubble({name:item[0],message:item[1]},Number(node.dataset.index)))
  book.querySelector('header').firstChild.textContent='Ucapan ★'
  book.showModal()
  book.scrollTop=0
}
function drop(e){
 if(!drag||drag.id!==e.pointerId)return
 drag.node.classList.remove('held')
 if(e.type==='pointerup'&&!drag.moved){
  openGreeting(drag.node)
 }
 drag=null
 if(redraw)drawSky()
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])sky.addEventListener(type,drop)

function drawSky(){
 if(drag){redraw=true;return}
 redraw=false
 const narrow=innerWidth<681,w=sky.clientWidth,h=sky.clientHeight
 const points=narrow?[[19,.27],[81,.42],[17,.59],[83,.73],[23,.91],[81,.08],[22,.01],[79,.99]]:[[18,.18],[80,.28],[12,.62],[87,.73],[23,.91],[77,-.11],[23,-.12],[74,.53],[25,.44],[84,1.02]]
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
  const msg=node.querySelector('span')
  if(msg.scrollHeight>msg.clientHeight+1||feed[idx].message.length>75){
   const more=document.createElement('button')
   more.type='button'
   more.textContent='Lihat selengkapnya'
   more.setAttribute('aria-haspopup','dialog')
   more.onclick=e=>{if(!e.detail&&!book.open)openGreeting(node)}
   node.append(more)
  }
  node.dataset.key=JSON.stringify([feed[idx].name,feed[idx].message])
  const pos=positions.get(node.dataset.key)
  if(pos)putBubble(node,pos.x*w,pos.y*h)
  else if(i<8){
   const col=i%2,row=Math.floor(i/2)
   if(narrow){
    const start=stage.offsetTop+9,end=$('flow').offsetTop-12
    const mid=start+(row+.5)*(end-start)/4
    const edge=node.offsetWidth/2+11+(i%3)*3
    putBubble(node,col?w-edge:edge,mid)
   }else{
    const middle=col?[.17,.40,.62,.84]:[.31,.54,.77,.1]
    const side=Math.min(w*.225,Math.max(node.offsetWidth/2+16,(w-410)/4))
    putBubble(node,col?w-side:side,80+middle[row]*(h-110))
   }
  }else putBubble(node,w*x/100,stage.offsetTop+stage.offsetHeight*y)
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
 book.querySelector('header').firstChild.textContent='Semua ucapan ★'
 wall.replaceChildren(...feed.map(bubble).reverse())
 book.showModal()
 book.scrollTop=0
}
$('dismiss').onclick=()=>book.close()
document.fonts.ready.then(drawSky)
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

