import {T,canvas,surface,plane,slab,between,rand,PI,tau,world,mesh} from './model.js'
const W=1216,D=1296,L=-40,B=120
const g=canvas(W*3,D*3)
g.scale(3,3);g.translate(-L,-B)
function rect(x,z,w,h,col,r=0,line,weight=1){
 g.beginPath();g.roundRect(x,z,w,h,r);paint(col,line,weight)
}
function paint(col,line,weight=1){
 if(col){g.fillStyle=col;g.fill()}
 if(line){g.strokeStyle=line;g.lineWidth=weight;g.stroke()}
}
function circle(x,z,r,col,line,weight=1){
 g.beginPath();g.arc(x,z,r,0,tau);paint(col,line,weight)
}
function path(coords,c,d=1){
 g.beginPath();for(const pt of coords){if(pt.length===6)g.bezierCurveTo(...pt);else g.lineTo(...pt)}
 paint(null,c,d)
}
export function shade(x,z,w,d,opacity=.3,col='37,64,28'){
 g.save();g.translate(x,z);g.scale(w,d)
 const grad=g.createRadialGradient(0,0,0,0,0,1)
 grad.addColorStop(0,'rgba('+col+','+opacity+')');grad.addColorStop(.55,'rgba('+col+','+opacity*.62+')');grad.addColorStop(1,'rgba('+col+',0)')
 circle(0,0,1,grad);g.restore()
}
function tiles(base,a,b,w,h){
 let t=canvas(w*3,h*3);t.scale(3,3)
 t.fillStyle=base;t.fillRect(0,0,w,h);t.fillStyle=a;t.fillRect(.24,.24,w-.45,h/2-.45);t.fillRect(w/2+.24,h/2+.24,w/2-.24,h/2-.45);t.fillStyle=b;t.fillRect(0,h/2+.24,w/2-.24,h/2-.45)
 let p=g.createPattern(t.canvas,'repeat');p.setTransform(new DOMMatrix().scale(1/3));return p
}
const white='#fffdf0'
function streets(){
 const asphalt='#535f76',side=tiles('#c89982','#efbc9a','#f4c5a5',6,8)
 rect(-50,110,1240,1310,'#86bd51')
 rect(-40,1230,1216,151,side);rect(1010,120,143,1260,side)
 rect(-40,1259,1216,97,asphalt);rect(1040,120,100,1296,asphalt)
 g.lineCap='butt'
 for(const [x,z,dx,dz] of [[-40,1259,1040,1259],[-40,1356,1040,1356],[1040,120,1040,1259],[1140,120,1140,1259]]){
 path([[x,z],[dx,dz]],'#a0938c',5.8);path([[x,z],[dx,dz]],'#fff4da',3.5)
 }
 rect(-45,1266,1045,1.4,'#fffefa');rect(-45,1348,1045,1.4,'#fffefa')
 rect(1047,120,1.4,1100,'#fffefa');rect(1132,120,1.4,1100,'#fffefa')
 for(let i=-32;i<979;i+=47)if(i<420||i>622)rect(i,1306,23,2.2,white)
 for(let i=128;i<1180;i+=54)if(i<546||i>755)rect(1089,i,2.6,29,'#ffd546')
 for(let i=0;i<10;i++){ rect(999,1265+8.9*i,39,5,white);rect(1046+9*i,1215,5,39,white);rect(1046+9*i,1360,5,36,white)}
 rect(983,1307,3,42,white);rect(1047,1200,43,3,white)
 g.save();g.font='bold 31px "Noto Sans CJK TC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='white'
 Array.from('三信路').forEach((ch,i)=>g.fillText(ch,484+i*48,1306))
 Array.from('五華街').forEach((ch,i)=>g.fillText(ch,1090,601+i*45))
 g.restore()
 rect(-40,1230,1031,3,'#fa8360');rect(1015,135,3,1050,'#fa8360')
}
// The green outline and the joined white petals follow the supplied school
// emblem. Keep the two paths on the same grid to preserve the narrow cusps.
function plazaEmblem(){
 const ink=canvas(1280,1280)
 ink.setTransform(4,0,0,4,640-187*4,640-180*4)
 ink.fillStyle='#106539'
 ink.fill(new Path2D(`M187 90
 C181 90 166 67 127 67
 C96 67 70 81 54 104
 C44 119 38 136 39.5 153
 C41 178 55 202 78 216
 C87 222 98 225 106 228
 C102 242 101 256 105 270
 C114 305 148 332.5 187.5 332.5
 C227 332.5 259 307 270 272
 C275 257 275 243 271 227
 C291 220 309 209 320 192
 C331 176 337 157 334 139
 C329 97 292 67 248 67
 C211 67 193 90 187 90 Z`))
 ink.fillStyle='#ffffff'
 ink.fill(new Path2D(`M187 96.5
 C181 96.5 177 92.7 166 92.7
 C157 92.7 146 97 140 103
 C132 112 129 129 136 141
 C144 155 163 163 176.5 174.5
 C180 178.5 178 179.5 171 176
 C153 169 136 158.5 121 160.5
 C108 161.5 96 170 92 179
 C87 193 90 205.5 99 215
 C104 220 110 223.5 111 230
 C112 246 128 261.5 145 261.5
 C159 261.5 171 254 176 242
 C181 230 182.5 209 185.5 197
 C187 191 188 191 189.5 198
 C192 215 193 234 200 246
 C206 257 220 264 233 262.5
 C248 261.5 262 249 265 235
 C266.5 230 265.5 224 271 221
 C282 213 287 193 281 180
 C275 167 258 159 244 161.5
 C231 164 215 172 201 177
 C194 179.5 195 177.5 199 174
 C210 164 225 158 234 148
 C246 135 246 119 236 105
 C227 93 210 89 196 94
 C193 95 191 96.5 187 96.5 Z`))
 // Use a dedicated high-resolution inlay so warm lighting and pavement
 // speckles don't tint the white petals or blur the edges at close range.
 const inlay=surface(ink,true)
 inlay.alphaTest=.5
 plane(542,.12,1091,126,126,inlay)
}
function grounds(){
 const brick=tiles('#c77d65','#e79477','#ee9a78',6,6)
 const w=(pts,d)=>{path(pts,'#fff2c9',d+3);path(pts,brick,d)}
 g.lineJoin='round';g.lineCap='round'
 rect(17,159,993,1069,'#94cd52',10)
 for(let i=0;i<3100;i++)circle(between(19,1008),between(160,1221),between(.5,4),rand()<.5?'#f7fa863b':'#27983f29')
 rect(220,465,752,577,brick,32,'#ffe2aa',2)
 rect(244,492,135,519,'#9dce54',13,'#ffdda2',2)
 rect(390,526,467,357,'#86bb45',12)
 rect(382,873,509,137,'#8ac447',9)
 rect(25,670,174,543,brick,5,'#fff0c8',2)
 rect(37,450,163,239,brick,8)
 w([[218,1218],[218,1031],[232,975],[232,493],[251,478],[929,478]],25)
 w([[835,1218],[835,1065],[842,1028],[908,1015],[972,857],[972,238],[942,210]],25)
 w([[379,871],[379,596],[432,596]],19)
 w([[226,729],[412,729]],21)
 w([[917,455],[968,845]],34)
 w([[202,1026],[888,1026]],29)
 w([[542,1223],[542,979]],139)
 w([[915,1143],[831,1143]],25)
 rect(468,990,147,212,tiles('#d59678','#f8dac0','#fee4c8',12,21),3)
 rect(453,1199,178,56,brick);rect(193,1199,45,57,brick);rect(815,1199,42,57,brick)
 rect(512,1161,60,91,'#ee8567',0,'#ffedb5',1)
 path([[523,1227],[542,1221],[561,1227],[542,1233],[523,1227]],'#ffbf31',3)
 for(let i=0;i<15;i++)rect(245,502+i*33,132,16,'#73b3441a')
 for(let i=0;i<650;i++)circle(between(249,369),between(497,1000),between(.4,1.6),'#fffeb449')
 for(const [x,z,d,c] of [[306,1103,88,'#bde25d'],[734,1112,65,'#c0e354'],[303,840,55,'#a3da51']])shade(x,z,d,d,.5,'190,237,72')
 for(const [r,c] of [[80,'#7eaa3b'],[75,'#fff1cb'],[72,'#bf8d5e'],[69,'#ffeecf']])circle(542,1091,r,c)
 plazaEmblem()
 for(let i=0;i<36;i++){let a=i*tau/36;path([[542+Math.cos(a)*70,1091+Math.sin(a)*70],[542+Math.cos(a)*74,1091+Math.sin(a)*74]],'#c48f6a',1)}
}
export const stream=[[740,553],[701,593,789,617,746,672],[696,713,799,753,753,787],[732,812,744,831,748,842]]
function gardens(){
 const stone=tiles('#d39970','#f6d7a5','#ffe4b7',7,10)
 rect(455,549,159,306,'#8cbd43');rect(679,540,144,311,'#7fbb43')
 for(let r of [40,58,68])circle(534,715,r,r===58?'#a5ce4e':null,r===58?'#fff3c0':'#3d8736',r===58?10:5)
 for(const [x,z,r] of [[534,715,44],[534,628,18],[534,801,18]])circle(x,z,r,'#88c745','#467e29',4)
 for(const pts of [[[534,546],[534,854]],[[453,715],[613,715]]]){path(pts,'#ffe8b6',19);path(pts,stone,15)}
 for(const [x,z,r] of [[534,715,19],[534,628,14],[534,801,14]])circle(x,z,r,'#acda50','#ffc985',4)
 path(stream,'#528732',43);path(stream,'#d5c8a0',36);path(stream,'#5fb7c1',31);path(stream,'#44b9de',26)
 g.save();g.translate(3,0);path(stream,'#50caf0',17);g.restore()
 for(let i=0;i<6;i++)rect(737+i%2*4,691+i*4,7,1.2,'#b9ffff',.6)
}
function court(x,z,w,h,kind){
 const color=kind===1?'#1578d6':kind===2?'#139dc9':'#1984d8'
 g.save();g.translate(x,z);g.scale(w/126,h/60)
 rect(-63,-30,126,60,color,1,'#e6ffe8',1.15)
 const line=(x,z,X,Z)=>path([[x,z],[X,Z]],white,.82)
 if(!kind){
 for(let dir of [1,-1]){
 g.save();g.scale(dir,1)
 rect(-61,-10,28,20,'#36a7e2',0,white,.84);circle(-33,0,9,null,white,.8)
 g.beginPath();g.arc(-56,0,26,-PI/2,PI/2);paint(null,white,.85)
 line(-61,-26,-56,-26);line(-61,26,-56,26)
 line(-56,-4,-56,4);circle(-54.5,0,1,null,white,.6)
 g.restore()
 }
 line(0,-30,0,30);circle(0,0,6.5,null,white,.9)
 }else{
 rect(-52,-22,104,44,kind===1?'#298ae4':'#1685d2',0,white,.85)
 line(0,-22,0,22)
 if(kind===1){line(-18,-22,-18,22);line(18,-22,18,22)}
 else {for(let k of [-1,1]){line(33*k,-17,33*k,17);line(-52,k*17,52,k*17)}line(-33,0,33,0)}
 }
 g.restore()
}
function sports(){
 rect(64,194,524,225,'#82bf36',109)
 rect(69,194,518,219,'#f45343',109)
 rect(104,229,448,149,'#93c938',74)
 g.save();g.beginPath();g.roundRect(104,229,448,149,74);g.clip()
 for(let i=0;i<15;i+=2)rect(103+i*30,227,30,168,'#81c340')
 g.restore()
 rect(61,378,495,35,'#ee5344')
 for(let i=0;i<=6;i++){
 let t=i*5.8
 rect(69+t,194+t,518-t*2,219-t*2,undefined,109.45-t,'#fff6d7',.94)
 path([[61,413-t],[180,413-t]],white,.88)
 }
 for(let i=0;i<6;i++){
 let x=479+i*3,z=381+i*5.8
 path([[x,z-3],[x,z+2.4]],white,.8);g.font='bold 4.8px sans-serif';g.fillStyle=white;g.fillText(6-i,x-7,z+1.5)
 }
 rect(599,185,326,250,'#348a83',3)
 for(let x of [677,844])for(let z of [337,404])court(x,z,147,60,0)
 court(677,244,146,104,1);court(844,244,151,104,2)
}
export function terrain(){
 slab(568,-28,768,W-18,23,D-18,46,'#a8bfd2',4)
 slab(568,-16,768,W-4,19,D-4,46,'#f3d8aa',3)
 slab(568,-6,768,W,11,D,48,'#8bb841',2)
 g.save();g.beginPath();g.roundRect(L+1,B+1,W-2,D-2,46);g.clip()
 streets();grounds();gardens();sports()
 for(let i=0;i<34000;i++){
 g.fillStyle=rand()<.5?'#2922260b':'#ffffff12';g.fillRect(between(-40,1176),between(125,1416),between(.3,2),between(.3,1.55))
 }
}
export function finishTerrain(){
 g.restore()
 const land=surface(g);land.alphaTest=.5
 plane(568,.025,768,W,D,land)
 const ctx=canvas(1024,1024);ctx.filter='blur(21px)';ctx.fillStyle='rgba(22,85,116,0.38)';ctx.beginPath();ctx.roundRect(105,106,813,814,58);ctx.fill()
 const sh=surface(ctx,true);sh.transparent=true;sh.depthWrite=false
 plane(592,-60,781,1520,1621,sh)
}
