import {T,world,scene} from './model.js'
import {actors} from './life.js'
// Preserve a still camera's color and depth so characters can walk behind buildings.
export function createCache(renderer,camera){
 const layer=new T.WebGLRenderTarget(1,1,{samples:devicePixelRatio>=1.7?0:4,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  vertexShader:'varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D colorFrame;
  uniform sampler2D depthFrame;
  varying vec2 vUv;
  void main(){
    gl_FragColor=texture2D(colorFrame,vUv);
    gl_FragDepth=texture2D(depthFrame,vUv).r;
    gl_FragColor.rgb /= max(gl_FragColor.a, 0.0001);
    #include <colorspace_fragment>
    gl_FragColor.rgb *= gl_FragColor.a;
  }`,
  uniforms:{colorFrame:{value:layer.texture},depthFrame:{value:layer.depthTexture}},
  depthWrite:true,depthFunc:T.AlwaysDepth
 }))
 quad.frustumCulled=false;quad.renderOrder=-999
 scene.add(quad)
 const size=new T.Vector2()
 return (dirty)=>{
   if(dirty){
    renderer.getDrawingBufferSize(size);layer.setSize(size.x,size.y)
    quad.visible=false
    const showing=actors.map(a=>a.pivot.visible)
    actors.forEach(a=>a.pivot.visible=false)
    world.visible=true
    renderer.setRenderTarget(layer);renderer.render(scene,camera);renderer.setRenderTarget(null)
    actors.forEach((a,i)=>a.pivot.visible=showing[i])
    world.visible=false
   }
   quad.visible=true
   renderer.render(scene,camera)
 }
}
