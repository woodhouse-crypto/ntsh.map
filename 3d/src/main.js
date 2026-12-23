import {Landmark,BookOpen,Atom,Palette,School,House,Footprints,Dumbbell,Waves,Dribbble,Volleyball,CircleDot,Clover,Flower2,Trees,Leaf,DoorOpen,PanelLeftClose,Search,X,List,MapPin,Pause,Maximize,Minimize,Play,Plus,Minus,CircleHelp,Rotate3d,Mouse,Move,ZoomIn,ChevronRight,Map,ArrowRight,Target} from 'lucide'
import {createCache} from './cache.js'
import {T,v,scene,world,lights,flush,rad,PI,tau,mix} from './model.js'
import {terrain,finishTerrain} from './ground.js'
import {buildings} from './architecture.js'
import {landscape,obstacles} from './landscape.js'
import {populate,animateLife,actors} from './life.js'
import {places,byId,cats} from './places.js'
import {portrait,crest,carpic} from './art.js'
const $=id=>document.getElementById(id)
const icons={Landmark,BookOpen,Atom,Palette,School,House,Footprints,Dumbbell,Waves,Dribbble,Volleyball,CircleDot,Clover,Flower2,Trees,Leaf,DoorOpen,PanelLeftClose,Search,X,List,MapPin,Pause,Maximize,Minimize,Play,Plus,Minus,CircleHelp,Rotate3d,Mouse,Move,ZoomIn,ChevronRight,Map,ArrowRight,Target}
function icon(n){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+icons[n].map(([tag,obj])=>'<'+tag+' '+Object.entries(obj).map(([k,val])=>k+'="'+val+'"').join(' ')+'/>').join('')+'</svg>'}
document.querySelectorAll('[data-i]').forEach(el=>{el.innerHTML=icon(el.dataset.i);if(el.title)el.setAttribute('aria-label',el.title)})
document.querySelectorAll('.crest').forEach(el=>el.innerHTML=crest)
document.querySelector('#quickFriend span').innerHTML=portrait(false)
document.querySelector('.duo').innerHTML=portrait(true)+portrait(false)
const map=$('view'),tips=$('tips'),details=$('details'),query=$('query')
const clamp=(n,l,r)=>Math.min(r,Math.max(l,n)),mobile=matchMedia('(max-width:850px),(max-height:570px)')
let renderer,camera=new T.PerspectiveCamera(), W,H,CX,CY,usable,availH
let showTags=true,paused=false,sel=null,speaker=null,cat=0,plan=false,previousPitch=48,autoView='home',intro=true
let state={x:568,y:0,z:768,pitch:48,yaw:7,span:1350},tween=null,dirty=true

