import {box,ball,blob,gem,rod,cyl,sign,spike,mesh,T,rad,PI,tau,rand,between,canvas,surface,plane} from './model.js'
import {shade} from './ground.js'
const cream='#fff3d5',wood='#985d38',iron='#396974',tan='#f0aa6d',brick='#db7048'
export const obstacles=[]
const leaf=[['#4f9839','#79bd3a','#a7d334'],['#2d914a','#58af47','#93ca3b'],['#7aaf20','#a2cc29','#cbe144'],['#2b8c55','#47ac59','#7fcd53'],['#dd638c','#fd93b0','#ffb9bd']]
const pick=a=>a[Math.floor(rand()*a.length)]
function shrub(x,z,r=6,bloom=false){
 blob(x,r*.64,z,r,r*between(.72,1.16),r*.93,pick(['#4e9c32','#7eb435','#89c738','#419341','#96c132']),rand(),rand())
 if(bloom)for(let i=-1;i<2;i++)gem(x+i*r*.55,r*1.41,z+between(-.33,.33)*r,r*.28,r*.21,r*.28,pick(['#ffac37','#fc688f','#fff0ab','#fc5a58']))
 shade(x,z,r*1.45,r*1.37,.32)
}
function tree(x,z,s=1,pink=false){
 const pal=pink?leaf[4]:pick(leaf.slice(0,4)),r=between(11.5,16)*s,h=between(25,32)*s
 obstacles.push([x,z,r*1.1,h+r*1.3])
 shade(x,z,r*1.69,r*1.4,.48)
 cyl(x,h*.43,z,s*2.15,h*.86,wood)
 for(let i of [-1,1])rod([x,h*.32,z],[x+i*r*.66,h*.86,z+1],s*1.28,wood)
 const a=rand()*PI
 blob(x,h*.9,z,r*.93,r*1.03,r,pal[0],a,.05)
 for(let i=0;i<3;i++){
 const j=(i*2*PI/3)+a
 blob(x+r*.5*Math.cos(j),h*.97+between(-3,3)*s,z+r*.5*Math.sin(j),r*.67,r*between(.6,.91),r*.67,pal[1],j,.12)
 }
 blob(x-r*.16,h+r*.47,z+r*.04,r*.78,r*between(.72,1.25),r*.78,pal[2],a,.14)
 if(rand()<.6)shrub(x+r*.48,z+r*.32,r*.46,pink)
}
function row(x,z,X,Z,count,s=1,flowers=false){
 for(let i=0;i<count;i++){
 let t=i/Math.max(1,count-1)
 tree(x+(X-x)*t+between(-3,3),z+(Z-z)*t+between(-3,3),s*between(.76,1.13),flowers===true||flowers>0&&i%flowers===1)
 }
}
function flora(){
 row(19,146,997,146,32,.94);row(-18,163,-18,1206,32,1.17)
 row(40,177,970,177,35,.78);row(43,207,38,437,9,.93)
 row(40,448,445,448,14,.98);row(645,448,916,448,10,.73,4)
 row(587,208,590,410,9,.57);row(760,202,760,292,5,.49)
 row(938,240,940,421,8,.68);row(777,441,897,445,5,.54,3)
 row(989,178,995,833,27,.79);row(996,850,996,1045,7,1)
 row(198,527,206,681,8,.63);row(22,500,19,942,16,.64)
 row(202,714,209,966,11,.58)
 row(36,482,165,478,6,.79)
 row(905,517,907,838,14,.64)
 row(900,873,878,984,6,.65)
 row(908,1036,997,1007,4,.87,3)
 row(402,997,450,992,3,.82);row(624,1004,827,1004,8,.81)
 row(253,1061,447,1061,7,.85);row(643,1061,805,1061,6,.79)
 row(257,1190,439,1190,8,.74,4);row(644,1192,801,1193,6,.71,4)
 row(259,1084,259,1168,4,.8);row(444,1088,444,1171,4,.78,3)
 row(647,1084,642,1169,4,.79,3);row(789,1085,797,1165,4,.85)
 for(let i=0;i<8;i++)tree(between(276,421),between(1093,1168),between(.78,1.1),i===2)
 for(let i=0;i<6;i++)tree(between(666,777),between(1082,1170),between(.75,1.02),i===3)
 row(44,1194,164,1195,5,.96);row(865,1178,898,1186,2,.79)
 row(171,1037,169,1147,4,.89);row(34,1035,37,1152,5,.89)
 row(1,1393,968,1394,19,1.11)
 row(1158,167,1159,1188,19,.93)
 for(let i=0;i<170;i++)shrub(between(14,984),between(1382,1404),between(4,9),rand()<.28)
 for(let i=0;i<150;i++)shrub(between(12,993),between(136,155),between(5,9))
}
function flowerbeds(){
 for(let i of [-1,1]){
 row(534+i*52,589,534+i*52,654,3,.83)
 row(534+i*52,771,534+i*52,814,3,.77,3)
 }
 for(let j=0;j<4;j++)for(let i=0;i<10;i++){
 const a=(i/10+.06)*PI/2+j*PI/2
 shrub(534+Math.sin(a)*67,715+Math.cos(a)*67,5.4,i%3===0)
 for(let r of [31,41])if(i>1&&i<9)shrub(534+Math.sin(a)*r,715+Math.cos(a)*r,4.8,true)
 }
 for(let z of [628,715,801]){cyl(534,2,z,12,4,cream,true);shrub(534,z,10,true)}
 for(let t of [[706,593],[783,578],[793,617],[708,645],[793,665],[701,687],[787,713],[709,745],[793,774],[712,788],[780,814],[701,823]]){
 tree(...t,between(.81,1.16),[617,774,645].includes(t[1]))
 }
 for(let i=0;i<110;i++){
 let z=between(577,822),x=rand()>.5?between(687,711):between(783,808)
 shrub(x,z,between(3.7,7.9),i%4===0)
 }
 for(let z of [730]){
 let x=750
 const h=i=>2+9*Math.cos(i/11*PI/2)
 for(let i=-11;i<=11;i++){
 box(x+i*2.85,h(i),z,3.2,2.2,17,'#f9c68a',0,0,-i*.04)
 for(let j of [-1,1]){
 let Z=z+j*8
 if(i%2===0)box(x+i*2.85,h(i)+3,Z,1.1,8,1.1,cream)
 box(x+i*2.85,h(i)+7,Z,3.1,1.25,1.4,brick,0,0,-i*.04)
 box(x+i*2.85,h(i),Z,3.1,3,1.2,cream,0,0,-i*.04)
 }
 }
 }
}
function fence(x,z,X,Z,high=15){
 let l=Math.hypot(X-x,Z-z),a=Math.atan2(z-Z,X-x),n=Math.ceil(l/34)
 box((x+X)/2,high*.32,(z+Z)/2,l,high*.64,4.3,brick,a)
 box((x+X)/2,high*.64,(z+Z)/2,l,1.6,5,cream,a)
 box((x+X)/2,high*.95,(z+Z)/2,l,1.3,2.4,iron,a)
 for(let i=0;i<=n;i++){
 const xx=x+(X-x)*i/n,zz=z+(Z-z)*i/n
 box(xx,high*.53,zz,6.6,high*1.06,6.6,tan)
 box(xx,high*1.1,zz,7.6,2,7.6,cream)
 if(i<n)for(let j=1;j<8;j++)box(xx+j*(X-x)/n/8,high*.79,zz+j*(Z-z)/n/8,.65,high*.35,.65,iron)
 }
}
function entrances(){
 fence(18,163,1011,163);fence(18,163,18,1224);fence(1011,163,1011,1224)
 for(let [a,b] of [[18,190],[240,454],[631,810],[860,1011]]){
 fence(a,1224,b,1224,18)
 for(let x=a+3;x<b;x+=7)shrub(x,1230,4.8,true)
 }
 for(let x of [215,835]){
 for(let k of [-1,1]){
 box(x+k*22,11,1210,7,22,29,tan);box(x+k*22,23,1210,9,3,31,cream)
 }
 box(x,21,1221,44,4,5,brick);sign(x,21,1224,19,5,'側 門')
 }
 for(let k of [-1,1]){
 let x=542+k*55
 for(let dz of [-24,-8,8,24])obstacles.push([x,1200+dz,13,35])
 box(x,15,1200,18,30,61,tan);box(x,31,1200,22,4,65,cream)
 box(x,34,1200,18,3,64,'#f1ac6c')
 box(x,16,1228,15,31,8,brick)
 box(x+k*20,11,1210,24,22,27,'#ed9563')
 box(x+k*20,23,1210,26,3,30,cream)
 box(x+k*20,15,1224,19,8,1,'#2e6e8b')
 for(let i=-1;i<=1;i++)box(x+k*20+i*5,15,1224.8,.68,8,1,cream)
 box(x,21,1232,15,3.7,1.8,cream)
 }
 sign(617,6,1224.5,25,6,'新北高中','#ffef9f','#1b7051')
 for(let z=238;z<1150;z+=158)lamp(1020,z,1)
 for(let x=90;x<980;x+=202)lamp(x,1370,-1,PI/2)

}
function lamp(x,z,s,a=0){
 const dx=Math.cos(a)*s,dz=Math.sin(a)*s
 cyl(x,17,z,1,34,'#62758a');cyl(x,3,z,2.2,6,iron)
 rod([x,32,z],[x+dx*6,39,z+dz*6],1,'#777f8b')
 box(x+dx*9,39,z+dz*9,8,2,3,cream,-a)
}
function sportDetails(){
 for(let x of [677,844])for(let z of [337,404])for(let k of [-1,1]){
 let X=x+k*69
 cyl(X,8,z,1.16,16,iron);box(X-k*3,16,z,6,1.5,2,iron);box(X-k*5,16,z,.8,8,12,'#f9f8f3');box(X-k*5.42,15,z,.38,4,6,brick)
 cyl(X-k*7,13,z,2.15,.61,'#fc703b')
 }
 for(let x of [677,844]){
 for(let k of [-1,1])cyl(x,8,244+43*k,1.2,16,cream)
 let h=x===677?15:8
 for(let i=0;i<6;i++)box(x,h-i*1.3,244,.36,i===0?1.3:.42,86,i===0?cream:iron)
 for(let i=-42;i<44;i+=3)box(x,h-3.2,244+i,.37,6.4,.37,iron)
 }
 for(let x of [601,754,766,922]){
 for(let z=193;z<=297;z+=13)cyl(x,13,z,.91,26,iron)
 for(let j=1;j<=6;j++)box(x,4*j,245,.8,j===6?1.6:.43,104,iron)
 }
 for(let x of [677,844]){
 for(let i=-5;i<=5;i++)cyl(x+i*15,13,192,.87,26,iron)
 for(let j=0;j<5;j++)box(x,5+j*5,192,153,.78,.8,iron)
 }
 box(324,5,432,54,10,21,brick);box(324,10,432,57,2,24,cream)
 for(let k of [-1,1])for(let j of [-1,1])box(324+k*21,20,432+7*j,2.5,22,2.5,cream)
 box(324,31,432,54,3,24,cream);box(324,16,443,47,10,1,iron)
 sign(324,16,444,43,8,'新 北 高 中',cream,iron)
 for(let x of [269,275,281]){cyl(x,22,424,.66,44,cream);ball(x,44,424,1,1,1,'#f4b538')}
 for(let z of [300,663]){
 let x=z===300?937:929, len=z===300?162:283
 for(let k=0;k<=(z===300?0:1);k++){
 for(let i=0;i<10;i++){
 let a=i*PI/10+PI/20
 box(x+k*24+Math.cos(a)*11,14+Math.sin(a)*10,z,3.6,.9,len,'#a6bbd7',0,0,a+PI/2)
 for(let j=0;j<7;j++)box(x+k*24+Math.cos(a)*11,14+Math.sin(a)*10+.64,z-len/2+len*j/6,3.6,1.3,.88,cream,0,0,a+PI/2)
 }
 for(let j=0;j<7;j++)for(let s of [-1,1])box(x+k*24+10*s,7,z-len/2+len*j/6,.95,15,.95,iron)
 }
 }
}
export function landscape(){flora();flowerbeds();entrances();sportDetails()}
