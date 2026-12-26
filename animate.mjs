// Rebuild from four still WebPs with Node 22+, three@0.188.0 and FFmpeg (libwebp_anim).
// Run "node animate.mjs" from the repository root.
import * as T from 'three';
import {spawnSync,spawn} from 'node:child_process';
import {once} from 'node:events';
const W=832,H=466,N=60,TAU=2*Math.PI;
const camera=new T.PerspectiveCamera(46,W/H,.1,2400);
camera.position.z=H/(2*Math.tan(23*Math.PI/180));
camera.updateMatrixWorld();
const scene=new T.Scene(), v=new T.Vector3();
const at=(obj,x,y,z)=>{let scale=1-z/camera.position.z;obj.position.set((x-W/2)*scale,(H/2-y)*scale,z)};
const project=(obj,x=0,y=0,z=0)=>{
  v.set(x,y,z).applyMatrix4(obj.matrixWorld).project(camera);
  return [(1+v.x)*W/2,(1-v.y)*H/2];
};
let pixels;
function glow(x,y,r,power,color){
  for(let j=Math.max(0,Math.floor(y-r));j<Math.min(H,y+r);j++){
    for(let i=Math.max(0,Math.floor(x-r));i<Math.min(W,x+r);i++){
      let w=1-((i-x)**2+(j-y)**2)/(r*r);
      if(w<=0)continue;
      const o=(j*W+i)*3;
      for(let c=0;c<3;c++)pixels[o+c]=Math.min(255,pixels[o+c]+power*w*w*color[c]);
    }
  }
}
// A small software rasterizer keeps the build usable without a GPU or browser.
function tri(a,b,c){
  const side=(s,t,x,y)=>(x-s[0])*(t[1]-s[1])-(y-s[1])*(t[0]-s[0]);
  const xs=[a[0],b[0],c[0]],ys=[a[1],b[1],c[1]];
  for(let y=Math.max(0,Math.floor(Math.min(...ys)));y<Math.min(H,Math.max(...ys));y++)
  for(let x=Math.max(0,Math.floor(Math.min(...xs)));x<Math.min(W,Math.max(...xs));x++){
    let d=side(a,b,x,y),e=side(b,c,x,y),f=side(c,a,x,y);
    if((d>=0&&e>=0&&f>=0)||(d<=0&&e<=0&&f<=0))pixels.set([33,19,15],(y*W+x)*3);
  }
}
function flock(t){
  for(let i=0;i<5;i++){
    const bird=new T.Group();scene.add(bird);
    let a=TAU*(t+i*.029);
    at(bird,523+83*Math.cos(a),102+42*Math.sin(a)+i*6,125*Math.sin(a)-65);
    bird.rotation.z=.38*Math.cos(a);bird.rotation.y=.78*Math.cos(a);
    bird.scale.setScalar(1-i*.084);
    for(let side of [-1,1]){
      const wing=new T.Object3D();bird.add(wing);
      wing.rotation.x=side*.32;
      wing.rotation.z=side*(.35+.53*Math.sin(4*a+i));
      wing.updateWorldMatrix(true,false);
      const q=(x,y,z=0)=>project(wing,x*side,y,z);
      tri(q(0,-1),q(8,3),q(4,-2));tri(q(4,-2),q(8,3),q(16,2,3));
    }
  }
}
function camp(t){
  const a=t*TAU;
  glow(413,387,95,.21+.065*Math.sin(7*a)+.044*Math.sin(13*a),[220,70,9]);
  for(let i=0;i<49;i++){
    const particle=new T.Object3D();scene.add(particle);
    const age=(t*(1+i%2)+i*.61803399)%1;
    const z=100*Math.sin(i*43+age*6);
    at(particle,412+Math.sin(47*i)*49+age*(45*Math.sin(i*17)+17*Math.sin(8*age+i)),382-(163+59*Math.sin(i))*age-29*age*age,z);
    particle.updateMatrixWorld();
    let [x,y]=project(particle);
    const f=Math.sin(Math.PI*age);
    glow(x,y,6,f*.42,[230,65,4]);glow(x,y,2.7+z/120,f*1.4,[255,153,38]);
  }
}
function interior(t,shop){
  let a=t*TAU;
  if(shop){
    for(let [i,x] of [278,334,380,422].entries()){
      glow(x,46,35,.31+.26*Math.sin(a*2-i*1.45),[255,104,13]);
    }
    glow(790,152,62,.18+.084*Math.cos(5*a),[255,136,19]);
  }else{
    glow(116,79,76,.23+.072*Math.sin(5*a)+.046*Math.cos(9*a),[250,123,17]);
    for(let i=0;i<30;i++){
      const mote=new T.Object3D();scene.add(mote);
      at(mote,288+Math.sin(i*13)*103+Math.cos(a+i)*12,165+Math.cos(i*57)*117+Math.sin(a+i*7)*19,91*Math.cos(a+i));
      mote.updateMatrixWorld();glow(...project(mote),2.3,.55+.37*Math.sin(a+i),[236,191,105]);
    }
  }
}
for(const name of ['trail','store','workshop','camp']){
  const frame=spawnSync('ffmpeg',['-loglevel','error','-i',name+'.webp','-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:4e6}).stdout;
  if(frame.length!==W*H*3)throw Error('Check dimensions of '+name);
  const enc=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',W+'x'+H,'-r','15','-i','-','-c:v','libwebp_anim','-quality','87','-loop','0',name+'-motion.webp'],{stdio:['pipe','inherit','inherit']});
  const done=once(enc,'close');
  for(let n=0;n<N;n++){
    scene.clear();pixels=Buffer.from(frame);
    if(name==='trail')flock(n/N);
    else if(name==='camp')camp(n/N);
    else interior(n/N,name==='workshop');
    if(!enc.stdin.write(pixels))await once(enc.stdin,'drain');
  }
  enc.stdin.end();if((await done)[0])throw Error('Encoding failed');console.log(name);
}
