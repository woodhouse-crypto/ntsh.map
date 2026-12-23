import test from 'node:test'
import assert from 'node:assert/strict'
import {places,byId} from '../src/places.js'
import {world} from '../src/model.js'
// Actor tests only need an unpainted canvas for each contact shadow.
globalThis.document={createElement:()=>({getContext:()=>({canvas:{},createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})})}
const {actors,populate,animateLife}=await import('../src/life.js')
populate()
animateLife(0,null)
test('21 named places with positive footprints, heights and valid cameras',()=>{
 assert.equal(Object.keys(byId).length,21)
 for(const p of places){
  assert.ok(p.name&&p.info&&p.h>=0&&p.w>0&&p.d>0&&p.pitch>0&&p.pitch<90)
  assert.ok(p.x>0&&p.x<1020&&p.z>155&&p.z<1230)
 }
 assert.ok(byId.gate.z>byId.plaza.z&&byId.plaza.z>byId.admin.z)
 assert.ok(byId.zhi.x<byId.euro.x&&byId.euro.x<byId.cheng.x&&byId.cheng.x<byId.chinese.x&&byId.chinese.x<byId.pu.x)
})
test('all students and vehicles have geometry, dialogue and a destination',()=>{
 assert.equal(actors.filter(a=>!a.car).length,15)
 assert.equal(actors.filter(a=>a.car).length,12)
 for(const a of actors){
  assert.ok(a.name&&a.msg&&byId[a.dest])
  a.model.traverse(m=>{
    if(!m.geometry)return
    for(let attr of Object.values(m.geometry.attributes))assert.ok(attr.array.every(Number.isFinite))
  })
 }
})
test('no perpendicular traffic collisions across two cycles and no walkers on the road',()=>{
 const cars=actors.filter(a=>a.car),people=actors.filter(a=>!a.car),home=actors.map(a=>a.pivot.position.clone())
 for(let i=0;i<740;i++){
  animateLife(.1,null)
  for(let a of people){
   assert.ok(a.pivot.position.z<1258&&a.pivot.position.x<1040)
  }
  for(let a of cars.filter(a=>a.vert))for(let b of cars.filter(b=>!b.vert)){
    const p=a.pivot.position,q=b.pivot.position
    assert.ok(Math.abs(p.x-q.x)>32||Math.abs(p.z-q.z)>32)
  }
 }
 actors.forEach((a,i)=>assert.ok(a.pivot.position.distanceTo(home[i])>.01))
})
test('a selected speaker stays in place',()=>{
 for(let a of [actors[0],actors[16]]){
  const pt=a.pivot.position.clone()
  animateLife(1,a)
  assert.ok(pt.equals(a.pivot.position))
 }
})
test('walking routes keep the plaza emblem clear',()=>{
 const {x,z}=byId.plaza
 for(const person of actors.filter(a=>!a.car)){
  for(const p of person.path.getSpacedPoints(150)){
   assert.ok(Math.hypot(p.x-x,p.z-z)>66,person.name)
  }
 }
})
