import {T,RoundedBoxGeometry,v,PI,tau,scene,canvas,surface,rad,mix} from './model.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const paint=new T.MeshLambertMaterial({vertexColors:true})
const unit=new T.BoxGeometry(1,1,1),orb=new T.SphereGeometry(1,12,8),pin=new T.CylinderGeometry(1,1,1,10),curl=new T.CylinderGeometry(0,1,1,9),taper=new T.CylinderGeometry(.74,1,1,18)
let pieces=[]
function add(g,x,y,z,w,h,d,c,rx=0,ry=0,rz=0){
 let geom=g.clone()
 geom.scale(w,h,d);geom.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')));geom.translate(x,y,z)
 let col=new T.Color(c),arr=new Float32Array(geom.attributes.position.count*3)
 for(let i=0;i<arr.length;i+=3)col.toArray(arr,i)
 geom.setAttribute('color',new T.BufferAttribute(arr,3));pieces.push(geom.index?geom.toNonIndexed():geom)
}
function group(){
 const mesh=new T.Mesh(mergeGeometries(pieces),paint);pieces=[];mesh.receiveShadow=true;return mesh
}
const o=(...a)=>add(orb,...a),b=(...a)=>add(unit,...a),c=(x,y,z,r,h,col,...a)=>add(pin,x,y,z,r,h,r,col,...a)
function round(x,y,z,w,h,d,r,col){add(new RoundedBoxGeometry(w,h,d,1,r),x,y,z,1,1,1,col)}
const hair='#903f1c',brown='#702f19',skin='#ffda9f',eye='#25191c',yellow='#ffdf58',green='#73955e',dark='#294938',gold='#f18e25',blush='#f99274',cream='#fffceb'
function chibi(girl){
 const t=new T.Group()
 // Big head, layered chestnut hair, highlights and bangs
 o(0,29.7,0,11.8,10.5,10.3,skin)
 o(0,32.5,-2.1,13,11.5,11.5,hair)
 o(0,35.3,.4,12.55,8.8,10.1,hair)
 for(let s of [-1,1]){
 o(11.24*s,28,.2,2.18,2.54,1.9,skin);o(11.69*s,28,1.18,1.22,1.41,.98,'#f0a268')
 o(s*10.65,33.2,3.5,1.9,6.2,3.6,hair,.17,0,s*.18)
 o(s*4.92,28.8,9.35,2.08,2.79,.98,eye,0,s*.32)
 o(s*4.92-.46,30.1,10.14,.69,.78,.5,'#fff')
 o(s*4.84+.47,27.6,10.12,.44,.36,.26,'#a86832')
 o(s*6.97,26.01,7.52,1.66,.68,.48,blush,0,s*.64)
 o(s*5.2,32.42,9.34,1.85,.38,.45,brown,0,s*.52,-s*.13)
 if(girl){
 o(s*8.6,26.5,-4.7,4.7,9,6.5,brown)
 o(s*11.5,21.5,-3.8,4.5,2.52,4.43,hair,0,0,s*.28)
 o(s*14.0,23.5,-3.73,1.84,3.7,3.25,hair,.25,0,-s*.38)
 b(s*6.87,30,8.95,1.51,.72,.56,eye,0,0,s*.42)
 }else{
 for(let i=0;i<3;i++)add(curl,s*(10+i),39-3*i,0,3,7,3,hair,.1,0,-s*(.97+i*.43))
 }
 }
 for(let i=-2;i<=2;i++){
 let x=i*3.99, y=36+Math.abs(i)*.15,z=9.28-Math.abs(i)*.88
 o(x,y,z,2.86,4.7,1.94,hair,.12,i*.17,.49)
 add(curl,x+1.55,y-2.3,z+.4,2.2,6,1.64,hair,PI,0,.43)
 }
 for(let i=0;i<3;i++)add(curl,i*3-2,43,-.5,2.1,6,2.14,hair,0,0,i*.67-.5)
 o(-5.84,40.2,6.87,2.21,.66,.69,'#c5682f',-.3,.28,.3)
 o(0,25.34,9.36,1.27,.73,.36,'#813921');o(0,25.08,9.66,.83,.34,.16,'#ff8279')
 // Shirt, collar, badge, tie, schoolbag
 add(taper,0,14.55,0,5.1,10,3.86,yellow)
 c(0,18.78,0,2.16,2.48,skin)
 round(0,14.85,-3.82,8.6,9.55,4.23,1.78,girl?'#da7651':'#355b6e')
 for(let s of [-1,1]){
 b(s*3.21,16.2,2.29,.86,6.69,1.24,dark,0,0,s*.1)
 b(s*1.34,18,3.11,2.86,1.48,.62,cream,0,0,.55*s)
 }
 b(2.58,14.15,3,.99,1.44,.31,dark)
 if(girl){
 for(let s of [-1,1]){o(s*1.59,16.74,3.67,1.66,1.23,.84,dark,0,0,s*.32);b(s*1.93,16.84,4.47,.52,1.85,.2,gold)}
 o(0,16.74,4,.86,1,.73,gold);b(0,14.5,3.9,1.2,3.47,.4,dark,0,0,-.24)
 add(taper,0,9.55,0,5.75,4.16,4.48,green)
 for(let i=0;i<14;i++){
 let a=i*tau/14
 b(Math.sin(a)*4.96,9.55,Math.cos(a)*3.9,.4,4.28,.48,dark,-.29,a)
 }
 }else{
 b(0,14.8,3.55,1.7,6.5,.92,dark)
 for(let j=0;j<4;j++)b(0,12.51+j*1.37,4.04,1.67,.52,.14,gold,0,0,.39)
 c(0,9.45,0,4.42,2.31,green)
 }
 const body=group();t.add(body)
 for(let s of [-1,1]){
 c(0,-4.1,0,1.05,6.3,skin);o(0,-7.41,0,1.32,1.73,1.39,skin)
 c(0,-1.66,0,1.87,4,yellow);c(0,-3.34,0,1.94,.59,green)
 let arm=group();arm.position.set(4.36*s,17.82,0);arm.rotation.z=s*.28;t.add(arm)
 c(0,-4.53,0,girl?1.13:1.96,8.25,girl?skin:green)
 if(girl)c(0,-6.78,0,1.21,3.43,green)
 o(0,-8.55,.69,1.96,1.42,3,eye);b(0,-9.55,.67,3.25,.66,4.75,'#473c35')
 let leg=group();leg.position.set(2.09*s,10,0);t.add(leg)
 }
 return t
}
function car(col,taxi){
 const t=new T.Group(),blue='#285472',black='#233044'
 round(0,6,0,21,7.8,40,2.8,col)
 round(0,10.58,-1,18.59,10.82,25,4.35,blue)
 round(0,15.44,-1.5,16.43,2.14,17.45,1.26,col)
 round(0,8.72,13.3,19.9,3.89,12.5,1.83,col)
 round(0,8.94,-15.19,20.1,3.6,9.45,1.78,col)
 b(0,5.41,19.94,9.24,2.64,.44,black)
 for(let s of [-1,1]){
 for(let j of [-1,1]){
 c(s*9.44,3.36,j*12.92,3.42,2.61,black,0,0,PI/2)
 c(s*10.87,3.36,j*12.92,1.91,.54,'#dae4e8',0,0,PI/2)
 }
 o(s*6.73,7.12,19.64,2.84,1.26,.64,'#fff9bd')
 b(s*6.4,7.86,-19.83,5,2,.54,'#b52c27')
 b(s*9.32,11.76,-1.5,1.04,5.4,1.12,col)
 b(s*8.64,12.49,8.7,.96,6.6,1.18,col,-.6)
 o(s*10.35,10.46,6.49,1.71,.86,1.33,col)
 }
 for(let j of [-1,1])b(0,4.2,j*20,4.85,1.96,.45,cream)
 if(taxi)round(0,17.62,-1.52,7,2.54,3.35,.69,'#fff7ae')
 t.add(group());return t
}
const sh=canvas(64,64),grad=sh.createRadialGradient(32,32,1,32,32,32)
grad.addColorStop(0,'#0b210dd4');grad.addColorStop(.48,'#0b191899');grad.addColorStop(1,'#00000000')
sh.fillStyle=grad;sh.fillRect(0,0,64,64)
const shadow=surface(sh,true);shadow.transparent=true;shadow.depthWrite=false
function actor(model,data){
 let pivot=new T.Group();pivot.add(model)
 const flat=new T.Mesh(new T.PlaneGeometry(data.car?35:26,data.car?56:20),shadow);flat.rotation.x=-PI/2;flat.position.set(1,.26,0);pivot.add(flat)
 scene.add(pivot)
 return {...data,pivot,model,clock:0}
}
const walks=[
 [1,[[518,1172],[492,1154],[468,1121],[466,1084],[483,1053]],1.58,'小晴','歡迎來新北高中！站在廣場中間往上看，會發現腳下就是學校的校徽。','plaza'],
 [0,[[252,1027],[442,1027]],.25,'阿哲','我剛從體育館出來。沿著這條步道走，就能看到行政大樓的大拱門！','admin'],
 [1,[[843,1027],[617,1027]],.31,'小葵','你看到屋頂的銀藍色圓頂了嗎？找科學館的時候，我都靠它認路。','science'],
 [0,[[218,1180],[218,1048]],1.77,'阿澤','想去體育館嗎？從我這一側的側門進來，走過廣場就到囉！','gym'],
 [1,[[231,520],[231,950]],.41,'小喬','我習慣沿著綠地散步。左邊有兩棟橘色屋頂的場館，你分得出哪一棟是游泳池嗎？','pool'],
 [0,[[252,478],[373,478],[373,570]],.31,'小柏','找紅色跑道就知道運動場在哪裡了。一起去慢跑一圈吧！','track'],
 [1,[[376,637],[376,861]],.34,'小禾','穿過至善樓，另一側就是歐式花園。我最喜歡從樓上看圓形花圃！','euro'],
 [0,[[835,1063],[835,1181]],.41,'阿凱','這座側門就在教職員宿舍旁邊。沿著三信路再走一段，就到正大門了。','east'],
 [1,[[871,1022],[904,1005],[967,851],[969,548]],.34,'小夏','靠五華街這排是璞真樓，另一邊的小橋就在中式花園裡。','chinese'],
 [0,[[974,771],[974,258]],1.62,'小岳','我正要去球場！看到四面排在一起的藍色球場了嗎？那就是籃球場。','basket'],
 [1,[[386,1246],[99,1246]],.36,'小安','走在三信路就能看到新北高中的正大門。進去之後，先到校徽廣場集合吧！','gate'],
 [0,[[661,1245],[964,1245]],.33,'阿睿','想找個安靜的地方看書嗎？圖書館就在歐式花園後方。','library'],
 [1,[[1027,219],[1027,1122]],.55,'小悠','從五華街往學校裡看，靠近球場區的那一側有網球場。','tennis'],
 [0,[[576,1160],[602,1143],[619,1108],[615,1067],[591,1033]],.17,'小宇','從正門直走就到行政大樓。再往校園裡走，還有兩座風格不同的花園喔！','euro'],
 [1,[[51,1056],[144,1056]],.36,'小茉','從這裡走到游泳池，會先經過體育館。記得找那片橘紅色的屋頂！','pool']
]
export const actors=[]
export function populate(){
 const dolls=[chibi(false),chibi(true)]
 for(let [girl,points,offset,name,msg,dest] of walks){
 let path=new T.CatmullRomCurve3(points.map(([x,z])=>v(x,0,z)),false,'centripetal')
 let length=path.getLength()
 let person=actor(dolls[girl].clone(),{girl,path,length,speed:9+actors.length%4*.8,name,msg,dest})
 person.clock=offset*length/person.speed;actors.push(person)
 }
 const cars=[
 ['#218aeb','藍色小車','這裡是三信路，正前方的大門就是新北高中的正門。你看見校徽了嗎？','gate'],
 ['#fffcf1','白色小車','從這條路看進去，廣場後面那棟有大拱門的建築就是行政大樓。','admin'],
 ['#ffbf12','計程車','到新北高中囉！要去體育館的話，從體育館旁的側門進去比較近。','west'],
 ['#ed5144','紅色小車','沿五華街經過學校，靠街這側能看到璞真樓和球場。','pu'],
 ['#fff6dc','白色小車','轉角那棟有弧形外牆的建築，是新北高中的教職員宿舍。','dorm'],
 ['#16b6bc','綠色小車','五華街旁有好幾面藍色球場。靠近跑道的那一面是排球場喔！','volley']
 ]
 const spacing=438
 for(let lane=0;lane<4;lane++)for(let i=0;i<3;i++){
 let vert=lane>1,sgn=lane%2===0?1:-1,index=(i+lane*2)%3+(vert?3:0)
 if(lane===2&&i===2)index=2
 if(!vert&&lane===1&&index===2)index=3
 let [color,name,msg,dest]=cars[index]
 if(!vert&&index===3){msg='從三信路看向校園，正對校徽廣場的那一棟就是行政大樓。';dest='admin'}
 if(vert&&index===2){msg='這邊是五華街。往三信路的方向走，轉過街角就能找到學校正門。';dest='gate'}
 let auto=actor(car(color,index===2),{car:true,color,name,msg,dest,vert,sgn,lane,phase:i*spacing+(vert?219:0)+(sgn>0?34:-34)+146})
 auto.pivot.rotation.y=vert?sgn===1?0:PI:sgn*PI/2
 actors.push(auto)
 }
}
const wrap=(t,n)=>((t%n)+n)%n
export function animateLife(dt,selected){
 for(let a of actors){
 const {pivot,model}=a
 if(selected===a||(selected?.car&&a.car))continue
 a.clock+=dt
 if(a.car){
 let along=a.vert?1308:1090
 let u=wrap(along+a.sgn*(a.clock*37+a.phase)-(a.vert?116:-90),1314)
 let s=Math.min(1,u/33,(1314-u)/33)
 pivot.position.set(a.vert?(a.sgn===1?1066:1114):u-90,.2,a.vert?u+116:(a.sgn===1?1329:1285))
 if(a.vert)s=Math.min(s,(1299-u)/22,(u-5)/22)
 else s=Math.min(s,(1266-u)/35,(u-50)/34)
 pivot.scale.setScalar(Math.max(0,s));pivot.visible=s>.01
 }else{
 let t=wrap(a.clock*a.speed/a.length,2),f=t<1?t:2-t,p=a.path.getPointAt(f),dir=a.path.getTangentAt(f)
 pivot.position.copy(p);pivot.rotation.y=Math.atan2(dir.x,dir.z)+(t<1?0:PI)
 let step=a.clock*a.speed*.73,sw=Math.sin(step)*.48
 model.position.y=Math.abs(Math.sin(step))*.58+.2;model.rotation.z=.029*Math.cos(step)
 model.children[1].rotation.x=sw;model.children[2].rotation.x=-sw;model.children[3].rotation.x=-sw;model.children[4].rotation.x=sw
 }
 }
}
