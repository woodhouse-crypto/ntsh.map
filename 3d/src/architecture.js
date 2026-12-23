import {box,cyl,ball,rod,slab,sign,mesh,T,PI,tau,rad,canvas,surface,plane,between,rand} from './model.js'
import {shade} from './ground.js'
const cream='#fff0cf',white='#fff6e8',top='#f8c68d',peach='#f59a62',brick='#e97343',red='#dc5731',deep='#bb5431',gold='#f9b044',glass='#246384',shadeBlue='#18475e',mid='#3989a3',shiny='#76c6cf',slate='#7398b6'
function face(x,z,w,h,ny,a=0,style=0,base=0){
 const sn=Math.sin(a),cs=Math.cos(a)
 function b(u,y,v,l,t,d,c){box(x+u*cs+v*sn,y+base,z-u*sn+v*cs,l,t,d,c,a)}
 const nx=Math.max(1,Math.round(w/(style===1?18:15))),dx=(w-5)/nx,dy=h/ny
 if(style===2){
 for(let j=0;j<ny;j++){let y=j*dy;b(0,y+dy*.48,.32,w-3,dy*.76,1,shadeBlue)
 b(0,y+dy*.39,.95,w-4,dy*.51,.58,glass);b(0,y+dy*.11,1.8,w,dy*.22,4,peach);b(0,y+dy*.23,2.15,w+1,1.05,4.6,white)
 for(let i=0;i<=nx;i++)b(-w/2+2.5+i*dx,y+dy*.53,1.4,1.15,dy*.64,1,cream)
 }
 return
 }
 for(let i=0;i<nx;i++){
 const u=-w/2+2.5+(i+.5)*dx,l=style?dx*.79:dx*.72
 if(style===1)b(u, h/2,.3,dx*.89,h-.5,.84,brick)
 for(let j=0;j<ny;j++){
 const y=dy*(j+.52),ht=style?dy*.75:dy*.6
 b(u,y,.88,l+1.22,ht+1.35,1.1,cream)
 b(u,y,1.55,l,ht,.55,rand()>.38?glass:mid)
 b(u,y+ht*.37,1.88,l,ht*.26,.2,shadeBlue)
 b(u,y,2,.72,ht,.4,cream)
 b(u,y-ht*.54,1.66,l+2,1,2.1,white)
 if(style===1)b(u,y+ht*.18,1.95,l,.57,.26,cream)
 }
 }
 if(style===1)for(let i=0;i<=nx;i++)b(-w/2+2.5+dx*i,h/2,2,2,h,2.6,cream)
 for(let j=1;j<ny;j++)b(0,dy*j,.7,w,1.32,1.65,style?cream:'#ffbb80')
}
function block(x,z,w,d,h,n=4,style=0,opt={}){
 const col=opt.col||peach
 shade(x+3,z+2,w*.79+9,d*.78+11,.64)
 box(x,h/2,z,w,h,d,col);box(x,2,z,w+2,4,d+2,deep)
 if(!opt.noFront)face(x,z+d/2,w,h,n,0,style)
 if(!opt.noBack)face(x,z-d/2,w,h,n,PI,0)
 if(!opt.noSide)for(let k of [-1,1])face(x+k*w/2,z,d,h,n,k*PI/2,opt.side??style)
 for(let k of [-1,1])for(let j of [-1,1])box(x+k*(w/2-1.2),h/2,z+j*(d/2-1.2),3.3,h,3.3,'#ffb77b')
 box(x,h-2,z,w+3,3,d+3,brick)
 box(x,h,z,w+5,2,d+5,cream)
 box(x,h+1.4,z,w,1.6,d,opt.roof||top)
 for(let k of [-1,1]){
 box(x+k*(w/2-.2),h+2.8,z,1.5,3,d+2,white)
 box(x,h+2.8,z+k*(d/2-.2),w+1,3,1.5,white)
 }
}
function shed(x,y,z,w,d,h){
 box(x,y+h/2,z,w,h,d,peach);box(x,y+h,z,w+3,2,d+3,cream)
 box(x,y+h+1,z,w-1,1,d-1,'#d99d6d')
 for(let k of [-1,1]){box(x+k*w*.2,y+h*.48,z+d/2+.4,w*.22,h*.49,1,white);box(x+k*w*.2,y+h*.48,z+d/2+1,w*.16,h*.39,.5,glass)}
}
function arch(x,y,z,r,depth,thick,col,arc=PI,n=22){
 for(let i=0;i<n;i++){
 const a=(PI-arc)/2+arc*i/n,b=a+arc/n,ang=(a+b)/2
 box(x+r*Math.cos(ang),y+r*Math.sin(ang),z,2*r*Math.tan(arc/n/2)+.27,thick,depth,col,0,0,ang+PI/2)
 }
}
function roundFace(x,z,r,h,n,c=peach,frac=1){
 cyl(x,h/2,z,r,h,c,true)
 for(let j=0;j<n;j++){
 const y=j*h/n,dy=h/n
 cyl(x,y+dy*.59,z,r+.35,dy*.61,glass,true)
 cyl(x,y+dy*.33,z,r+.5,dy*.11,mid,true)
 cyl(x,y+dy*.21,z,r+1.1,1.5,cream,true)
 cyl(x,y+dy*.94,z,r+1.3,1.45,white,true)
 }
 let num=Math.ceil(r*.51)
 for(let i=-num*frac/2;i<=num*frac/2;i++){
 let a=i*tau/num
 box(x+Math.sin(a)*r,h/2,z+Math.cos(a)*r,1.34,h,2.4,cream,a)
 }
 cyl(x,h,z,r+2.1,3.2,cream,true);cyl(x,h+1.7,z,r+.28,2,top,true)
}
function wing(x,name,len,off=0){
 const z=703+off,h=76
 block(x,z,63,len,h,5,2,{noFront:true,noBack:true})
 for(let k of [-1,1]){
 const p=z+k*(len/2-12)
 block(x,p,73,55,80,5,0,{side:1})
 shed(x+(k>0?14:-10),82,p,29,29,13)
 for(let i of [-1,1])box(x+i*35.5,42,p,4,81,5,cream)
 }
 for(let k of [-1,1]){
 const t=x+k*28
 roundFace(t,z,15.5,76,5,brick)
 }
 for(let t of [-1,1]){box(x+t*27,h+2,z,1.7,2,len-65,cream)}
}
function main(){
 block(543,870,200,50,73,5,2,{noSide:true})
 block(543,931,184,115,78,5,1,{side:0})
 for(let k of [-1,1]){
 block(543+k*81,966,28,51,84,5,1,{noSide:true})
 box(543+57*k,41,991,7,82,6,brick)
 box(543+k*33.8,41,994,4,81,10,cream)
 }
 box(543,43,992,63,86,10,brick)
 box(543,37,999,55,69,4,cream)
 for(let i=-1;i<=1;i++){
 let x=543+i*16
 box(x,47,1001,13.6,47,2,glass)
 ball(x,70,1001,6.9,7,1.3,glass)
 arch(x,70,1002,7.35,3,1.4,white)
 for(let j=0;j<5;j++)box(x,36+j*7,1002.15,13.7,.63,.4,shiny)
 box(x,54,1002.25,.88,44,.5,cream)
 }
 // Brick crown and two concentric entrance arches.
 for(let i=-16;i<=16;i++){
 let h=Math.sqrt(34**2-(i*2)**2)*.44
 box(543+2*i,83+h/2,992,2.04,h,11,peach)
 box(543+2*i,83+h,992,2.25,1.75,13,cream)
 }
 ball(543,84,998,4.7,4.7,1.1,gold);ball(543,84,999,3.65,3.65,.9,'#187855')
 box(543,13,1003,48,24,4,shadeBlue)
 for(let i=-3;i<=3;i++)box(543+i*6,13,1005,1,24,1,cream)
 for(let k of [-1,1]){
 box(543+k*28,6,1008,6,12,14,peach);box(543+k*28,5,1014,7,10,4,white)
 box(543+k*43,6,1000,4,12,9,cream)
 arch(543+k*36,9,999,10,8,3,cream)
 }
 arch(543,11,1008,28,16,6,peach);arch(543,11,1016,31,2,1.7,white);arch(543,11,1016,25,2,1.7,cream)
 sign(543,31,1016.75,33,7,'新 北 高 中','#fff8c3','#117159')
 for(let i=0;i<4;i++)box(543,.55+i*.8,1018-i*2.6,56-i,.96,6,cream)
}
function science(){
 block(768,926,150,122,72,4,0,{side:1})
 block(671,872,51,75,75,5,1)
 for(let k of [-1,1])box(768+k*49,37,988,3,74,4,cream)
 cyl(797,78,898,23,7,slate,true);cyl(797,81,898,23.5,2,white,true)
 ball(797,82,898,21,19,21,'#91b5d8')
 for(let j=0;j<10;j++){
 let a=j*tau/10
 let pt=t=>[797+Math.cos(a)*21.2*Math.sin(t),82+19.4*Math.cos(t),898+Math.sin(a)*21.2*Math.sin(t)]
 for(let i=0;i<6;i++)rod(pt(i*PI/12),pt((i+1)*PI/12),.56,j===1?'#415f7c':'#dae5e7')
 }
 cyl(797,101,898,3.3,1.9,shadeBlue)
}
function library(){
 block(532,497,247,86,75,5,1,{side:0})
 for(let k of [-1,1]){
 block(530+k*110,524,45,64,79,5,1)
 shed(530+k*110,81,518,32,32,14)
 block(530+k*65,467,30,51,81,5,1,{noSide:true})
 }
 roundFace(530,500,76,83,5,peach,.41)
 for(let i=0;i<18;i++){
 const a=(i-8.5)*.13
 box(530+Math.sin(a)*76,85,500+Math.cos(a)*76,10.5,2.6,2,cream,a)
 }
 sign(530,75,578,45,8,'圖 書 館','#1c614f',cream)
}
function art(){
 block(768,485,144,72,73,4,0)
 roundFace(730,510,54,76,5,brick,.72);roundFace(789,515,48,76,5,peach,.53)
 block(826,500,43,95,77,5,1,{noFront:true})
 shed(812,79,470,27,22,15)
 // Curved upper gallery
 for(let i=0;i<22;i++){
 let a=-PI*.55+i*.076
 const b=(r,y,w,h,d,c)=>box(764+Math.sin(a)*r,y,491+Math.cos(a)*r,w,h,d,c,a)
 b(57,82,6.9,9,21,top);b(46,81.5,4,7,2,glass);b(46,87,4,1.4,2,cream);b(68,87,5.7,1.4,2,white)
 }
 sign(758,66,559,34,8,'藝 能 館')
}
function gable(x,z,w,d,h,rise){
 const a=Math.atan2(rise,w/2),length=Math.hypot(w/2,rise)
 for(let i of [-1,1]){
 box(x+i*w/4,h+rise*.5,z,length+1.7,4,d,i===1?'#f7783e':'#fb8642',0,0,-i*a)
 for(let k of [-1,1])box(x+i*w/4,h+rise*.5,z+k*d/2,length+3,3.8,2.6,cream,0,0,-i*a)
 box(x+i*w/2,h-1,z,2.2,3,d+1,cream)
 for(let j=1;j<18;j++)box(x+i*j*w/36,h+rise*(1-j/18)+2,z,.9,.65,d-1,'#ed703a',0,0,-i*a)
 }
 box(x,h+rise+1,z,2.5,2.7,d+2,'#ffae64')
 for(let j=0;j<10;j++)box(x,h+j*rise/10,z,w*(1-j/10)-1,rise/9,d-3,peach)
}
function halls(){
 block(127,593,143,189,52,3,1,{side:0})
 gable(127,593,150,195,55,17)
 sign(127,46,690,42,8,'游 泳 池')
 block(112,831,158,261,66,3,0,{noFront:true})
 gable(112,825,163,254,68,8)
 for(let k of [-1,1]){
 block(112+k*75,943,28,72,75,3,1)
 shed(112+k*73,77,949,25,36,5)
 for(let i=0;i<4;i++)box(112+k*80,33,730+i*52,5,67,7,cream)
 }
 for(let i=0;i<6;i++)cyl(112,1+i*1.1,960,61-i*2.5,1.6,white,true)
 roundFace(112,947,53,58,2,peach,.56)
 cyl(112,27,947,56,3.6,cream,true);cyl(112,29,947,55,2,brick,true)
 for(let a=-3;a<=3;a++)cyl(112+Math.sin(a*.32)*54,14,947+Math.cos(a*.32)*54,1.45,27,cream)
 sign(112,54,1001,41,8,'體 育 館')
}
function dorm(){
 block(902,1134,84,64,49,3,0)
 block(958,1127,77,113,61,4,0)
 roundFace(958,1158,47,64,4,peach)
 shed(952,66,1122,56,51,10)
 box(959,13,1203,27,3,12,cream)
 for(let k of [-1,1])cyl(959+k*11,7,1207,1.2,14,cream)
}
export function buildings(){
 wing(424,'至善樓',306,9);wing(646,'誠美樓',305,2);wing(850,'璞真樓',300,7)
 block(425,870,55,73,73,5,0)
 main();science();library();art();halls();dorm()
}