function metrics(){
 W=innerWidth;H=innerHeight;let side=$('panel').getBoundingClientRect()
 let left=mobile.matches?0:side.right
 usable=W-left-(W<630?14:W<1000?47:68)
 availH=H-(W<630?132:H<570?64:85)
 CX=left+usable*.5+(W<630?6:11);CY=H*.486
 if(W<630)CY=H*.46
 document.body.style.setProperty('--center',CX+'px')
}
function overview(){
 let ratio=usable/availH
 let yaw=plan?0:clamp((ratio-.92)*15,0,8)
 let pitch=plan?89.97:clamp(Math.asin(Math.min(.935,.94/ratio))/rad,34,66)
 let sn=Math.sin(yaw*rad),cs=Math.cos(yaw*rad)
 let width=1216*cs+1296*sn,height=(1296*cs+1216*sn)*Math.sin(pitch*rad)+51
 let span=Math.max(width*H/usable*(plan?1.03:1.082),height*H/availH*(plan?1:1.038))
 return {x:568,y:14,z:plan?768:814,pitch,yaw,span}
}
function destination(p){
 let yaw=plan?0:p.yaw, pitch=plan?89.97:p.pitch
 const spanW=(p.w*Math.cos(yaw*rad)+p.d*Math.abs(Math.sin(yaw*rad)))*H/usable
 const spanH=(p.d*Math.cos(yaw*rad)+p.w*Math.abs(Math.sin(yaw*rad)))*Math.sin(pitch*rad)+p.h*Math.cos(pitch*rad)
 let span=Math.max(spanW*1.54,spanH*1.74,235)
 const zoff=clamp(details.offsetHeight/H*.58,0,.17)*span/Math.sin(pitch*rad)
 return {x:p.x+zoff*Math.sin(yaw*rad),y:p.h*.37,z:p.z+zoff*Math.cos(yaw*rad),pitch,yaw,span}
}
function characterView(a){
 const {x,z}=a.pivot.position
 let yaw=a.car?(a.vert?32:-31):14,pitch=a.car?38:22
 // Test lines of sight to the feet and face before starting the close-up.
 let best=1e6,chosen=[yaw,pitch]
 for(let py of [pitch,pitch+11,pitch+21]){
  for(let heading of [yaw,-yaw,0,46,-46,73,-73,95,-95,140,-140,180]){
   let sin=Math.sin(heading*rad),cos=Math.cos(heading*rad),rise=Math.tan((py-4)*rad)
   let cost=Math.abs(heading)*.022+Math.abs(py-pitch)*.16
   for(let [X,Z,r,h] of obstacles){
    let along=(X-x)*sin+(Z-z)*cos,side=Math.abs((X-x)*cos-(Z-z)*sin)
    if(along>0&&side<r+12&&along*rise<h+10)cost+=(1+Math.max(0,(r+12-side)))*Math.min(2,(h+10-along*rise)/10)
   }
   for(let {box} of volumes){
    if(box.max.y<12)continue
    for(let offset of [-11,0,11]){
     const pt=new T.Ray(v(x+offset*cos,5,z-offset*sin),v(sin,rise,cos).normalize()).intersectBox(box,new T.Vector3())
     if(pt)cost+=90
    }
   }
   if(cost<best){best=cost;chosen=[heading,py]}
  }
 }
 ;[yaw,pitch]=chosen
 let span=clamp(111*H/usable,134,208)
 let off=span*clamp(details.offsetHeight/H*.52,.07,.17)/Math.sin(pitch*rad)
 return {x:x+Math.sin(yaw*rad)*off,z:z+Math.cos(yaw*rad)*off,y:a.car?6:17,yaw,pitch,span}
}
function fit(mode,instant=false){
 metrics()
 let dest=mode==='place'&&sel?destination(sel):mode==='speak'&&speaker?characterView(speaker):overview()
 autoView=mode
 if(instant){state=dest;tween=null;dirty=true;return}
 fly(dest,mode==='speak'?810:860)
}
function fly(destination,ms=550){
 let start={...state}
 destination.yaw=start.yaw+(destination.yaw-start.yaw+5400+180)%360-180
 tween={start,destination,ms:matchMedia('(prefers-reduced-motion:reduce)').matches?0:ms,begin:performance.now()}
}
function updateCamera(now){
 if(tween){
 let {start,destination,begin,ms}=tween
 let t=ms?clamp((now-begin)/ms,0,1):1
 let k=t*t*t*(t*(6*t-15)+10)
 for(let key in start)state[key]=mix(start[key],destination[key],k)
 if(t>=1)tween=null
 dirty=true
 }
 if(!dirty)return
 const {x,y,z,yaw,pitch,span}=state
 let a=yaw*rad,b=pitch*rad,len=span*(3.32+43*clamp((pitch-81)/9,0,1)),d=len*Math.cos(b)
 camera.position.set(x+d*Math.sin(a),y+len*Math.sin(b),z+d*Math.cos(a))
 camera.up.set(0,1,0);camera.lookAt(x,y,z)
 camera.fov=Math.atan(.5*span/len)*2/rad;camera.near=Math.max(2,len*.13);camera.far=len+2800
 camera.setViewOffset(W,H,W*.5-CX,H*.5-CY,W,H);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 $('compass').firstChild.style.transform='rotate('+yaw+'deg)'
}
function resize(){
 metrics()
 renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(2700000/W/H)));renderer.setSize(W,H,false)
 if(autoView)fit(autoView,true);dirty=true
}
function directory(){
 const term=query.value.trim().toLowerCase()
 $('clear').hidden=!term
 let html=''
 const all=[{id:'all',name:'校園全景',icon:'Map',c:0},...places]
 for(let p of all){
 if((!cat||p.c===cat)&&(!term||p.name.includes(term))){
 html+='<button data-id="'+p.id+'" class="c'+p.c+' '+((sel?sel.id:'all')===p.id&&!speaker?'selected':'')+'"><span class="badge">'+icon(p.icon)+'</span>'+p.name+icon('ChevronRight')+'</button>'
 }}
 $('locations').innerHTML=html||'<div class="empty">找不到地點，試試其他名稱。</div>'
 for(let [i,b] of [...$('categories').children].entries()){b.classList.toggle('active',i===cat);b.setAttribute('aria-pressed',String(i===cat))}
 dirty=true
}
function changeCategory(n){
 cat=n;query.value='';directory();$('locations').scrollTop=0
}
function closePanel(){
 document.body.classList.add('closed');metrics();if(autoView)fit(autoView);dirty=true
}
function prepare(){
 if(mobile.matches)document.body.classList.add('closed')
 tips.hidden=true;details.hidden=false
}
function labelMode(){
 $('plan').textContent=plan?'3D':'2D'
 $('plan').title=plan?'切換回立體地圖':'切換俯視圖'
 $('plan').setAttribute('aria-label',$('plan').title)
}
function home(){
 speaker=null;sel=null;plan=false;labelMode()
 if(mobile.matches)document.body.classList.add('closed')
 details.hidden=true;tips.hidden=false
 changeCategory(0);fit('home')
}
function dismiss(){
 const sp=!!speaker;speaker=null;sel=null;details.hidden=true;tips.hidden=false;directory();autoView=null
 if(sp){if(savedView){plan=savedView.isPlan;delete savedView.isPlan;labelMode();fly(savedView,690);savedView=null}else fit('home')}
}
const closeHTML='<button class="dismiss" title="關閉介紹" aria-label="關閉介紹">'+icon('X')+'</button>'
function go(p){
 if(!p||p.id==='all')return home()
 prepare();sel=p;speaker=null
 details.className='paper c'+p.c;details.innerHTML='<div class="badge">'+icon(p.icon)+'</div><div><h2>'+p.name+'</h2><p>'+p.info+'</p></div>'+closeHTML
 details.querySelector('button').onclick=dismiss
 if((cat&&p.c!==cat)||!p.name.includes(query.value.trim()))changeCategory(0)
 directory()
 $('locations').querySelector('.selected')?.scrollIntoView({block:'nearest'})
 fit('place')
}
let savedView=null
function talk(a){
 if(!speaker)savedView={...state,isPlan:plan}
 prepare();speaker=a;sel=null;directory();plan=false;labelMode()
 details.className='paper'
 details.innerHTML='<span class="avatar">'+(a.car?carpic(a.color):portrait(a.girl))+'</span><div><h2>'+a.name+'</h2><p>'+a.msg+'</p><button class="jump">前往'+byId[a.dest].name+icon('ArrowRight')+'</button></div>'+closeHTML
 details.querySelector('.dismiss').onclick=dismiss;details.querySelector('.jump').onclick=()=>go(byId[a.dest])
 fit('speak')
}
const markers=[],dots=[]
function createLabels(){
 const order=['admin','track','library','gym','science','art','pool','gate','basket','dorm','plaza','zhi','pu','cheng','tennis','volley','euro','chinese','green','west','east']
 for(let [i,id] of order.entries()){
 const p=byId[id],el=document.createElement('button')
 el.className='marker c'+p.c;el.innerHTML='<span></span>'+(i>=19?'側門':p.name);el.title='前往'+p.name;el.onclick=()=>go(p);$('markers').append(el)
 const w=el.offsetWidth,h=el.offsetHeight
 markers.push({p,el,i,w,h})
 }
 for(let n of [0,16,18,21,4,8,11,5,15,12,3,6,7,1,2,9,10,13,14,17,19,20,22,23,24,25,26]){
 let a=actors[n],el=document.createElement('button');el.className='chatdot';el.title='和'+a.name+'聊聊天';el.setAttribute('aria-label',el.title);el.innerHTML='<i></i><i></i><i></i>';el.onclick=()=>talk(a);$('markers').append(el);dots.push({a,el})
 }
}
const project=(x,y,z)=>{let p=v(x,y,z).project(camera);return [(p.x+1)*W*.5,(1-p.y)*H*.5,p.z]}
let bounds=[]
function available(x,y,w,h,pad=5){
 let b=[x-w*.5,y-h,x+w*.5,y]
 if(b[0]<2||b[1]<2||b[2]>W-2||b[3]>H-2)return false
 if(bounds.some(([l,t,r,d])=>b[0]<r+pad&&b[1]<d+pad&&b[2]>l-pad&&b[3]>t-pad))return false
 bounds.push(b);return true
}
function labels(){
 let scale=H/state.span,all=scale>.88||cat||query.value.trim(),tiny=W<630
 bounds=[]
 for(let el of [$('mobileNav'),$('panel'),$('open'),document.querySelector('.righttools'),document.querySelector('.toptools'),details,tips]){
 if(!el.offsetWidth)continue
 let r=el.getBoundingClientRect();bounds.push([r.left,r.top,r.right,r.bottom])
 }
 for(let {el,p,i,w,h} of (sel?[...markers].sort((a,b)=>+(b.p===sel)-+(a.p===sel)):markers)){
 let active=p===sel
 let allow=showTags&&!speaker&&(all||p.id!=='plaza')&&(active||((all||i<(tiny?9:14))&&(!cat||cat===p.c)&&p.name.includes(query.value.trim())))
 if(allow){
 let [x,y,depth]=project(p.x,p.h+2,p.z+({gate:26,basket:-50,art:20,library:15,science:23}[p.id]||0))
 if(p.id==='plaza'){
   const a=state.yaw*rad
   ;[x,y,depth]=project(p.x-68*Math.sin(a),.3,p.z-68*Math.cos(a))
 }
 if(p.id==='basket'&&!active&&scale<1.4){
   const [bx,by]=project(p.x+123,3,327)
   x=bx;y=by
 }
 if(p.id==='science'&&!active)x-=Math.min(scale*29,18)
 if(p.id==='gate'&&scale<1.2)y+=3
 if(i===19||i===20)y+=6
 if(p.id==='gate')y+=16
 if(active&&scale>1&&p.h<13&&p.id!=='plaza')y-=Math.min(120,p.d*scale*.25)
 allow=depth<=1&&depth>=-1&&available(x,y+1,w,h+16,tiny?3:6)
 if(allow){
 el.style.transform='translate3d('+Math.round(x-w*.5)+'px,'+Math.round(y-h-12)+'px,0)'
 el.classList.toggle('current',active)
 }
 }
 el.hidden=!allow
 }
 let count=0,autoCount=0
 for(let {el,a} of dots){
 let {x,z}=a.pivot.position,[xx,yy,depth]=project(x,a.car?19:44,z)
 let show=showTags&&!speaker&&!cat&&!query.value&&a.pivot.visible&&depth<=1&&depth>=-1&&a.pivot.scale.x>.9&&count<(tiny?2:scale>1.2?6:4)
 if(scale<1&&!([actors[0],actors[4],actors[8],actors[11],actors[16],actors[18],actors[21]].includes(a)))show=false
 if(a.car&&autoCount>=1&&scale<1.2)show=false
 if(show&&available(xx,yy-4,26,20,8)){
 if(a.car)autoCount++;
 count++;el.hidden=false;el.style.transform='translate3d('+Math.round(xx-12)+'px,'+Math.round(yy-24)+'px,0)'
 }else el.hidden=true
 }
}
const ray=new T.Raycaster(),volumes=[]
function pickVolumes(){
 for(let p of places){
 let y=p.h<11?4:p.h
 volumes.push({p,box:new T.Box3(v(p.x-p.w/2,0,p.z-p.d/2),v(p.x+p.w/2,y,p.z+p.d/2))})
 }
 volumes.push({p:byId.green,box:new T.Box3(v(242,0,495),v(375,1,730))})
}
function setRay(x,y){
 ray.setFromCamera({x:2*x/W-1,y:1-2*y/H},camera)
}
function pick(x,y){
 setRay(x,y)
 let nearest=Infinity,hit=null
 for(let {p,box} of volumes){
 let pt=ray.ray.intersectBox(box,new T.Vector3())
 if(pt&&pt.distanceTo(camera.position)<nearest){hit=p;nearest=pt.distanceTo(camera.position)}
 }
 let best=Infinity
 for(let a of actors){
 if(!a.pivot.visible||a.pivot.scale.x<.57)continue
 let pos=a.pivot.position,pt=pos.clone();pt.y=a.car?8:24
 let [xx,yy,depth]=project(pt.x,pt.y,pt.z)
 if(depth>1||depth<-1||pt.distanceTo(camera.position)>nearest+25)continue
 const sc=H/state.span
 let score=Math.hypot((xx-x)/Math.max(a.car?19:16,(a.car?22:14)*sc),(yy-y)/Math.max(a.car?18:16,(a.car?20:22)*sc))
 if(score<1&&score<best){best=score;hit=a}
 }
 return hit
}
function cancel(){autoView=null;tween=null;dirty=true}
function zoom(mult,x=CX,y=CY){
 cancel();let a=state
 let old=a.span;a.span=clamp(a.span*mult,84,Math.max(2800,overview().span*1.25))
 if(Math.abs(CX-x)+Math.abs(CY-y)>4){
 let ground=new T.Plane(v(0,1,0),-a.y);setRay(x,y);let pt=ray.ray.intersectPlane(ground,new T.Vector3())
 if(pt){a.x=clamp(mix(pt.x,a.x,a.span/old),-20,1160);a.z=clamp(mix(pt.z,a.z,a.span/old),120,1410)}
 }
}
function pan(dx,dy){
 cancel();let u=state.span/H,k=state.yaw*rad,cs=Math.cos(k),sn=Math.sin(k)
 dy/=Math.sin(state.pitch*rad)
 state.x=clamp(state.x-(dx*cs+dy*sn)*u,-45,1180)
 state.z=clamp(state.z-(dy*cs-dx*sn)*u,90,1430)
}
function turn(dx,dy){
 cancel();state.yaw=(state.yaw-dx*.3)%360;state.pitch=clamp(state.pitch+dy*.27,17,89.97)
 plan=state.pitch>87;labelMode()
}
function controls(){
 $('categories').innerHTML=cats.map((n,i)=>'<button data-index="'+i+'">'+n+'</button>').join('')
 $('categories').onclick=e=>{if(e.target.tagName==='BUTTON')changeCategory(+e.target.dataset.index)}
 $('locations').onclick=e=>{let b=e.target.closest('button');if(b)go(byId[b.dataset.id])}
 $('clear').onclick=()=>{query.value='';directory();query.focus()}
 query.oninput=()=>{cat=0;directory();$('locations').scrollTop=0}
 query.onkeydown=e=>{if(e.key==='Enter'){$('locations').querySelector('button')?.click();query.blur()}}
 $('collapse').onclick=closePanel
 $('open').onclick=()=>{document.body.classList.remove('closed');metrics();if(autoView)fit(autoView);dirty=true}
 $('quickPlaces').onclick=()=>$('open').click()
 $('quickFriend').onclick=()=>$('meet').click()
 $('tags').onclick=()=>{showTags=!showTags;$('tags').setAttribute('aria-pressed',String(showTags));dirty=true}
 $('home').onclick=home
 $('pause').onclick=()=>{paused=!paused;$('pause').innerHTML=icon(paused?'Play':'Pause');$('pause').title=paused?'播放動畫':'暫停動畫';$('pause').setAttribute('aria-label',$('pause').title)}
 $('help').onclick=()=>$('guide').showModal()
 $('guide').onclick=e=>{if(e.target===$('guide')){const r=$('guide').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('guide').close()}}
 $('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){$('full').hidden=true}
 }
 if(!document.fullscreenEnabled)$('full').hidden=true
 document.onfullscreenchange=()=>{$('full').innerHTML=icon(document.fullscreenElement?'Minimize':'Maximize');$('full').title=document.fullscreenElement?'離開全螢幕':'全螢幕';$('full').setAttribute('aria-label',$('full').title)}
 $('plan').onclick=()=>{
 if(!plan)previousPitch=state.pitch
 plan=!plan;labelMode()
 if(autoView==='home'||autoView==='place')fit(autoView)
 else fly({...state,pitch:plan?89.97:previousPitch,yaw:plan?0:state.yaw})
 }
 $('compass').onclick=()=>{autoView=null;fly({...state,yaw:0})}
 let meet=0;$('meet').onclick=()=>{let list=[0,2,5,13,6,7,4,8,9,11,1,3,10,12,14];talk(actors[list[meet++%list.length]])}
 $('plus').onclick=()=>zoom(.73);$('minus').onclick=()=>zoom(1/.73)
 map.onwheel=e=>{e.preventDefault();zoom(Math.exp(clamp(e.deltaY*(e.deltaMode?.026:.00135),-.46,.46)),e.clientX,e.clientY)}
 map.oncontextmenu=e=>e.preventDefault()
 const pointers=new window.Map()
 let dragged=false,moving=false,start=null
 let pointHit=null
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
 map.onpointerdown=e=>{
 if(mobile.matches&&!document.body.classList.contains('closed')){closePanel();return}
 map.setPointerCapture(e.pointerId)
 const pt={x:e.clientX,y:e.clientY};pointers.set(e.pointerId,pt)
 if(pointers.size===1){start=pt;pointHit=pick(pt.x,pt.y);dragged=false;moving=e.button!==0||e.shiftKey}else dragged=true
 map.classList.add('dragging')
 }
 map.onpointermove=e=>{
 const old=pointers.get(e.pointerId)
 if(!old){if(e.pointerType==='mouse')map.style.cursor=pick(e.clientX,e.clientY)?'pointer':'grab';return}
 map.style.cursor='grabbing'
 let cur={x:e.clientX,y:e.clientY};pointers.set(e.pointerId,cur)
 if(!dragged&&dist(cur,start)<4)return
 dragged=true
 let dx=cur.x-old.x,dy=cur.y-old.y
 if(pointers.size===2){
 let other=[...pointers.values()].find(p=>p!==cur)
 zoom(dist(old,other)/Math.max(1,dist(cur,other)),(cur.x+other.x)/2,(cur.y+other.y)/2);pan(dx/2,dy/2)
 }else if(moving||e.shiftKey)pan(dx,dy);else turn(dx,dy)
 }
 map.onpointerup=map.onpointercancel=e=>{
 if(!pointers.has(e.pointerId))return
 pointers.delete(e.pointerId)
 if(!pointers.size){map.classList.remove('dragging');map.style.cursor='grab'}
 if(e.type==='pointerup'&&!dragged&&!moving){
 let hit=pointHit?.pivot?pointHit:pick(e.clientX,e.clientY)
 if(hit?.pivot)talk(hit);else if(hit)go(hit);else if(!details.hidden)dismiss()
 }}
 document.addEventListener('keydown',e=>{
 if($('guide').open||e.target.tagName==='INPUT')return
 if(e.key==='Escape'){if(!details.hidden)dismiss();else if(mobile.matches)closePanel();return}
 if(e.key==='Home')home();else if(e.key==='+'||e.key==='=')zoom(.8);else if(e.key==='-')zoom(1.25)
 else if(e.key.startsWith('Arrow')){
 let x=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0),y=(e.key==='ArrowDown'?-1:e.key==='ArrowUp'?1:0)
 if(e.shiftKey)pan(-x*38,y*38);else turn(x*25,y*25)
 }else return
 e.preventDefault()
 })
 mobile.onchange=()=>{document.body.classList.toggle('closed',mobile.matches);resize()}
 window.addEventListener('resize',resize)
}
let last=0,draw,soft=false
function frame(now){
 requestAnimationFrame(frame)
 if(!tween&&!dirty&&(paused||now-last<1000/32))return
 if(document.hidden)return
 let dt=last?clamp((now-last)*.001,0,.25):0;last=now
 if(!paused)animateLife(dt,speaker)
 if(tween||dirty)updateCamera(now)
 if(speaker&&!speaker.car)speaker.pivot.rotation.y=state.yaw*rad
 labels();draw(dirty);dirty=false
 if(intro){$('load').hidden=true;intro=false}
}
function init(){
 try{
 renderer=new T.WebGLRenderer({canvas:map,antialias:true,alpha:true,powerPreference:'high-performance'})
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
 soft=!!ext&&/SwiftShader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
 if(soft)renderer.shadowMap.type=T.PCFSoftShadowMap
 lights(soft?2048:3072);terrain();buildings();landscape();finishTerrain();flush()
 populate();animateLife(0,null);pickVolumes()
 document.body.classList.toggle('closed',mobile.matches)
 draw=createCache(renderer,camera)
 controls();directory();createLabels();resize()
 if(location.hash==='#plaza'){go(byId.plaza);fit('place',true)}
 frame(performance.now())
 }catch(err){
 console.error(err);$('load').innerHTML='<strong>無法啟動 3D 地圖</strong>請以支援 WebGL 2 的最新版 Chrome、Edge 或 Safari 開啟，並啟用硬體加速。'
 }
}
requestAnimationFrame(()=>requestAnimationFrame(init))
