import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export const scene=new T.Scene(), world=new T.Group()
scene.add(world)
export const PI=Math.PI, tau=2*PI, rad=PI/180
let seed=243486
export const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
export const between=(a,b)=>a+(b-a)*rand()
export const mix=(a,b,t)=>a+(b-a)*t
const unitBox=new T.BoxGeometry(1,1,1), sphere=new T.SphereGeometry(1,16,10), soft=new T.IcosahedronGeometry(1,1), pebble=new T.IcosahedronGeometry(1,0), tube=new T.CylinderGeometry(1,1,1,12), pipe=new T.CylinderGeometry(1,1,1,32), cone=new T.CylinderGeometry(0,1,1,9)
const mat=new T.MeshLambertMaterial({color:0xffffff}), batches=new Map(), tmp=new T.Object3D()
export const v=(x,y,z)=>new T.Vector3(x,y,z)
function put(g,c,x,y,z,w,h,d,ry=0,rx=0,rz=0,q=null){
 tmp.position.set(x,y,z);tmp.scale.set(w,h,d); if(q)tmp.quaternion.copy(q);else tmp.rotation.set(rx,ry,rz,'YXZ')
 tmp.updateMatrix()
 if(!batches.has(g))batches.set(g,[])
 batches.get(g).push([tmp.matrix.clone(),new T.Color(c)])
}
export const box=(x,y,z,w,h,d,c,a=0,rx=0,rz=0)=>put(unitBox,c,x,y,z,w,h,d,a,rx,rz)
export const ball=(x,y,z,w,h,d,c,a=0,rx=0,rz=0)=>put(sphere,c,x,y,z,w,h,d,a,rx,rz)
export const blob=(x,y,z,w,h,d,c,a=0,b=0)=>put(soft,c,x,y,z,w,h,d,a,b)
export const gem=(x,y,z,w,h,d,c,a=0,b=0)=>put(pebble,c,x,y,z,w,h,d,a,b)
export const cyl=(x,y,z,r,h,c,quality=false)=>put(quality?pipe:tube,c,x,y,z,r,h,r)
export const spike=(x,y,z,r,h,c)=>put(cone,c,x,y,z,r,h,r)
export function rod(a,b,r,c,square=false){
 const A=v(...a),B=v(...b),D=B.clone().sub(A),M=A.add(B).multiplyScalar(.5)
 put(square?unitBox:tube,c,M.x,M.y,M.z,r,D.length(),r,0,0,0,new T.Quaternion().setFromUnitVectors(v(0,1,0),D.normalize()))
}
export function flush(){
 for(const [g,items] of batches){
 const m=new T.InstancedMesh(g,mat,items.length)
 items.forEach(([tr,col],i)=>{m.setMatrixAt(i,tr);m.setColorAt(i,col)})
 m.castShadow=m.receiveShadow=true;world.add(m)
 }
 batches.clear()
}
export function mesh(g,c,x=0,y=0,z=0,cast=true,receive=true){
 const m=new T.Mesh(g,c.isMaterial?c:new T.MeshLambertMaterial({color:c}))
 m.position.set(x,y,z);world.add(m);m.castShadow=cast;m.receiveShadow=receive;return m
}
export function slab(x,y,z,w,h,d,r,c,b=.5){
 const X=w/2-b,Z=d/2-b,s=new T.Shape()
 s.moveTo(r-X,-Z);s.lineTo(X-r,-Z);s.quadraticCurveTo(X,-Z,X,r-Z);s.lineTo(X,Z-r);s.quadraticCurveTo(X,Z,X-r,Z);s.lineTo(r-X,Z);s.quadraticCurveTo(-X,Z,-X,Z-r);s.lineTo(-X,r-Z);s.quadraticCurveTo(-X,-Z,r-X,-Z)
 const g=new T.ExtrudeGeometry(s,{depth:h-2*b,bevelSegments:3,bevelThickness:b,bevelSize:b,curveSegments:9})
 g.rotateX(-PI/2);return mesh(g,c,x,y-h/2+b,z,true,true)
}
export function canvas(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})
}
export function surface(g,unlit=false){
 const map=new T.CanvasTexture(g.canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return unlit?new T.MeshBasicMaterial({map}):new T.MeshLambertMaterial({map})
}
export function plane(x,y,z,w,d,material,ry=0,rx=-PI/2){
 const m=mesh(new T.PlaneGeometry(w,d),material,x,y,z,false,true);m.rotation.set(rx,ry,0,'YXZ');return m
}
export function sign(x,y,z,w,h,txt,col='#086758',bg='#fff5cf',ry=0){
 const ctx=canvas(Math.round(90*w/h),90);ctx.fillStyle=bg;ctx.fillRect(0,0,ctx.canvas.width,90)
 ctx.font='bold 66px "Noto Sans CJK TC","Microsoft JhengHei",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=col
 ctx.fillText(txt,ctx.canvas.width/2,43,ctx.canvas.width-9);plane(x,y,z,w,h,surface(ctx),ry,0)
}
export function lights(shadowSize=3072){
 scene.add(new T.HemisphereLight(0xfff9ed,0xffe0d1,1.85))
 const sun=new T.DirectionalLight(0xfff6df,2.05)
 sun.position.set(-130,1240,1160);sun.target.position.set(541,0,768)
 scene.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(shadowSize,shadowSize)
 Object.assign(sun.shadow.camera,{left:-897,right:897,bottom:-855,top:855,near:200,far:2500})
 sun.shadow.normalBias=.48;sun.shadow.bias=-.00023;sun.shadow.radius=2.8
 const fill=new T.DirectionalLight(0xd9f6ff,.48);fill.position.set(1,1,-1);scene.add(fill)
}
export {T,RoundedBoxGeometry}
