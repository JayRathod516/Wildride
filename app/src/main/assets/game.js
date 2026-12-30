document.head.insertAdjacentHTML("beforeend",`<style>
:root{--ink:#f6f4e8;--panel:rgba(22,48,34,.62);--hot:#f2a93b}
html,body{margin:0;height:100%;overflow:hidden;background:#9fcbe0;color:var(--ink);font-family:'Barlow Condensed',system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
canvas{display:block}
button{position:fixed;border:2px solid var(--ink);background:var(--panel);color:var(--ink);font:700 22px 'Barlow Condensed',sans-serif;width:72px;height:72px;border-radius:50%;touch-action:none;-webkit-touch-callout:none}
button.on{background:var(--hot)}
.b{bottom:calc(20px + env(safe-area-inset-bottom,0px))}
#L{left:14px}#R{left:98px}#G{right:14px;width:86px;height:86px}#B{right:112px}
#reset{top:calc(128px + env(safe-area-inset-top,0px));right:12px;width:48px;height:48px}
button svg{width:60%;height:60%;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
#spd{position:fixed;left:14px;top:calc(10px + env(safe-area-inset-top,0px));font-size:44px;font-weight:700;text-shadow:0 2px 4px #0008}
#spd small{font-size:18px}
#map{position:fixed;right:12px;top:calc(12px + env(safe-area-inset-top,0px));background:var(--panel);border-radius:8px}
#app{position:fixed;left:0;top:0;width:100%;height:100%;overflow:hidden}
#app.turn{width:100vh;height:100vw;transform-origin:0 0;transform:translateX(100vw) rotate(90deg)}

#view{top:calc(128px + env(safe-area-inset-top,0px));right:72px;width:48px;height:48px}
#V{right:186px;width:60px;height:60px}
#grade{top:calc(128px + env(safe-area-inset-top,0px));right:132px;width:48px;height:48px}
#sound{top:calc(128px + env(safe-area-inset-top,0px));right:192px;width:48px;height:48px}
#lm{position:fixed;left:0;right:0;top:18px;text-align:center;font-size:24px;font-weight:700;text-shadow:0 2px 4px #000a;pointer-events:none}
#time{top:calc(128px + env(safe-area-inset-top,0px));right:252px;width:48px;height:48px}

/* layout: steering bottom left, pedals bottom right, tools in one row beside the map */
#app{--pad:18px}#app.turn{--pad:34px}
#app .b{bottom:calc(18px + env(safe-area-inset-bottom,0px))}
#app #L{left:var(--pad);width:84px;height:84px}
#app #R{left:calc(var(--pad) + 100px);width:84px;height:84px}
#app #G{right:var(--pad);width:96px;height:96px}
#app #B{right:calc(var(--pad) + 112px);width:76px;height:76px}
#app #V{right:calc(var(--pad) + 18px);bottom:calc(128px + env(safe-area-inset-bottom,0px));width:60px;height:60px}
#app #map{top:12px;right:var(--pad)}
#app #reset,#app #view,#app #grade,#app #sound,#app #time{top:12px;width:44px;height:44px;border-radius:50%}
#app #reset{right:calc(var(--pad) + 124px)}#app #view{right:calc(var(--pad) + 176px)}#app #grade{right:calc(var(--pad) + 228px)}
#app #sound{right:calc(var(--pad) + 280px)}#app #time{right:calc(var(--pad) + 332px)}
#app #spd{left:var(--pad)}#app #lm{top:72px}
#blur{position:absolute;inset:0;display:none;pointer-events:none;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);-webkit-mask-image:radial-gradient(ellipse at center,transparent 42%,#000 78%);mask-image:radial-gradient(ellipse at center,transparent 42%,#000 78%)}
#app button,#app #map{background-color:rgba(10,22,30,.26);border:1px solid rgba(255,255,255,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
#app button.on{background-color:rgba(242,169,59,.7)}
#app #spd{background:rgba(10,22,30,.26);padding:2px 14px 6px;border-radius:14px;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}

#app button{display:none!important}</style>`);
document.body.insertAdjacentHTML("afterbegin",`<div id="app"><div id="blur"></div><div id="spd"><span id="v">0</span> <small>km/h</small><div id="info" style="font-size:14px"></div></div>
<canvas id="map" width="112" height="112"></canvas>
<button id="view" aria-label="Change camera"><svg viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3"/></svg></button>
<button id="sound" aria-label="Sound on or off"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg></button>
<div id="lm"></div>
<button id="time" aria-label="Change time of day"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg></button>
<button id="reset" aria-label="Back to road"><svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2-4.9M18 3v5h-5"/></svg></button>
<button class="b" id="L" aria-label="Steer left">◀</button><button class="b" id="R" aria-label="Steer right">▶</button>
<button class="b" id="B" aria-label="Brake"><svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg></button><button class="b" id="V" aria-label="Reverse"><svg viewBox="0 0 24 24"><path d="M5 5l7 7 7-7M5 12l7 7 7-7"/></svg></button><button class="b" id="G" aria-label="Accelerate"><svg viewBox="0 0 24 24"><path d="M5 12l7-7 7 7M5 19l7-7 7 7"/></svg></button>
</div>`);
window.addEventListener('error',e=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:8px;right:8px;top:40%;z-index:9;background:#000c;color:#fff;padding:8px';d.textContent='Error: '+e.message+' (line '+e.lineno+')';document.body.append(d)});

const V=(x,y,z)=>new THREE.Vector3(x,y,z),clamp=THREE.MathUtils.clamp,lerp=THREE.MathUtils.lerp;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ===== 1. PERLIN NOISE ===== */
const P=[...Array(256).keys()];
for(let i=255;i>0;i--){const j=rnd()*(i+1)|0;[P[i],P[j]]=[P[j],P[i]]}
const perm=P.concat(P);
const fade=t=>t*t*t*(t*(t*6-15)+10);
const grad=(h,x,y)=>((h&1)?-x:x)+((h&2)?-y:y);
function perlin(x,y){
 const X=Math.floor(x)&255,Y=Math.floor(y)&255;x-=Math.floor(x);y-=Math.floor(y);
 const u=fade(x),a=perm[X]+Y,b=perm[X+1]+Y;
 return lerp(lerp(grad(perm[a],x,y),grad(perm[b],x-1,y),u),
             lerp(grad(perm[a+1],x,y-1),grad(perm[b+1],x-1,y-1),u),fade(y));
}
function baseH(x,z){
 let h=perlin(x/170,z/170)*28+perlin(x/60,z/60)*7+perlin(x/22,z/22)*1.5;
 if(h<0)h*=.2;
 const edge=clamp((Math.hypot(x,z)-280)/120,0,1); // mountains around the world
 return h+edge*edge*(55+perlin(x/50,z/50)*30);
}

/* ===== 2. SPLINE ROAD ===== */
const ctrl=[];
for(let i=0;i<14;i++){const a=i/14*Math.PI*2,r=190+perlin(i*.73,3.3)*120+(rnd()-.5)*50;ctrl.push(V(Math.cos(a)*r,0,Math.sin(a)*r))}
const curve=new THREE.CatmullRomCurve3(ctrl,true,'centripetal');
const N=800,road=curve.getSpacedPoints(N).slice(0,N);
let ys=road.map(p=>Math.max(baseH(p.x,p.z),0));
for(let k=0;k<4;k++)ys=ys.map((_,i)=>{let s=0;for(let j=-12;j<=12;j++)s+=ys[(i+j+N)%N];return s/25});
road.forEach((p,i)=>p.y=ys[i]);
const cells={};
road.forEach((p,i)=>{const k=Math.floor(p.x/30)+','+Math.floor(p.z/30);(cells[k]=cells[k]||[]).push(i)});
function near(x,z){
 const cx=Math.floor(x/30),cz=Math.floor(z/30);let d=1e9,y=0;
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const n of cells[(cx+i)+','+(cz+j)]||[]){
  const e=Math.hypot(road[n].x-x,road[n].z-z);if(e<d){d=e;y=road[n].y}}
 return{d,y};
}
const lakes=[60,260,460,660].map(i=>{const p=road[i],q=road[(i+1)%N],l=Math.hypot(q.x-p.x,q.z-p.z);
 return{x:p.x-(q.z-p.z)/l*32,z:p.z+(q.x-p.x)/l*32,y:p.y-1.2}});
const lakeD=(x,z)=>Math.min(...lakes.map(k=>Math.hypot(k.x-x,k.z-z)));
/* ===== VILLAGES and their branch roads ===== */
const laneCells={};
const VILLS=[[45,-75,'Pine Village'],[-80,-58,'Hill Village'],[-18,88,'Sunflower Village']].map(([VX,VZ,name])=>{
 const VY=Math.max(baseH(VX,VZ),1);let J=0,jd=1e9;road.forEach((p,i)=>{const d=Math.hypot(p.x-VX,p.z-VZ);if(d<jd&&lakeD(p.x,p.z)>45){jd=d;J=i}});
 const P0=road[J],bend=jd*.18,nx0=-(VZ-P0.z),nz0=VX-P0.x,nl=Math.hypot(nx0,nz0)||1;
 const mid=[[.33,1],[.7,-.6]].map(([t,k])=>V(lerp(P0.x,VX,t)+nx0/nl*bend*k,0,lerp(P0.z,VZ,t)+nz0/nl*bend*k));
 const lane=new THREE.CatmullRomCurve3([V(P0.x,0,P0.z),...mid,V(VX,0,VZ)],false,'centripetal').getSpacedPoints(140);
 lane.forEach((p,i)=>{p.y=lerp(P0.y,VY,clamp((i-16)/104,0,1));const k=Math.floor(p.x/20)+','+Math.floor(p.z/20);(laneCells[k]=laneCells[k]||[]).push(p)});
 return{VX,VZ,VY,name,lane}});
const vilD=(x,z)=>Math.min(...VILLS.map(v=>Math.hypot(x-v.VX,z-v.VZ)));
function laneNear(x,z){let d=99,y=0;const cx=Math.floor(x/20),cz=Math.floor(z/20);
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const p of laneCells[(cx+i)+','+(cz+j)]||[]){const e=Math.hypot(p.x-x,p.z-z);if(e<d){d=e;y=p.y}}return{d,y}}
function villageShape(x,z,h){const h0=h,keep=clamp((near(x,z).d-7)/9,0,1);for(const v of VILLS){const d=Math.hypot(x-v.VX,z-v.VZ);if(d<58)h=lerp(v.VY,h,clamp((d-40)/18,0,1))}
 const n=laneNear(x,z);if(n.d<18)h=lerp(n.y,h,clamp((n.d-7)/11,0,1));return lerp(h0,h,keep)}
function slowHeight(x,z){let h=roadHeight(x,z);
 h+=(perlin(x/11,z/11)*1.3+perlin(x/5.5,z/5.5)*.35)*clamp((near(x,z).d-9)/10,0,1);
 for(const k of lakes){const d=Math.hypot(k.x-x,k.z-z);if(d<26)h=lerp(lerp(k.y-3,k.y+.6,clamp((d-12)/6,0,1)),h,clamp((d-18)/8,0,1))}
 return villageShape(x,z,h)}
function roadHeight(x,z){ // terrain blended flat under the road
 const n=near(x,z),b=baseH(x,z);if(n.d>30)return b;
 const t=clamp((n.d-8)/22,0,1);return lerp(n.y,b,t*t*(3-2*t));
}

/* ===== FAST HEIGHT LOOKUP (lag fix) ===== */
const HG=new Float32Array(401*401),DG=new Float32Array(401*401);
for(let j=0;j<401;j++)for(let i=0;i<401;i++){const px=i*2-400,pz=j*2-400;HG[j*401+i]=slowHeight(px,pz);DG[j*401+i]=Math.min(near(px,pz).d,laneNear(px,pz).d,99)}
function look(G,x,z){const u=clamp((x+400)/2,0,399.9),v=clamp((z+400)/2,0,399.9),i=u|0,j=v|0,k=j*401+i;
 return lerp(lerp(G[k],G[k+1],u-i),lerp(G[k+401],G[k+402],u-i),v-j)}
const height=(x,z)=>look(HG,x,z),roadD=(x,z)=>look(DG,x,z);

/* ===== 8. ATMOSPHERIC SCATTERING (sky + haze) ===== */
const SKY=`vec3 sky(vec3 d){vec3 S=normalize(vec3(.35,.4,.85));float c=dot(d,S),m=1./(max(d.y,0.)+.15);
 vec3 bR=vec3(.058,.135,.331),bM=vec3(.02),bT=bR+bM;
 float pR=.0597*(1.+c*c),pM=.0336/pow(1.578-1.52*c,1.5);
 vec3 col=(bR*pR+bM*pM)/bT*(1.-exp(-bT*m))*exp(-bR*.45)*32.+vec3(.015,.02,.03);
 return 1.-exp(-col*1.6)+vec3(1.,.92,.75)*smoothstep(.9994,.9998,c);}`;
THREE.ShaderChunk.fog_pars_vertex='varying vec3 vF;';
THREE.ShaderChunk.fog_vertex='vF=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;';
THREE.ShaderChunk.fog_pars_fragment='varying vec3 vF;'+SKY;
THREE.ShaderChunk.fog_fragment='vec3 wp=cameraPosition+vF;float mist=clamp((5.-wp.y)/9.,0.,1.)*(1.-exp(-length(vF)*.018))*(.55+.3*sin(wp.x*.06+sin(wp.z*.04)*2.));vec3 fd=normalize(vF);gl_FragColor.rgb=mix(gl_FragColor.rgb,sky(normalize(vec3(fd.x,.04,fd.z))),1.-exp(-pow(length(vF)*.0048,2.)));gl_FragColor.rgb+=vec3(1.,.78,.45)*pow(max(dot(fd,normalize(vec3(.35,.4,.85))),0.),6.)*(1.-exp(-length(vF)*.012))*.3;';

const scene=new THREE.Scene();scene.fog=new THREE.Fog(0,1,400);
const cam=new THREE.PerspectiveCamera(62,1,.3,1500);
const ren=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
let res=Math.min(devicePixelRatio,1.6);
const app=document.getElementById('app');app.prepend(ren.domElement);
function size(){const p=innerHeight>innerWidth,w=p?innerHeight:innerWidth,h=p?innerWidth:innerHeight; // portrait is rotated to landscape
 app.className=p?'turn':'';ren.setPixelRatio(res);ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
const hemi=new THREE.HemisphereLight(0xcfdcff,0x5a6a30,.75);scene.add(hemi); // 5. Sky light
const rim=new THREE.DirectionalLight(0x9cc4ff,.35);rim.position.set(-.5,.35,-.8);scene.add(rim);
const sun=new THREE.DirectionalLight(0xfff0d8,.95);sun.position.set(.35,.4,.92);scene.add(sun);
const giLight=new THREE.AmbientLight(0x4a5868,.4);scene.add(giLight); // 4. Global Illumination ambient indirect light
function lit(o={}){const{roughness=.8,metalness=0,emissive=0,emissiveIntensity=0,roughnessMap,normalMap,flatShading,...rest}=o;
 if(!normalMap&&roughness>=.5&&!emissive)return new THREE.MeshLambertMaterial(rest);
 return new THREE.MeshPhongMaterial(Object.assign(rest,{shininess:(1-roughness)*120+6,specular:metalness>.5?0xbbbbbb:0x333333},normalMap?{normalMap}:{},flatShading?{flatShading}:{},emissive?{emissive:new THREE.Color(emissive),emissiveIntensity}:{}))}
const RUBBER=[0x1c1c1c,0x151515],PAINT=[0xb51520,0xd8432f,0xc4161c,0xd01c22],METAL=[0xbbbbbb,0xdddddd,0xdfe3e6,0xb8bcc0];
function emit(c,power=2.5){return new THREE.MeshStandardMaterial({color:c,emissive:new THREE.Color(c),emissiveIntensity:power,roughness:.2,metalness:.1})} // 3. Emissive material
const mat=c=>lit({color:c,roughness:RUBBER.includes(c)?.95:PAINT.includes(c)?.25:METAL.includes(c)?.3:.75,metalness:METAL.includes(c)?.9:PAINT.includes(c)?.35:0});
const envScene=new THREE.Scene();envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:SKY+'varying vec3 d;void main(){vec3 r=normalize(d);gl_FragColor=vec4(mix(vec3(.16,.14,.09),sky(r),smoothstep(-.1,.1,r.y)),1.);}'})));
// albedo, normal and roughness maps generated from one height field
function pbr(r,g,b,vary,bump,rough){const n=128,h=new Float32Array(n*n);for(let i=0;i<h.length;i++)h[i]=rnd();
 const at=(x,y)=>h[((y+n)%n)*n+(x+n)%n],soft=(x,y)=>(at(x,y)*2+at(x+1,y)+at(x-1,y)+at(x,y+1)+at(x,y-1))/6;
 const make=fn=>{const c=document.createElement('canvas');c.width=c.height=n;const x2=c.getContext('2d'),img=x2.createImageData(n,n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,v=fn(x,y);img.data[i]=v[0];img.data[i+1]=v[1];img.data[i+2]=v[2];img.data[i+3]=255}
  x2.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t};
 return{map:make((x,y)=>{const k=(soft(x,y)-.5)*vary;return[r+k,g+k,b+k]}),
  normalMap:make((x,y)=>[128+(soft(x-1,y)-soft(x+1,y))*bump,128+(soft(x,y-1)-soft(x,y+1))*bump,255]),
  roughnessMap:make((x,y)=>{const v=rough*255+(at(x,y)-.5)*50;return[v,v,v]})}}
const dome=new THREE.Mesh(new THREE.SphereGeometry(600,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;}',
 uniforms:{t:{value:0},night:{value:0}},fragmentShader:SKY+`
varying vec3 d;uniform float t,night;
float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float dens(vec3 p){vec3 q=p*.9+vec3(t*.02,0.,t*.008);float n=ns(q)*.66+ns(q*2.1)*.34;
 float h=(p.y-2.)/1.2;return clamp((n-.5)*2.4,0.,1.)*smoothstep(0.,.2,h)*smoothstep(1.,.5,h);}
void main(){vec3 r=normalize(d),col=sky(r);
 if(r.y>.03){vec3 S=normalize(vec3(.35,.4,.85));float st=1.2/r.y/8.,a=0.;vec3 acc=vec3(0.),p=r*(2./r.y);
  p+=r*st*.5;
  for(int i=0;i<8;i++){float k=dens(p);if(k>.01){float lit=exp(-dens(p+S*.35)*2.2);
    vec3 c=mix(vec3(.55,.62,.74),vec3(1.,.96,.9),lit);float al=1.-exp(-k*min(st,.6)*4.);
    acc+=(1.-a)*al*c;a+=(1.-a)*al;if(a>.95)break;}p+=r*st;}
  col=mix(col,acc+col*(1.-a),smoothstep(.03,.2,r.y));}
 col=mix(col,min(col,vec3(1.)),night);if(r.y>.05&&hs(floor(r*170.))>.985&&col.r<.6)col+=vec3(2.2)*night;float sd=max(dot(r,normalize(vec3(.35,.4,.85))),0.);vec3 hd=col*.95+vec3(1.6,1.05,.55)*(pow(sd,40.)*.8+pow(sd,6.)*.1);col=clamp((hd*(2.51*hd+.03))/(hd*(2.43*hd+.59)+.14),0.,1.);gl_FragColor=vec4(col,1.);}`}));
dome.renderOrder=1; // drawn last, so clouds are only computed where sky is visible
scene.add(dome); // sky dome drawn directly: no cube-map buffers that can show black blocks

for(let k=0;k<8;k++){const a=k*.785+.3,H=220+(k*73%110),g0=new THREE.ConeGeometry(180,H,44,22,true),p=g0.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=y/H+.5,g=Math.atan2(z,x),
  ridge=1-Math.abs(perlin(Math.cos(g)*3+k*7,Math.sin(g)*3+t*2)),m=1+(ridge-.7)*.9*(1-t*.5)+perlin(g*9,t*11)*.13;
  p.setXYZ(i,x*m,y+perlin(g*6+k,t*8)*26*(1-t*.4),z*m)}
 const g=g0.toNonIndexed(),q=g.attributes.position,cols=[],c=new THREE.Color();
 for(let i=0;i<q.count;i+=3){const t=q.getY(i)/H+.5,w=Math.atan2(q.getZ(i),q.getX(i));
  c.set(t+perlin(w*7,t*9)*.3>.66?0xc2a27c:t<.22?0x5d7350:0x858a93).offsetHSL(0,0,perlin(w*3,t*30)*.1).lerp(new THREE.Color(0x9fbcdc),.2);
  for(let n=0;n<3;n++)cols.push(c.r,c.g,c.b)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));g.computeVertexNormals();
 const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,fog:false}));m.position.set(Math.cos(a)*540,H/2-15,Math.sin(a)*540);scene.add(m)}

/* ===== 4. SPLAT MAPPING: four textures blended by weights ===== */
function tex(base,speck){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
 g.fillStyle=base;g.fillRect(0,0,128,128);g.fillStyle=speck;for(let i=0;i<900;i++)g.fillRect(rnd()*128,rnd()*128,1+rnd()*3,1+rnd()*3);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return{value:t}}
const layers={t0:tex('#6f9a2c','#c4bd3f'),t1:tex('#77736a','#575249'),t2:tex('#c2ac77','#a18c5c'),t3:tex('#eef2f4','#cdd8e2')};
const clipY={value:-1e4},waterMeshes=[];
const rt=new THREE.WebGLRenderTarget(384,192),mirror={tRef:{value:rt.texture},texM:{value:new THREE.Matrix4()},spot:{value:new THREE.Vector3(1e5,0,1e5)},tRefr:{value:null},screen:{value:new THREE.Vector2(1,1)}};
const refrRT=new THREE.WebGLRenderTarget(512,256);mirror.tRefr.value=refrRT.texture;
const ground=new THREE.ShaderMaterial({fog:true,uniforms:Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog),layers,{clipY,nm:{value:pbr(128,128,128,0,330,.8).normalMap}}),
 vertexShader:'attribute float tone,ao;varying float vT,vA;attribute vec4 splat;varying vec4 vS;varying vec2 vU;varying vec3 vN,vW;\n#include <fog_pars_vertex>\nvoid main(){vS=splat;vT=tone;vA=ao;vU=position.xz*.11;vN=normal;vW=position;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
 fragmentShader:'uniform sampler2D t0,t1,t2,t3,nm;varying vec4 vS;varying vec2 vU;varying vec3 vN,vW;uniform float clipY;varying float vT,vA;\n#include <fog_pars_fragment>\nvoid main(){if(vW.y<clipY)discard;vec3 c=texture2D(t0,vU).rgb*vS.x+texture2D(t1,vU).rgb*vS.y+texture2D(t2,vU).rgb*vS.z+texture2D(t3,vU).rgb*vS.w;c*=mix(vec3(.72,.82,.7),vec3(1.3,1.15,.8),vT)*vA;vec2 b=texture2D(nm,vU*1.7).xy*2.-1.;vec3 N=normalize(normalize(vN)+vec3(b.x,0.,b.y)*(.45+.6*vS.y)),L=normalize(vec3(.35,.4,.85)),V=normalize(cameraPosition-vW),H=normalize(L+V);float rg=dot(vS,vec4(.92,.65,.85,.35)),a2=rg*rg*rg*rg,nh=max(dot(N,H),0.),q=nh*nh*(a2-1.)+1.,l=max(dot(N,L),0.),F=.04+.96*pow(max(1.-dot(V,H),0.),5.),sp=min(a2/(q*q)*F*.25,.25);gl_FragColor=vec4(c*(vec3(.55,.6,.7)+vec3(.75,.66,.5)*l)+vec3(1.,.9,.75)*sp*l,1.);\n#include <fog_fragment>\n}'});
const chunks=new Map();
const snowF=(x,z)=>clamp((z-90+perlin(x/70,z/70)*60)/40,0,1),dryF=(x,z)=>clamp((-x-90+perlin(z/70,x/70+3)*60)/40,0,1)*(1-snowF(x,z));
const snowy=([x,z])=>snowF(x,z)>.5,desert=([x,z])=>dryF(x,z)>.5;
function groundChunk(cx,cz){
 const g=new THREE.PlaneGeometry(100,100,25,25);g.rotateX(-Math.PI/2);g.translate(cx,0,cz);
 const p=g.attributes.position,w=[],tone=[];
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=height(x,z);p.setY(i,h);
  const slope=Math.hypot(height(x+2,z)-h,height(x,z+2)-h)/2,sand=clamp((22-lakeD(x,z))/3,0,1),snow=0,
  rock=clamp(Math.max((slope-.45)*3,(h-24)/12),0,1)*(1-snow)*(1-sand);
  tone.push(clamp(.5+perlin(x/47,z/47)*.7+perlin(x/13,z/13)*.35,0,1));const df=dryF(x,z),gr=Math.max(0,1-sand-rock);w.push(gr*(1-df),rock,sand+gr*df,0)}
 const shade=[...trees.filter(t=>Math.abs(t[0]-cx)<54&&Math.abs(t[1]-cz)<54).map(t=>[t[0],t[1],2.6*t[2]]),...cabins.map(k=>[k.x,k.z,5])],ao=[];
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);let o=1;for(const[u,v,r]of shade){const d=Math.abs(u-x)<r*1.8&&Math.abs(v-z)<r*1.8?Math.hypot(u-x,v-z):99;if(d<r*1.8)o=Math.min(o,.62+.38*d/(r*1.8))}ao.push(o)}
 g.setAttribute('ao',new THREE.Float32BufferAttribute(ao,1));g.setAttribute('tone',new THREE.Float32BufferAttribute(tone,1));g.setAttribute('splat',new THREE.Float32BufferAttribute(w,4));g.computeVertexNormals();
 const group=new THREE.Group();group.add(new THREE.Mesh(g,ground));scene.add(group);return{x:cx,z:cz,group,grass:null,geo:g};
}

/* ===== 5. WATER SHADER ===== */
const time={value:0};
const waterMat=new THREE.ShaderMaterial({fog:true,
 uniforms:Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog),{time},mirror),
 vertexShader:'uniform float time;varying vec3 w;\n#include <fog_pars_vertex>\nvoid main(){vec3 p=position;p.y+=sin(p.x*.2+time*1.6)*.2+cos(p.z*.27+time*1.2)*.2;w=(modelMatrix*vec4(p,1.)).xyz;vec4 mvPosition=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
 fragmentShader:'uniform float time;uniform sampler2D tRef;uniform mat4 texM;uniform vec3 spot;uniform sampler2D tRefr;uniform vec2 screen;varying vec3 w;\n#include <fog_pars_fragment>\nvoid main(){vec3 n=normalize(vec3(sin(w.x*.7+time*2.)*.07+sin(w.z*.31+time)*.05,1.,cos(w.z*.8+time*1.7)*.08)),d=normalize(w-cameraPosition),r=reflect(d,n);r.y=abs(r.y);float f=.2+.8*pow(clamp(1.-dot(-d,n),0.,1.),3.);vec3 rc=sky(r),under=vec3(.04,.22,.3);if(distance(w.xz,spot.xz)<20.){vec4 q=texM*vec4(w.x,spot.y,w.z,1.);rc=texture2D(tRef,q.xy/q.w+n.xz*.06).rgb;under=mix(under,texture2D(tRefr,gl_FragCoord.xy/screen+n.xz*.05).rgb*vec3(.6,.92,.95),.85);f=max(f,.3);}gl_FragColor=vec4(mix(under,rc,f),1.);\n#include <fog_fragment>\n}'});
for(const k of lakes){const w=new THREE.Mesh(new THREE.CircleGeometry(18,40).rotateX(-Math.PI/2),waterMat);w.position.set(k.x,k.y,k.z);scene.add(w);waterMeshes.push(w)}

function ribbon(off,w,lift,color,dash,material){
 const v=[],uv=[];
 const edge=(i,s)=>{i%=N;const p=road[i],q=road[(i+1)%N],l=Math.hypot(q.x-p.x,q.z-p.z),o=off+s*w/2;
  return[p.x-(q.z-p.z)/l*o,p.y+lift,p.z+(q.x-p.x)/l*o]};
 for(let i=0;i<N;i++){if(dash&&i%6>2)continue;
  const a=edge(i,-1),b=edge(i,1),c=edge(i+1,-1),d=edge(i+1,1);v.push(...a,...b,...c,...b,...d,...c);const t=i*.5,e=t+.5;uv.push(0,t,3,t,0,e,3,t,3,e,0,e)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 scene.add(new THREE.Mesh(g,material||lit({color,roughness:.5,side:THREE.DoubleSide})));
}
ribbon(0,9,.2,0,false,lit(Object.assign(pbr(78,76,78,32,80,.8),{side:THREE.DoubleSide})));ribbon(0,.3,.25,0xf2c94c,true);ribbon(4.1,.25,.25,0xeeeeee);ribbon(-4.1,.25,.25,0xeeeeee);

/* ===== 6. POISSON DISK SCATTER ===== */
function poisson(r,size){const c=r/Math.SQRT2,W=Math.ceil(size/c),grid=[],all=[],open=[];
 const add=p=>{all.push(p);open.push(p);grid[(p[1]/c|0)*W+(p[0]/c|0)]=p};add([size/2,size/2]);
 while(open.length){const i=rnd()*open.length|0,o=open[i];let found=false;
  for(let k=0;k<15&&!found;k++){const g=rnd()*6.283,d=r*(1+rnd()),x=o[0]+Math.cos(g)*d,y=o[1]+Math.sin(g)*d;
   if(x<0||y<0||x>=size||y>=size)continue;
   const gx=x/c|0,gy=y/c|0;let free=true;
   for(let a=Math.max(gx-2,0);a<=Math.min(gx+2,W-1);a++)for(let b=Math.max(gy-2,0);b<=gy+2;b++){const q=grid[b*W+a];if(q&&Math.hypot(q[0]-x,q[1]-y)<r)free=false}
   if(free){add([x,y]);found=true}}
  if(!found)open.splice(i,1)}
 return all.map(p=>[p[0]-size/2,p[1]-size/2])}

/* ===== 7. WIND SHADER ===== */
function windy(color,amount,base){return new THREE.ShaderMaterial({fog:true,side:THREE.DoubleSide,
 uniforms:Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog),{time,color:{value:new THREE.Color(color)},amount:{value:amount},base:{value:base}}),
 vertexShader:'uniform float time,amount,base;varying float l;\n#include <fog_pars_vertex>\nvoid main(){vec3 p=position;float ph=instanceMatrix[3].x*.11+instanceMatrix[3].z*.07,b=max(p.y+base,0.)*amount;p.x+=(sin(time*1.8+ph)+.4*sin(time*4.3+ph*3.))*b;p.z+=cos(time*1.5+ph)*b*.6;vec3 n=normalize(mat3(instanceMatrix)*normal);l=max(dot(n,normalize(vec3(.35,.4,.92))),0.);vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
 fragmentShader:'uniform vec3 color;varying float l;\n#include <fog_pars_fragment>\nvoid main(){gl_FragColor=vec4(color*(.7+.6*l),1.);\n#include <fog_fragment>\n}'})}
function inst(geo,m,list,lift,parent){if(!list.length)return;const mesh=new THREE.InstancedMesh(geo,m,list.length),o=new THREE.Object3D();
 list.forEach(([x,z,s],n)=>{o.position.set(x,height(x,z)+lift*s,z);o.scale.setScalar(s);o.rotation.y=x;o.updateMatrix();mesh.setMatrixAt(n,o.matrix)});
 mesh.frustumCulled=false;parent.add(mesh);return mesh}
const trailCurve=new THREE.CatmullRomCurve3([road[40],V(70,0,50),V(-10,0,-20),V(-80,0,30),road[440]]),trail=trailCurve.getSpacedPoints(220);
const TG=new Float32Array(401*401).fill(99);
for(const p of trail)for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const u=Math.round((p.x+400)/2)+i,v=Math.round((p.z+400)/2)+j;if(u<0||v<0||u>400||v>400)continue;const k=v*401+u;TG[k]=Math.min(TG[k],Math.hypot(u*2-400-p.x,v*2-400-p.z))}
const trailD=(x,z)=>look(TG,x,z);
{const v=[];const edge=(i,s)=>{const p=trail[i],a=trail[Math.max(i-1,0)],b=trail[Math.min(i+1,220)],l=Math.hypot(b.x-a.x,b.z-a.z)||1,x=p.x-(b.z-a.z)/l*s,z=p.z+(b.x-a.x)/l*s;return[x,height(x,z)+.18,z]};
 for(let i=0;i<220;i++){if(lakeD(trail[i].x,trail[i].z)<18)continue;const a=edge(i,-1.4),b=edge(i,1.4),c=edge(i+1,-1.4),d=edge(i+1,1.4);v.push(...a,...b,...c,...b,...d,...c)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();
 scene.add(new THREE.Mesh(g,lit({color:0x9a7648,roughness:1,side:THREE.DoubleSide})))}
const fits=(x,z,d)=>{const h=height(x,z);return vilD(x,z)>40&&trailD(x,z)>3&&roadD(x,z)>d&&lakeD(x,z)>22&&h<35};
const trees=poisson(6.5,700).filter(([x,z])=>fits(x,z,10)&&perlin(x/80+9,z/80)>-.1).map(([x,z])=>[x,z,.7+rnd()*.7]);
function tiers(list){const pos=[],nor=[];for(const[r,h,y]of list){const g=new THREE.ConeGeometry(r,h,7,1,true).translate(0,y,0).toNonIndexed();
  pos.push(...g.attributes.position.array);nor.push(...g.attributes.normal.array)}
 const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));m.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));return m}
const pine=tiers([[1.8,2.6,-1.6],[1.45,2.4,-.3],[1.1,2.2,1],[.7,2,2.3]]),tall=tiers([[1,3,-1.4],[.95,3,0],[.7,2.8,1.5],[.4,2,2.8]]),trunk=new THREE.CylinderGeometry(.3,.4,2,5),blade=new THREE.ConeGeometry(.22,.9,3).translate(0,.45,0),
 green=windy(0x2c5e3a,.05,3),gold=windy(0xd8961f,.05,3),bark=windy(0x6b4a2b,0,0),grassM=windy(0x9bb83c,.3,0);
const autumn=([x,z])=>perlin(x/45,z/45+4)>.08;
/* ===== PROCEDURAL MODELING: rocks, log cabins and markers built from code ===== */
const part3=(geo,m,x,y,z,parent)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);parent.add(o);return o};
const rocks=[0,1,2,3].map(k=>{const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),m=1+perlin(x*1.7+k*9,z*1.7+y)*.7+perlin(x*4.3+k,y*4.3+z*3)*.25;p.setXYZ(i,x*m*1.2,y*m*.7,z*m)}
 g.computeVertexNormals();return g});
const stone=lit(Object.assign(pbr(139,136,128,80,300,.85),{flatShading:true}));
const wood=lit(pbr(122,79,44,70,220,.8)),dark=mat(0x3d2616),roofs=[0x8c2f24,0x3f5c48,0x4a4e57].map(c=>mat(c)),glow=emit(0xffc560,2.6);
const logX=new THREE.CylinderGeometry(.19,.19,1,7).rotateZ(Math.PI/2),logZ=new THREE.CylinderGeometry(.19,.19,1,7).rotateX(Math.PI/2),cube=new THREE.BoxGeometry(1,1,1);
const tri=new THREE.Shape();tri.moveTo(-.5,0);tri.lineTo(.5,0);tri.lineTo(0,1);
const gable=new THREE.ExtrudeGeometry(tri,{depth:1,bevelEnabled:false}).rotateY(Math.PI/2);
function cabin(w,d,logs,roof){const g=new THREE.Group(),H=logs*.36,R=d*.42;
 const put=(geo,m,x,y,z,sx,sy,sz)=>{const o=part3(geo,m,x,y,z,g);o.scale.set(sx,sy,sz);return o};
 for(let i=0;i<logs;i++)for(const s of[-1,1]){put(logX,wood,0,i*.36+.2,s*d/2,w+.5,1,1);put(logZ,wood,s*w/2,i*.36+.38,0,1,1,d+.5)}
 put(gable,wood,-w/2,H+.2,0,w,R,d);
 const len=Math.hypot(d/2,R)+.45,a=Math.atan2(R,d/2);
 for(const s of[-1,1])put(cube,roof,0,H+.3+R/2,s*d/4,w+.9,.16,len).rotation.x=s*a;
 put(cube,dark,-w*.18,.8,d/2+.15,.9,1.6,.2);put(cube,glow,w*.22,1.3,d/2+.15,.8,.7,.2);put(cube,stone,w*.28,H+R*.8,-d*.15,.5,1.6,.5);
 return g}
/* ===== GEOMETRY INSTANCING: same shape + same material = one draw call ===== */
function instancify(groups,parent){const buckets={};
 for(const g of groups){g.updateMatrixWorld(true);for(const m of g.children){const k=m.geometry.uuid+m.material.uuid;(buckets[k]=buckets[k]||[]).push(m)}}
 for(const list of Object.values(buckets)){const im=new THREE.InstancedMesh(list[0].geometry,list[0].material,list.length);
  list.forEach((m,i)=>im.setMatrixAt(i,m.matrixWorld));im.frustumCulled=false;parent.add(im)}}
const cabins=[];
for(let i=0;i<600&&cabins.length<24;i++){const x=rnd()*600-300,z=rnd()*600-300,d=roadD(x,z),h=height(x,z);
 if(d<12||d>40||lakeD(x,z)<28||Math.abs(height(x+3,z+3)-h)>1||cabins.some(c=>Math.hypot(c.x-x,c.z-z)<30))continue;
 const model=cabin(4+rnd()*2,3+rnd(),5+(rnd()*3|0),roofs[rnd()*3|0]);model.position.set(x,h-.15,z);model.rotation.y=rnd()*6.28;cabins.push({x,z,model})}
for(let i=cabins.length-1;i>=0;i--)if(vilD(cabins[i].x,cabins[i].z)<48||laneNear(cabins[i].x,cabins[i].z).d<10)cabins.splice(i,1);
for(const{VX,VZ,lane}of VILLS){const end=lane[140],prev=lane[130],el=Math.hypot(end.x-prev.x,end.z-prev.z)||1,fx0=(end.x-prev.x)/el,fz0=(end.z-prev.z)/el;
const at=(along,side)=>[VX+fx0*along-fz0*side,VZ+fz0*along+fx0*side];
for(const[along,side]of[[-14,13],[-2,14],[11,13],[-14,-13],[-2,-14],[11,-13],[23,0],[23,15],[23,-15]]){const[x,z]=at(along,side),model=cabin(5+rnd()*1.5,4+rnd(),6+(rnd()*2|0),roofs[rnd()*3|0]);
 model.position.set(x,height(x,z)-.05,z);model.rotation.y=Math.atan2(VX+fx0*along-x,VZ+fz0*along-z);cabins.push({x,z,model})}
{const[x,z]=at(9,0),w=new THREE.Group();part3(new THREE.CylinderGeometry(1.2,1.3,1,12),stone,0,.5,0,w);
 for(const u of[-1,1])part3(cube,wood,u,1.6,0,w).scale.set(.15,2.2,.15);part3(new THREE.ConeGeometry(1.7,.9,4),roofs[0],0,3,0,w);w.position.set(x,height(x,z),z);scene.add(w);cabins.push({x,z,model:new THREE.Group()})}
for(const[along,side]of[[-18,5],[-18,-5],[4,6],[4,-6],[16,7],[16,-7]]){const[x,z]=at(along,side),g=new THREE.Group();
 part3(cube,dark,0,1.6,0,g).scale.set(.14,3.2,.14);part3(new THREE.SphereGeometry(.25,10,8),glow,0,3.3,0,g);g.position.set(x,height(x,z),z);scene.add(g)}
{const v=[],uv=[],edge=(i,o)=>{const p=lane[i],a=lane[Math.max(i-1,0)],b=lane[Math.min(i+1,140)],l=Math.hypot(b.x-a.x,b.z-a.z)||1;return[p.x-(b.z-a.z)/l*o,p.y+.19,p.z+(b.x-a.x)/l*o]};
 for(let i=0;i<140;i++){v.push(...edge(i,-3),...edge(i,3),...edge(i+1,-3),...edge(i,3),...edge(i+1,3),...edge(i+1,-3));const t=i*.4,e=t+.4;uv.push(0,t,2,t,0,e,2,t,2,e,0,e)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 scene.add(new THREE.Mesh(g,lit(Object.assign(pbr(100,92,82,40,80,.8),{side:THREE.DoubleSide}))))}
}
for(let i=trees.length-1;i>=0;i--)if(cabins.some(c=>Math.hypot(c.x-trees[i][0],c.z-trees[i][1])<7))trees.splice(i,1);
const white=mat(0xeeeade),yellow=mat(0xf0b81f),postG=new THREE.BoxGeometry(.4,.7,.25),domeG=new THREE.CylinderGeometry(.2,.2,.25,10,1,false,Math.PI/2,Math.PI).rotateX(Math.PI/2);
const markers=[];
for(let i=20;i<N;i+=16){const p=road[i],q=road[(i+1)%N],l=Math.hypot(q.x-p.x,q.z-p.z),m=new THREE.Group();
 part3(postG,white,0,.35,0,m);part3(domeG,yellow,0,.7,0,m);
 m.position.set(p.x-(q.z-p.z)/l*6,p.y,p.z+(q.x-p.x)/l*6);m.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);markers.push(m)}
instancify(markers,scene);

/* ===== PREFABS ===== */
const tentG=new THREE.ConeGeometry(1.6,1.6,4,1).rotateY(Math.PI/4),flameG=new THREE.ConeGeometry(.3,.8,6),
 canvasM=[0xd96a2b,0x2f6f9e].map(c=>mat(c)),fire=emit(0xff8a20,3);
const PREFABS={
 fence(g){for(const z of[-2,2])part3(cube,wood,0,.55,z,g).scale.set(.2,1.1,.2);for(const y of[.45,.85])part3(cube,wood,0,y,0,g).scale.set(.1,.12,4.4)},
 camp(g){part3(tentG,canvasM[rnd()*2|0],-2,.8,0,g);part3(flameG,fire,1,.4,0,g);for(const z of[-1,1])part3(logX,dark,1,.2,z,g).scale.set(1.6,1,1);part3(logZ,dark,1,.15,0,g).scale.set(.8,.7,.9)}};
const spawned=[];
function spawn(name,x,z,turn,y=height(x,z)){const model=new THREE.Group();PREFABS[name](model);model.position.set(x,y,z);model.rotation.y=turn;spawned.push({x,z,model,name})}
for(let i=0;i<N;i+=3){if(i%200>=60)continue;const p=road[i],q=road[(i+3)%N],l=Math.hypot(q.x-p.x,q.z-p.z),x=(p.x+q.x)/2-(q.z-p.z)/l*8,z=(p.z+q.z)/2+(q.x-p.x)/l*8;
 if(lakeD(x,z)>20&&trailD(x,z)>4)spawn('fence',x,z,Math.atan2(q.x-p.x,q.z-p.z))}
for(let i=0,n=0;i<600&&n<12;i++){const x=rnd()*560-280,z=rnd()*560-280,d=roadD(x,z);
 if(d<12||d>45||lakeD(x,z)<26||trailD(x,z)<6||Math.abs(height(x+3,z+3)-height(x,z))>.8||cabins.some(c=>Math.hypot(c.x-x,c.z-z)<12))continue;
 spawn('camp',x,z,rnd()*6.28);n++;for(let t=trees.length-1;t>=0;t--)if(Math.hypot(trees[t][0]-x,trees[t][1]-z)<6)trees.splice(t,1)}

const capG=new THREE.SphereGeometry(.28,8,4,0,6.283,0,1.57).translate(0,.25,0),stemG=new THREE.CylinderGeometry(.07,.09,.28,5),capM=mat(0xc23a2a),stemM=mat(0xeee6d0),fallen=new THREE.CylinderGeometry(.3,.34,3,8).rotateZ(Math.PI/2);
const bushM=windy(0x4d7a2a,.06,.5),petals=[windy(0xf2e14c,.3,.3),windy(0xe8699a,.3,.3)],bud=new THREE.OctahedronGeometry(.16).translate(0,.45,0);
const frost=windy(0xbfd6d8,.05,3),fernM=windy(0x3d7a35,.2,0),reedM=windy(0x8a9a45,.35,0),cactusM=windy(0x3f7d4a,0,0);
const fern=tiers([[.7,.45,.2],[.5,.45,.42]]),cactus=tiers([[.35,3,1.4],[.22,1.4,2]]);
const stalk=new THREE.CylinderGeometry(.04,.06,1.3,4).translate(0,.65,0),bloomG=new THREE.CylinderGeometry(.34,.34,.07,9).rotateX(1.25).translate(0,1.35,0),seedG=new THREE.CylinderGeometry(.16,.16,.1,9).rotateX(1.25).translate(0,1.36,.02),seedM=windy(0x5a3413,.3,.3);
const farTree=new THREE.ConeGeometry(1.6,6,4,1,true);
function buildChunk(cx,cz){
 const c=groundChunk(cx,cz),mine=([x,z])=>Math.abs(x-c.x)<=50&&Math.abs(z-c.z)<=50,list=trees.filter(mine);
 c.hi=new THREE.Group();c.lo=new THREE.Group();c.group.add(c.hi,c.lo);
 const cold=list.filter(snowy),dry=list.filter(desert),live=list.filter(t=>!desert(t)),warm=live.filter(t=>!snowy(t)),g1=warm.filter(t=>!autumn(t)),g2=warm.filter(autumn);
 const few=cold.filter((t,i)=>i%5===0);inst(pine,green,few,4,c.hi);inst(farTree,green,few,4,c.lo);inst(cactus,cactusM,dry.filter((t,i)=>i%3===0),0,c.group);
 inst(pine,green,g1,4,c.hi);inst(tall,gold,g2,4,c.hi);inst(trunk,bark,warm.concat(few),.8,c.hi);inst(farTree,green,g1,4,c.lo);inst(farTree,gold,g2,4,c.lo);
 seed=(Math.abs(cx*31+cz*17)%9973)+1;const tufts=[];for(let i=0;i<300&&tufts.length<110;i++){const x=c.x+rnd()*100-50,z=c.z+rnd()*100-50;if(fits(x,z,6)&&!snowy([x,z])&&!desert([x,z]))tufts.push([x,z,.6+rnd()*.8])}
 c.grass=inst(blade,grassM,tufts,0,c.group);instancify([...cabins,...spawned].filter(k=>mine([k.x,k.z])).map(k=>k.model),c.group);
 c.detail=new THREE.Group();c.group.add(c.detail);c.solid=[];
 rocks.forEach(geo=>{const list=[];for(let i=0;i<7;i++){const x=cx+rnd()*100-50,z=cz+rnd()*100-50;if(fits(x,z,8))list.push([x,z,.3+rnd()*rnd()*1.8])}for(const[x,z,s]of list)if(s>.4)c.solid.push([x,z,s*1.1+.2]);inst(geo,stone,list,.2,c.detail)});
 const spots=(count,min,size)=>{const l=[];for(let i=0;i<count;i++){const x=cx+rnd()*100-50,z=cz+rnd()*100-50;if(fits(x,z,min))l.push([x,z,size+rnd()*size])}return l};
 inst(rocks[1],bushM,spots(18,7,.5),.3,c.detail);petals.forEach(m=>inst(bud,m,spots(30,6,.8).filter(p=>!snowy(p)&&!desert(p)),0,c.detail));
 inst(fern,fernM,spots(70,6,.6).filter(p=>!snowy(p)&&!desert(p)),0,c.detail);
 const reeds=[];for(const k of lakes)if(Math.abs(k.x-cx)<=50&&Math.abs(k.z-cz)<=50)for(let i=0;i<50;i++){const g=rnd()*6.28,d=16.5+rnd()*5,x=k.x+Math.cos(g)*d,z=k.z+Math.sin(g)*d;if(roadD(x,z)>6)reeds.push([x,z,1+rnd()])}
 inst(blade,reedM,reeds,0,c.detail);
 const sunflowers=spots(150,6,.7).filter(snowy);inst(stalk,fernM,sunflowers,0,c.detail);inst(bloomG,petals[0],sunflowers,0,c.detail);inst(seedG,seedM,sunflowers,0,c.detail);
 inst(rocks[2],stone,spots(40,5.5,.1),.3,c.detail);
 const shrooms=spots(25,7,.6);inst(capG,capM,shrooms,0,c.detail);inst(stemG,stemM,shrooms,.14,c.detail);
 const logsDown=spots(4,9,.8);inst(fallen,wood,logsDown,.25,c.detail);
 for(const[x,z,s]of logsDown){const t=x,ux=Math.cos(t),uz=-Math.sin(t);for(const k of[-1,0,1])c.solid.push([x+ux*k*s,z+uz*k*s,.5*s+.2])}
 chunks.set(cx+','+cz,c);
}
/* ===== 9. CHUNK STREAMING: build chunks near the rider, free the far ones ===== */
const LOAD=260,DROP=310;
function stream(px,pz,max){
 for(const[key,c]of chunks)if(Math.hypot(c.x-px,c.z-pz)>DROP){scene.remove(c.group);c.geo.dispose();
  [...c.group.children,...c.detail.children,...c.hi.children,...c.lo.children].forEach(m=>{if(m.isInstancedMesh&&m.dispose)m.dispose()});chunks.delete(key)}
 const need=[];
 for(let cx=-350;cx<400;cx+=100)for(let cz=-350;cz<400;cz+=100){const d=Math.hypot(cx-px,cz-pz);if(d<LOAD&&!chunks.has(cx+','+cz))need.push([d,cx,cz])}
 need.sort((a,b)=>a[0]-b[0]).slice(0,max).forEach(n=>buildChunk(n[1],n[2]));
}
function cull(fx,fz){for(const c of chunks.values()){const dx=c.x-cam.position.x,dz=c.z-cam.position.z,d=Math.hypot(dx,dz);
 c.group.visible=d<110||(dx*fx+dz*fz)/d>-.2;if(c.grass)c.grass.visible=d<95;c.detail.visible=d<110;c.hi.visible=d<115;c.lo.visible=d>=115}}

/* ===== BIKE + 3. INVERSE KINEMATICS RIDER ===== */
const bike=new THREE.Group();bike.rotation.order='YXZ';scene.add(bike);
const add=(geo,c,x,y,z,parent=bike)=>{const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);parent.add(m);return m};
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),ball=r=>new THREE.SphereGeometry(r,10,8);
function bone(r,c,parent=bike,top=r){return add(new THREE.CylinderGeometry(top,r,1,10),c,0,0,0,parent)}
function place(m,a,b){const d=b.clone().sub(a),l=d.length();m.position.copy(a).addScaledVector(d,.5);m.scale.y=l;m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}
const wheels=[-.8,.85].map(z=>{const w=new THREE.Group();w.position.set(0,.42,z);bike.add(w);
 const t=add(new THREE.TorusGeometry(.32,.11,8,18),0x1c1c1c,0,0,0,w);t.rotation.y=Math.PI/2;
 add(box(.06,.58,.06),0xbbbbbb,0,0,0,w);add(box(.06,.06,.58),0xbbbbbb,0,0,0,w);return w});
add(box(.32,.3,.55),0x444444,0,.55,0);add(ball(1),0xb51520,0,.95,.2).scale.set(.22,.18,.38);add(box(.3,.14,.75),0x1c1c1c,0,.86,-.4);add(box(.28,.1,.4),0xd8432f,0,.82,-.85);
for(const s of[-.14,.14]){place(bone(.045,0xbbbbbb),V(s,.42,.85),V(s,1.15,.55));place(bone(.045,0x444444),V(s,.42,-.8),V(s,.6,-.1))}
const bar=new THREE.Group();bar.position.set(0,1.17,.54);bike.add(bar);
add(box(.8,.06,.06),0x222222,0,0,0,bar);add(ball(.13),0xfff3b0,0,-.08,.14,bar).material=emit(0xfff3b0,3.5); // 3. Emissive material

// 1. Spot light (Headlight) & 6. Light attenuation (distance=55, decay=1.8)
const headlightSpot=new THREE.SpotLight(0xfff5ea,4.5,55,Math.PI/5,.45,1.8);
headlightSpot.position.set(0,-.05,.15);
const headlightTarget=new THREE.Object3D();headlightTarget.position.set(0,-.4,25);
bar.add(headlightSpot);bar.add(headlightTarget);headlightSpot.target=headlightTarget;

// 2. Omni light (Tail light) & 6. Light attenuation (distance=12, decay=2.0)
const tailOmni=new THREE.PointLight(0xff2200,2,12,2);tailOmni.position.set(0,.88,-1.15);bike.add(tailOmni);

// 2. Omni light (Campfire glow) & 6. Light attenuation (distance=22, decay=2.0)
const campOmni=new THREE.PointLight(0xff8a20,3.5,22,2);scene.add(campOmni);

const steelMat=lit({color:0xd5dade,metalness:1,roughness:.18});
const shine=m=>(m.material=steelMat,m);
const rod=(r,a,b,c)=>{const m=bone(r,c||0xffffff);place(m,V(...a),V(...b));return c?m:shine(m)};
for(const w of wheels){for(let i=0;i<8;i++)shine(add(box(.015,.56,.015),0,0,0,0,w)).rotation.x=i*.393;
 shine(add(new THREE.TorusGeometry(.27,.022,6,22),0,0,0,0,w)).rotation.y=Math.PI/2;rod(.07,[-.09,w.position.y,w.position.z],[.09,w.position.y,w.position.z])}
for(const z of[-.8,.85]){const m=add(new THREE.TorusGeometry(.48,.06,6,14,2.2),0xb51520,0,.42,z);m.rotation.set(0,Math.PI/2,0);m.rotateZ(.5)}
rod(.14,[0,.52,.08],[0,.82,.18]);for(let i=0;i<5;i++)shine(add(box(.38,.025,.34),0,0,.56+i*.06,.11+i*.013));
for(const x of[-.22,.22]){rod(.065,[x,.45,.05],[x,.45,-1.15]);rod(.03,[x*.7,.85,.4],[x,.45,.05]);add(box(.17,.34,.42),0x8a4f1f,x*1.45,.72,-.7);add(box(.185,.06,.43),0x4e2a10,x*1.45,.86,-.7)}
rod(.13,[-.34,1.05,-.82],[.34,1.05,-.82],0x4f6630);rod(.1,[-.3,1.26,-.8],[.3,1.26,-.8],0xe0a820);
add(box(.3,.15,.02),0xf5cc20,0,.7,-1.22);const tail=add(box(.14,.08,.05),0xff3322,0,.88,-1.1);tail.material=emit(0xff3322,2.5);
const scarf=bone(.04,0xc8242c,bike,.075);

const UP=V(0,1,0);
function skinLimb(parent,r,a,b,maps,endColor,sx,sy,sz){
 const g=new THREE.CylinderGeometry(r*.5,r,a+b,10,18).translate(0,(a+b)/2,0),p=g.attributes.position,idx=[],wt=[];
 for(let i=0;i<p.count;i++){const w=clamp((p.getY(i)-a+.12)/.24,0,1);idx.push(0,1,0,0);wt.push(1-w,w,0,0)}
 g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(idx,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(wt,4));
 const mesh=new THREE.SkinnedMesh(g,lit(Object.assign({skinning:true},maps))),top=new THREE.Bone(),low=new THREE.Bone();
 low.position.y=a;top.add(low);mesh.add(top);mesh.updateMatrixWorld(true);mesh.bind(new THREE.Skeleton([top,low]));mesh.frustumCulled=false;parent.add(mesh);
 const end=add(ball(1),endColor,0,0,0,parent);end.scale.set(sx,sy,sz);return{top,low,end}}
const JACKET=0x274e73,PANTS=0x2f3238,SKIN=0xc68a62;
const cloth=pbr(39,78,115,34,320,.85),denim=pbr(50,54,62,40,360,.9),hair=pbr(154,106,60,50,240,.95);
const arms=[1,-1].map(()=>skinLimb(bike,.095,.45,.45,cloth,0x1b1b1b,.06,.055,.085)),legs=[1,-1].map(()=>skinLimb(bike,.125,.56,.56,denim,0x3a2618,.085,.08,.17));
const torso=bone(.15,JACKET,bike,.22);torso.scale.x=1.2;torso.scale.z=.75;torso.material=lit(cloth);
const shoulders=add(ball(1),JACKET,0,0,0);shoulders.scale.set(.29,.12,.15);
const hips=add(ball(1),PANTS,0,1.03,-.3);hips.scale.set(.2,.12,.17);
const belt=add(box(.34,.05,.24),0x15100c,0,1.12,-.28),neck=add(new THREE.CylinderGeometry(.065,.075,.14,10),SKIN,0,0,0),pack=add(box(.3,.38,.17),0x55652f,0,0,0);
const head=new THREE.Group();bike.add(head);
add(new THREE.SphereGeometry(.185,16,12),0xe9e6dc,0,0,0,head);
add(new THREE.SphereGeometry(.19,14,6,Math.PI/2-1,2,1.2,.6),0x14202b,0,0,0,head);
add(box(.2,.07,.09),0xc4302b,0,-.11,.13,head);add(box(.05,.02,.24),0xc4302b,0,.183,0,head);
// two-bone IK: law of cosines finds the knee or elbow; "pole" says which way it bends
function solveIK(L,root,target,a,b,pole){
 const dir=target.clone().sub(root),d=clamp(dir.length(),Math.abs(a-b)+.001,a+b-.001);dir.normalize();
 const cos=clamp((a*a+d*d-b*b)/(2*a*d),-1,1);
 const side=pole.clone().addScaledVector(dir,-pole.dot(dir)).normalize();
 const joint=root.clone().addScaledVector(dir,a*cos).addScaledVector(side,a*Math.sqrt(1-cos*cos));
 const end=root.clone().addScaledVector(dir,d);
 L.top.position.copy(root);L.top.quaternion.setFromUnitVectors(UP,joint.clone().sub(root).normalize());
 L.low.quaternion.setFromUnitVectors(UP,end.clone().sub(joint).normalize().applyQuaternion(L.top.quaternion.clone().invert()));L.end.position.copy(end);
}
let footDown=0;
function pose(tuck){
 const hip=V(0,1.02,-.3),chest=V(0,1.62-tuck*.2,-.1+tuck*.25);
 place(torso,hip,chest);shoulders.position.set(0,chest.y-.04,chest.z);neck.position.set(0,chest.y+.08,chest.z+.02);head.position.set(0,chest.y+.27,chest.z+.06);pack.position.set(0,chest.y-.22,chest.z-.24);pack.rotation.x=.3+tuck*.4;
 place(scarf,V(0,chest.y+.08,chest.z-.08),V(Math.sin(performance.now()/110)*.14,chest.y+.04-(1-tuck)*.25,chest.z-.35-tuck*.5));
 bike.updateMatrixWorld(true);
 [1,-1].forEach((s,i)=>{
  const grip=bike.worldToLocal(bar.localToWorld(V(s*.37,0,0)));
  solveIK(arms[i],V(s*.23,chest.y-.04,chest.z),grip,.45,.45,V(s,-.5,-.3));
  const foot=V(s*.27,.45,.08);
  if(s>0&&footDown>0){const w=bike.localToWorld(V(.55,0,-.05));foot.lerp(V(.55,height(w.x,w.z)-bike.position.y+.1,-.05),footDown)}
  solveIK(legs[i],V(s*.15,hip.y,hip.z),foot,.56,.56,V(s*.35,.3,1));
 });
}

const sc=document.createElement('canvas');sc.width=sc.height=64;const sg=sc.getContext('2d'),gr=sg.createRadialGradient(32,32,4,32,32,32);
gr.addColorStop(0,'rgba(0,0,0,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');sg.fillStyle=gr;sg.fillRect(0,0,64,64);
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1.4,3).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc),transparent:true,depthWrite:false,fog:false}));
shadow.position.y=.06;bike.add(shadow);

const mcam=new THREE.PerspectiveCamera(),aim=new THREE.Vector3();
let tick=0;function planarReflection(){if(++tick%3)return;let k=null,best=70;for(const l of lakes){const d=Math.hypot(l.x-x,l.z-z);if(d<best){best=d;k=l}}
 if(!k){mirror.spot.value.set(1e5,0,1e5);return}
 mirror.spot.value.set(k.x,k.y,k.z);
 mcam.position.set(cam.position.x,2*k.y-cam.position.y,cam.position.z);mcam.lookAt(aim.x,2*k.y-aim.y,aim.z);
 mcam.projectionMatrix.copy(cam.projectionMatrix);mcam.updateMatrixWorld();
 mirror.texM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
 for(const w of waterMeshes)w.visible=false;clipY.value=k.y-.1;dome.position.copy(mcam.position);
 ren.setRenderTarget(rt);ren.render(scene,mcam);ren.setRenderTarget(null);
 clipY.value=-1e4;dome.position.copy(cam.position);ren.setRenderTarget(refrRT);ren.render(scene,cam);ren.setRenderTarget(null);
 for(const w of waterMeshes)w.visible=true;}

/* ===== EMISSIVE BLOOM + COLOR GRADING ===== */
const target=(w,h)=>new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType});
const sceneRT=target(4,4),bloomA=target(4,4),bloomB=target(4,4),bufSize=new THREE.Vector2();
const flat=new THREE.Scene(),ortho=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));flat.add(quad);
const pass=(uniforms,body)=>new THREE.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D map;float ok(float x){return x>0.?min(x,6.):0.;}vec3 safe(vec3 c){return vec3(ok(c.r),ok(c.g),ok(c.b));}'+body});
const bright=pass({map:{value:null}},'void main(){gl_FragColor=vec4(safe(texture2D(map,u).rgb-1.05),1.);}');
const blur=pass({map:{value:null},step2:{value:new THREE.Vector2()}},`uniform vec2 step2;void main(){vec3 c=texture2D(map,u).rgb*.227;
 c+=(texture2D(map,u+step2*1.385).rgb+texture2D(map,u-step2*1.385).rgb)*.316;c+=(texture2D(map,u+step2*3.23).rgb+texture2D(map,u-step2*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}`);
const grade=pass({map:{value:null},glowMap:{value:null},tint:{value:new THREE.Vector3()},day:{value:new THREE.Vector3(1,1,1)},sat:{value:1},con:{value:1}},`uniform sampler2D glowMap;uniform vec3 tint,day;uniform float sat,con;
 void main(){vec3 raw=safe(texture2D(map,u).rgb),c=min(raw,1.)*(max(raw.r,raw.g)>1.05?vec3(1.):day)+texture2D(glowMap,u).rgb*.9;float l=dot(c,vec3(.299,.587,.114));
 c=mix(vec3(l),c,sat);c=(c-.5)*con+.5;c*=mix(vec3(1.),tint,smoothstep(.2,.9,l));c+=(vec3(1.)-tint)*.08*(1.-l);
 c*=1.-.35*pow(length(u-.5)*1.25,2.5);gl_FragColor=vec4(clamp(c,0.,1.),1.);}`);
// looks: cinematic, golden hour, cool morning, natural
const LOOKS=[[1.07,1,.92,1.15,1.1],[1.15,.98,.78,1.15,1.06],[.9,.98,1.12,.95,1.06],[1,1,1,1,1]];let lookNo=0;
function setLook(){const[r,g,b,sa,co]=LOOKS[lookNo];grade.uniforms.tint.value.set(r,g,b);grade.uniforms.sat.value=sa;grade.uniforms.con.value=co}
setLook();
function draw(material,input,output){material.uniforms.map.value=input.texture;quad.material=material;ren.setRenderTarget(output);ren.render(flat,ortho)}
let bw=0,bh=0,calls=0;
function renderPost(){ren.getDrawingBufferSize(bufSize);mirror.screen.value.set(bufSize.x,bufSize.y);
 ren.setRenderTarget(null);ren.render(scene,cam);calls=ren.info.render.calls}

function hitRock(nx,nz){const dir=speed<0?-1:1,ox=x+Math.sin(a)*.9*dir,oz=z+Math.cos(a)*.9*dir,dx=nx-x,dz=nz-z,len=dx*dx+dz*dz||1;
 for(const c of chunks.values())for(const[rx,rz,r]of c.solid){const t=clamp(((rx-ox)*dx+(rz-oz)*dz)/len,0,1),d=Math.hypot(ox+dx*t-rx,oz+dz*t-rz);
  if(d<r&&Math.hypot(ox+dx-rx,oz+dz-rz)<Math.hypot(ox-rx,oz-rz))return true} // moving away is allowed
 return false}

/* ===== DECALS: road cracks, patches and skid marks ===== */
function decal(draw){const c=document.createElement('canvas');c.width=c.height=64;draw(c.getContext('2d'));
 return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4})}
const flatQuad=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),dummy=new THREE.Object3D();
function decals(material,count){const m=new THREE.InstancedMesh(flatQuad,material,count);m.frustumCulled=false;scene.add(m);return m}
function stick(mesh,i,px,py,pz,turn,w,l){dummy.position.set(px,py,pz);dummy.rotation.set(0,turn,0);dummy.scale.set(w,1,l);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.instanceMatrix.needsUpdate=true}
const crack=decals(decal(g=>{g.strokeStyle='rgba(10,10,10,.8)';g.lineWidth=2;for(let k=0;k<3;k++){g.beginPath();let px=10+rnd()*44,py=4;g.moveTo(px,py);while(py<60){px+=rnd()*16-8;py+=8;g.lineTo(px,py)}g.stroke()}}),60);
const patch=decals(decal(g=>{g.fillStyle='rgba(15,15,18,.55)';g.beginPath();for(let k=0;k<12;k++){const an=k/12*6.283,r=18+rnd()*13;g.lineTo(32+Math.cos(an)*r,32+Math.sin(an)*r)}g.fill()}),40);
[[crack,60,1.6,2.6],[patch,40,2,2.8]].forEach(([mesh,n,w,l])=>{for(let i=0;i<n;i++){const k=rnd()*(N-1)|0,p=road[k],q=road[(k+1)%N],len=Math.hypot(q.x-p.x,q.z-p.z),o=(rnd()-.5)*6;
 stick(mesh,i,p.x-(q.z-p.z)/len*o,p.y+.23,p.z+(q.x-p.x)/len*o,Math.atan2(q.x-p.x,q.z-p.z),w,l)}});
const skid=decals(decal(g=>{g.fillStyle='rgba(8,8,8,.7)';g.fillRect(14,0,36,64)}),300);let skidNo=0;skid.count=0;

/* ===== NAVMESH: walkable cells + A* path finding ===== */
const NC=6,NW=100,walk=new Uint8Array(NW*NW),mid=i=>[(i%NW)*NC-297,(i/NW|0)*NC-297];
for(let i=0;i<NW*NW;i++){const[px,pz]=mid(i),h=height(px,pz);
 walk[i]=lakeD(px,pz)>20&&h<30&&Math.abs(height(px+3,pz)-h)<1.8&&Math.abs(height(px,pz+3)-h)<1.8&&![...cabins,...spawned].some(k=>Math.hypot(k.x-px,k.z-pz)<4)?1:0}
const cellOf=(px,pz)=>clamp(Math.round((pz+297)/NC),0,NW-1)*NW+clamp(Math.round((px+297)/NC),0,NW-1);
function path(from,to){if(!walk[to])return[];const open=[from],came={[from]:from},cost={[from]:0},est=i=>Math.hypot(i%NW-to%NW,(i/NW|0)-(to/NW|0));
 for(let n=0;n<500&&open.length;n++){let b=0;for(let k=1;k<open.length;k++)if(cost[open[k]]+est(open[k])<cost[open[b]]+est(open[b]))b=k;
  let cur=open.splice(b,1)[0];if(cur===to){const out=[];while(cur!==from){out.unshift(mid(cur));cur=came[cur]}return out}
  for(const d of[-1,1,-NW,NW]){const nx=cur+d;if(!walk[nx]||(Math.abs(d)===1&&(nx/NW|0)!==(cur/NW|0)))continue;
   if(cost[nx]===undefined||cost[cur]+1<cost[nx]){cost[nx]=cost[cur]+1;came[nx]=cur;open.push(nx)}}}
 return[]}
const navLines=[];for(let i=0;i<NW*NW;i++){if(!walk[i])continue;const[px,pz]=mid(i),q=[[-2.6,-2.6],[2.6,-2.6],[2.6,2.6],[-2.6,2.6]].map(([u,v])=>[px+u,height(px+u,pz+v)+.3,pz+v]);
 for(let k=0;k<4;k++)navLines.push(...q[k],...q[(k+1)%4])}
const navGeo=new THREE.BufferGeometry();navGeo.setAttribute('position',new THREE.Float32BufferAttribute(navLines,3));
const navView=new THREE.LineSegments(navGeo,new THREE.LineBasicMaterial({color:0x39e6ff}));navView.visible=false;scene.add(navView);

const hide=mat(0x9a6a3c),deer=[];
for(let i=0;i<300&&deer.length<14;i++){const px=rnd()*440-220,pz=rnd()*440-220;if(!walk[cellOf(px,pz)]||roadD(px,pz)<12)continue;
 const g=new THREE.Group(),p=(m,u,v,w,sx,sy,sz)=>part3(cube,m,u,v,w,g).scale.set(sx,sy,sz);
 p(hide,0,1,0,.5,.55,1.2);p(hide,0,1.45,.6,.22,.6,.25);p(hide,0,1.75,.8,.3,.28,.5);
 for(const u of[-.18,.18])p(dark,u,2.05,.68,.06,.4,.06);
 const feet=[[-.18,.45,0],[.18,.45,3.14],[-.18,-.45,3.14],[.18,-.45,0]].map(([u,w,ph])=>({u,w,ph,leg:skinLimb(g,.09,.45,.45,hair,0x2a1c10,.07,.05,.09)}));
 g.position.set(px,height(px,pz),pz);scene.add(g);deer.push({g,feet,gait:0,moving:0,route:[],wait:rnd()*3,scared:0})}

/* ===== BOIDS: separation, alignment, cohesion ===== */
const wing=new THREE.BufferGeometry();wing.setAttribute('position',new THREE.Float32BufferAttribute([0,0,.5,-1,.15,-.3,0,0,-.1, 0,0,.5,0,0,-.1,1,.15,-.3],3));
const birds=Array.from({length:30},()=>({p:V(x0()+rnd()*40,30+rnd()*10,x1()+rnd()*40),v:V(rnd()*8-4,0,rnd()*8-4)}));
function x0(){return road[0].x-20}function x1(){return road[0].z-20}
const flock=new THREE.InstancedMesh(wing,new THREE.MeshBasicMaterial({color:0x1d232b,side:THREE.DoubleSide}),30);flock.frustumCulled=false;scene.add(flock);
const bird=new THREE.Object3D();
function updateLife(dt,now){
 birds.forEach((b,i)=>{let sx=0,sy=0,sz=0,ax=0,az=0,cx=0,cy=0,cz=0,n=0;
  for(const o of birds){if(o===b)continue;const dx=o.p.x-b.p.x,dy=o.p.y-b.p.y,dz=o.p.z-b.p.z,d=dx*dx+dy*dy+dz*dz;
   if(d>144)continue;n++;ax+=o.v.x;az+=o.v.z;cx+=dx;cy+=dy;cz+=dz;if(d<9){sx-=dx;sy-=dy;sz-=dz}}
  if(n){b.v.x+=((ax/n-b.v.x)*.8+cx/n*.3+sx*1.5)*dt;b.v.y+=(cy/n*.3+sy*1.5)*dt;b.v.z+=((az/n-b.v.z)*.8+cz/n*.3+sz*1.5)*dt}
  b.v.x+=(x+Math.cos(now/7000)*50-b.p.x)*.06*dt;b.v.z+=(z+Math.sin(now/7000)*50-b.p.z)*.06*dt;b.v.y+=(height(b.p.x,b.p.z)+22-b.p.y)*.3*dt-b.v.y*.5*dt;
  const sp=Math.hypot(b.v.x,b.v.z)||1,k=clamp(sp,6,13)/sp;b.v.x*=k;b.v.z*=k;b.p.addScaledVector(b.v,dt);
  bird.position.copy(b.p);bird.rotation.set(0,Math.atan2(b.v.x,b.v.z),0);bird.scale.set(1,1+Math.sin(now/90+i)*2.5,1);bird.updateMatrix();flock.setMatrixAt(i,bird.matrix)});
 flock.instanceMatrix.needsUpdate=true;
 for(const d of deer){const p=d.g.position,far=Math.hypot(p.x-x,p.z-z);d.g.visible=far<200;if(far>220)continue;
  if(far<80){const r=d.g.rotation.y||0;for(const F of d.feet){const ph=d.gait+F.ph,fw=F.w+Math.cos(ph)*.25*d.moving,
    gy=height(p.x+Math.cos(r)*F.u+Math.sin(r)*fw,p.z-Math.sin(r)*F.u+Math.cos(r)*fw)-p.y;
    solveIK(F.leg,V(F.u,.85,F.w),V(F.u,gy+.05-Math.min(0,Math.sin(ph))*.18*d.moving,fw),.45,.45,V(0,0,F.w>0?1:-1))}}
  d.moving=d.route.length?1:0;
  d.scared-=dt;d.wait-=dt;
  if(far<14&&d.scared<0){d.scared=2;d.route=path(cellOf(p.x,p.z),cellOf(p.x+(p.x-x)*2,p.z+(p.z-z)*2))}
  else if(!d.route.length&&d.wait<0){d.wait=3+rnd()*4;d.route=path(cellOf(p.x,p.z),cellOf(p.x+rnd()*48-24,p.z+rnd()*48-24))}
  if(!d.route.length)continue;
  const[tx,tz]=d.route[0],dx=tx-p.x,dz=tz-p.z,l=Math.hypot(dx,dz),step=(d.scared>0?9:2)*dt;
  if(l<=step){d.route.shift();continue}
  d.gait+=step*4;p.x+=dx/l*step;p.z+=dz/l*step;p.y=height(p.x,p.z);d.g.rotation.y=Math.atan2(dx,dz)}
}

/* ===== AUDIO: foley, spatial sound and ambience, all synthesized ===== */
let AC=null,SND=null,muted=false;const earDir=new THREE.Vector3();
function startAudio(){if(AC){AC.resume();return}
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();
 const master=AC.createGain();master.gain.value=muted?0:.7;master.connect(AC.destination);
 const buf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),data=buf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 const gain=(v,out)=>{const g=AC.createGain();g.gain.value=v;g.connect(out);return g};
 const filter=(type,f,out,q=1)=>{const n=AC.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;n.connect(out);return n};
 const noise=out=>{const n=AC.createBufferSource();n.buffer=buf;n.loop=true;n.connect(out);n.start(0,Math.random()*2);return n};
 const osc=(type,f,out)=>{const o=AC.createOscillator();o.type=type;o.frequency.value=f;o.connect(out);o.start();return o};
 const loop=(type,f,q)=>{const g=gain(0,master);return{g,f:filter(type,f,g,q),n:null}};
 const wind=loop('bandpass',350,.5),tire=loop('lowpass',500,1),skidS=loop('bandpass',1700,6);[wind,tire,skidS].forEach(l=>noise(l.f));
 const eg=gain(0,master),ef=filter('lowpass',700,eg,1),bass=AC.createBiquadFilter();bass.type='lowshelf';bass.frequency.value=160;bass.gain.value=9;bass.connect(ef);
 const sr=AC.sampleRate,cyc=sr*.14|0,eb=AC.createBuffer(1,cyc*8,sr),ed=eb.getChannelData(0);
 for(let n=0;n<8;n++)for(const[at,amp]of[[0,1],[.4375,.72]]){const start=n*cyc+(at*cyc|0),vol=amp*(.85+Math.random()*.3);
  for(let i=0;i<sr*.07;i++){const t=i/sr,k=(start+i)%(cyc*8);ed[k]+=vol*(Math.sin(6.283*(78*t-240*t*t))*Math.exp(-t*42)+.35*Math.sin(6.283*155*t)*Math.exp(-t*60)+(Math.random()*2-1)*.55*Math.exp(-t*110))*.7}}
 const engine=AC.createBufferSource();engine.buffer=eb;engine.loop=true;engine.connect(bass);engine.start();
 const spot=()=>{const p=AC.createPanner();p.panningModel='equalpower';p.distanceModel='inverse';p.refDistance=6;p.rolloffFactor=1.6;p.connect(master);return p};
 const water=spot(),fireP=spot(),birdP=spot(),deerP=spot();
 const lap=gain(.5,water);noise(filter('lowpass',700,lap));const lfo=gain(.3,lap.gain);osc('sine',.4,lfo);
 // short sound: a tone that slides, or a burst of filtered noise
 const tone=(out,f0,f1,len,vol,type='sine')=>{const t=AC.currentTime,g=gain(0,out),o=osc(type,f0,g);o.frequency.exponentialRampToValueAtTime(f1,t+len);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.stop(t+len);o.onended=()=>g.disconnect()};
 const burst=(out,f,len,vol)=>{const t=AC.currentTime,g=gain(0,out),n=noise(filter('bandpass',f,g,1));g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);n.stop(t+len);n.onended=()=>g.disconnect()};
 SND={master,wind,tire,skidS,eg,ef,engine,water,fireP,birdP,deerP,tone,burst}}
function place3(n,px,py,pz){if(n.positionX){n.positionX.value=px;n.positionY.value=py;n.positionZ.value=pz}else n.setPosition(px,py,pz)}
const nearest=list=>list.reduce((m,o)=>Math.hypot(o.x-x,o.z-z)<Math.hypot(m.x-x,m.z-z)?o:m,list[0]);
const camps=spawned.filter(k=>k.name==='camp');
function updateAudio(){if(!SND)return;const S=SND,v=Math.abs(speed),t=AC.currentTime,set=(p,val)=>p.setTargetAtTime(val,t,.08);
 const gear=Math.min(4,v/11|0),rate=v<1?1+(key.G?.5:0):1.15+(v-gear*11)/11*1.1+gear*.22+(key.G?.2:0);
 set(S.engine.playbackRate,rate);set(S.ef.frequency,550+rate*260+(key.G?600:0));set(S.eg.gain,key.G?.75:.5);
 set(S.wind.g.gain,.04+v*v*.00025);set(S.tire.g.gain,Math.min(v*.008,.22));set(S.tire.f.frequency,roadD(x,z)<5?500:1400);
 set(S.skidS.g.gain,key.B&&v>6?.22:0);
 place3L(AC.listener,cam.getWorldDirection(earDir));
 const lake=nearest(lakes),camp=nearest(camps.length?camps:[{x:1e5,z:1e5}]),dr=nearest(deer.map(d=>d.g.position).concat({x:1e5,y:0,z:1e5})),b=birds[0].p;
 place3(S.water,lake.x,lake.y,lake.z);place3(S.fireP,camp.x,height(camp.x,camp.z),camp.z);place3(S.birdP,b.x,b.y,b.z);place3(S.deerP,dr.x,dr.y+1,dr.z);
 if(Math.random()<.2)S.burst(S.fireP,900+Math.random()*2500,.04,1.5);
 if(Math.random()<.035){const f=2200+Math.random()*1800;S.tone(S.birdP,f,f*1.4,.12,.8)}
 if(Math.random()<.012){const f=2800+Math.random()*1500;S.tone(S.master,f,f*.75,.15,.04)} // distant songbirds
 if(Math.random()<.006)S.tone(S.deerP,420,260,.6,.9,'triangle');}
function place3L(L,f){const p=cam.position;if(L.positionX){L.positionX.value=p.x;L.positionY.value=p.y;L.positionZ.value=p.z;L.forwardX.value=f.x;L.forwardY.value=f.y;L.forwardZ.value=f.z;L.upY.value=1}
 else{L.setPosition(p.x,p.y,p.z);L.setOrientation(f.x,f.y,f.z,0,1,0)}}
function thud(v){if(SND&&Math.abs(v)>2){SND.tone(SND.master,120,40,.25,Math.min(Math.abs(v)/25,.8));SND.burst(SND.master,400,.2,.6)}}
for(const ev of['pointerdown','keydown'])addEventListener(ev,startAudio,true);
addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
document.getElementById('sound').onclick=()=>{muted=!muted;if(SND)SND.master.gain.value=muted?0:.7;document.getElementById('sound').style.opacity=muted?.4:1};

/* ===== LANDMARKS ===== */
for(const k of lakes)for(let i=0;i<14;i++){const g=rnd()*6.28,d=rnd()*12,o=part3(rocks[i%4],stone,k.x+Math.cos(g)*d,k.y-2.7,k.z+Math.sin(g)*d,scene);o.scale.setScalar(.4+rnd()*.9)} // lake-bed stones
const marks=[],places=[],blades=new THREE.Group(),round=(r1,r2,h,m,y,g,n=10)=>part3(new THREE.CylinderGeometry(r1,r2,h,n),m,0,y,0,g);
const box3=(sx,sy,sz,m,px,py,pz,g)=>{const o=part3(cube,m,px,py,pz,g);o.scale.set(sx,sy,sz);return o};
function landmark(name,i,off,solids,build){const p=road[i],q=road[(i+1)%N],l=Math.hypot(q.x-p.x,q.z-p.z),ux=-(q.z-p.z)/l,uz=(q.x-p.x)/l,
 px=p.x+ux*off,pz=p.z+uz*off,g=new THREE.Group();g.position.set(px,off?height(px,pz):p.y,pz);g.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);build(g);scene.add(g);
 places.push({name,x:px,z:pz});for(const[side,r]of solids)marks.push([px+ux*side,pz+uz*side,r]);
 if(off)for(let t=trees.length-1;t>=0;t--)if(Math.hypot(trees[t][0]-px,trees[t][1]-pz)<9)trees.splice(t,1)}
landmark('Stone Gate',140,0,[[-6.5,1.2],[6.5,1.2]],g=>{for(const u of[-6.5,6.5])box3(1.8,7,1.8,stone,u,3.5,0,g);box3(16,1.4,2.2,stone,0,7.6,0,g);box3(1,.6,.3,glow,0,7.6,-1.2,g)});
landmark('Old Windmill',340,18,[[0,3]],g=>{round(1.6,2.8,10,mat(0xe8e0cc),5,g);round(0,2,2,roofs[0],11,g);blades.position.set(0,9,-2.3);for(let k=0;k<4;k++){const arm=new THREE.Group();box3(.9,5,.1,wood,0,3,0,arm);arm.rotation.z=k*1.571;blades.add(arm)}g.add(blades)});
landmark('Ranger Tower',540,-18,[[0,3]],g=>{for(const u of[-1.6,1.6])for(const w of[-1.6,1.6])box3(.3,10,.3,wood,u,5,w,g);box3(4.6,.3,4.6,wood,0,10,0,g);box3(2.4,1.6,2.4,dark,0,11,0,g);box3(2.5,.5,2.5,glow,0,11.2,0,g);round(0,3.2,1.8,roofs[1],13,g,4)});
landmark('Great Banyan',740,19,[[0,2.2]],g=>{round(1.1,2,7,dark,3.5,g);const leaf=mat(0x3f6b2c);for(let k=0;k<9;k++){const o=part3(rocks[k%4],leaf,Math.cos(k*.7)*(k?4:0),8+(k%3),Math.sin(k*.7)*(k?4:0),g);o.scale.setScalar(3.2)}for(let k=0;k<7;k++)box3(.15,6,.15,dark,Math.cos(k)*3.5,3,Math.sin(k)*3.5,g)});
for(const v of VILLS)places.push({name:v.name,x:v.VX,z:v.VZ});
let shown='';
for(const k of spawned){if(k.name==='camp')marks.push([k.x,k.z,2.6]);else{const t=k.model.rotation.y||0;for(const o of[-1.5,0,1.5])marks.push([k.x+Math.sin(t)*o,k.z+Math.cos(t)*o,.9])}}
function updateMarks(dt){blades.rotation.z+=dt*.7;const near1=places.find(p=>Math.hypot(p.x-x,p.z-z)<40),name=near1?near1.name:'';if(name!==shown)document.getElementById('lm').textContent=shown=name}

const balloons=[0xe8443a,0xf6a11e,0x2f9fd8,0x8e4fc4,0x3fb56b].map((c,i)=>{const g=new THREE.Group(),ball3=(col,sx,sy)=>part3(ball(1),mat(col),0,0,0,g).scale.set(sx,sy,sx);
 ball3(c,5,6);ball3(0xfff1cf,5.06,2);part3(cube,wood,0,-8.2,0,g).scale.set(1.6,1.2,1.6);part3(ball(.6),emit(0xff9a30,3),0,-6.6,0,g);scene.add(g);return{g,an:i*1.26,r:90+i*35,h:45+i*7}});
balloons.forEach(k=>k.g.position.set(Math.cos(k.an)*k.r,k.h,Math.sin(k.an)*k.r));

const shafts=new THREE.Group(),shaftM=new THREE.MeshBasicMaterial({color:0xffdca0,transparent:true,opacity:.035,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.5+i%3*.5,1.2+i%3*.8,40,8,1,true),shaftM);m.position.set(Math.cos(i*2.4)*(18+i*4),16,Math.sin(i*2.4)*(18+i*4));m.quaternion.setFromUnitVectors(V(0,1,0),V(.35,.4,.85).normalize());shafts.add(m)}
scene.add(shafts);
const blurEl=document.getElementById('blur');
function updateLook(){shafts.position.set(x,bike.position.y,z);
 const b=clamp((Math.abs(speed)-14)/18,0,1);blurEl.style.display=b>.02?'block':'none';blurEl.style.opacity=b;
 const gCol=dryF(x,z)>.5?0x9a7a48:snowF(x,z)>.5?0x8a7a28:0x4f6a2c;
 hemi.groundColor.setHex(gCol); // 5. Sky light ground bounce
 giLight.color.setHex(gCol); // 4. Global Illumination ambient bounce color
 const nearestCamp=nearest(camps.length?camps:[{x:1e5,z:1e5}]);
 campOmni.position.set(nearestCamp.x,height(nearestCamp.x,nearestCamp.z)+1.2,nearestCamp.z);
 campOmni.intensity=2.8+Math.sin(performance.now()/80)*.8; // 2. Omni light flickering
 campOmni.distance=20+Math.cos(performance.now()/120)*3; // 6. Light attenuation dynamic range
}

const PHASES=[[0,1,1,0,'Morning'],[.25,1.06,1.1,0,'Noon'],[.5,.85,1.35,.45,'Sunset'],[.65,.42,.8,.1,'Night'],[.9,.42,.8,.1,'Night'],[1,1,1,0,'Morning']];
let clock=.05,phaseName='Morning',shownFilter='';
function updateDay(dt){clock=(clock+dt/200)%1;let i=0;while(clock>PHASES[i+1][0])i++;const A=PHASES[i],B=PHASES[i+1],k=(clock-A[0])/(B[0]-A[0]);
 const f='brightness('+lerp(A[1],B[1],k).toFixed(2)+') saturate('+lerp(A[2],B[2],k).toFixed(2)+') sepia('+lerp(A[3],B[3],k).toFixed(2)+')';
 if(f!==shownFilter)ren.domElement.style.filter=shownFilter=f;phaseName=A[4];
 const nightVal=clamp((clock-.56)/.08,0,1)*clamp((1-clock)/.08,0,1);
 dome.material.uniforms.night.value=nightVal;
 // 5. Sky light dynamic intensity & color transition
 hemi.intensity=.35+.55*(1-nightVal);
 hemi.color.setHSL(.58,.35,.45+.35*(1-nightVal));
 // 4. Global Illumination indirect bounce intensity
 giLight.intensity=.15+.35*(1-nightVal);
 // 1. Spot light intensity scaling for night driving
 headlightSpot.intensity=3.5+nightVal*4.5;
}
document.getElementById('time').onclick=()=>{clock=clock<.2?.27:clock<.45?.5:clock<.62?.72:.03};

/* ===== CONTROLS + GAME LOOP ===== */
let wide=false;function goWide(){if(wide)return;wide=true;try{document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
const key={L:0,R:0,G:0,B:0,V:0};
window.key=key;window.startAudio=startAudio;
for(const id in key){const b=document.getElementById(id),set=v=>{key[id]=v;b.classList.toggle('on',!!v)};
 b.onpointerup=null;b.onpointerdown=e=>{e.preventDefault();goWide();b.setPointerCapture(e.pointerId);set(1)};
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>set(0);b.oncontextmenu=e=>e.preventDefault()}
addEventListener('blur',()=>{for(const id in key){key[id]=0;const b=document.getElementById(id);if(b&&b.classList)b.classList.remove('on')}});
const arrows={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'G',ArrowDown:'V',' ':'B'};
for(const[ev,v]of[['keydown',1],['keyup',0]])addEventListener(ev,e=>{if(arrows[e.key]){key[arrows[e.key]]=v;e.preventDefault()}});
let x,z,a,speed=0,steer=0;
function reset(){let best=0,d=1e9;road.forEach((p,i)=>{const e=Math.hypot(p.x-(x??road[0].x),p.z-(z??road[0].z));if(e<d){d=e;best=i}});
 const p=road[best],q=road[(best+4)%N];x=p.x;z=p.z;a=Math.atan2(q.x-p.x,q.z-p.z);speed=0;cam.position.set(x-Math.sin(a)*6,p.y+3,z-Math.cos(a)*6)}
reset();stream(x,z,6);document.getElementById('reset').onclick=()=>{reset();stream(x,z,9)};
const map=document.getElementById('map').getContext('2d');
const VIEWS=[[4,2.2,1.9,1.2],[5.5,0,2.7,3]];let view=0;document.getElementById('view').onclick=()=>view^=1;
let lw=0,lh=0;
let last=performance.now(),since=last,frames=0;
function loop(now){
 const dt=Math.min((now-last)/1000,.05);last=now;
 const onRoad=roadD(x,z)<5,wet=lakeD(x,z)<16,max=wet?6:onRoad?50:28;
 if(key.G&&speed<max)speed+=(speed<0?24:21)*dt;
 if(key.B)speed-=Math.sign(speed)*Math.min(Math.abs(speed),24*dt);
 if(key.V&&!key.G)speed-=(speed>0?24:5)*dt;
 speed-=speed*(key.G||key.V?.1:.5)*dt;
 if(speed>max)speed=lerp(speed,max,dt*2);speed=Math.max(speed,-6);
 steer=lerp(steer,key.L-key.R,Math.min(dt*7,1));
 a+=steer*dt*1.8*clamp(speed/6,-1,1)*(1-speed/115);
 let nx=x+Math.sin(a)*speed*dt,nz=z+Math.cos(a)*speed*dt;
 if(Math.hypot(nx,nz)>340||cabins.some(c=>Math.hypot(c.x-nx,c.z-nz)<3)||hitRock(nx,nz)||marks.some(m=>{const d=Math.hypot(m[0]-nx,m[1]-nz);return d<m[2]&&d<Math.hypot(m[0]-x,m[1]-z)})||trees.some(t=>[.5,1].some(k=>Math.abs(t[0]-lerp(x,nx,k))<.8&&Math.abs(t[1]-lerp(z,nz,k))<.8)))thud(speed),speed=0,a+=key.L||key.R?0:dt;
 else x=nx,z=nz;
 const fx=Math.sin(a),fz=Math.cos(a),hf=height(x+fx,z+fz),hb=height(x-fx,z-fz);
 bike.position.set(x,(hf+hb)/2+(onRoad?.2:0),z);
 footDown=clamp(footDown+(speed<1.5?3:-4)*dt,0,1);
 bike.rotation.set(-Math.atan2(hf-hb,2),a,-steer*Math.min(speed/32,1)*.55+footDown*-.06);
 bar.rotation.y=steer*.4;wheels.forEach(w=>w.rotation.x+=speed*dt/.42);
 if(key.B&&speed>6){const sx=x-Math.sin(a)*.8,sz=z-Math.cos(a)*.8;stick(skid,skidNo%300,sx,height(sx,sz)+(onRoad?.24:.08),sz,a,.22,speed*dt+.3);skidNo++;skid.count=Math.min(skidNo,300)}
 pose(speed/32);
 const c=VIEWS[view],want=V(x-fx*c[0]+fz*c[1],bike.position.y+c[2],z-fz*c[0]-fx*c[1]);want.y=Math.max(want.y,height(want.x,want.z)+1.5);
 cam.position.lerp(want,1-Math.exp(-14*dt));aim.set(x+fx*c[3],bike.position.y+1.2,z+fz*c[3]);cam.lookAt(aim.x,aim.y,aim.z);
 time.value=now/1000%600;dome.material.uniforms.t.value=time.value;dome.position.copy(cam.position);stream(x+fx*speed*2.5,z+fz*speed*2.5,1);cull(fx,fz);
 if(innerWidth!==lw||innerHeight!==lh){lw=innerWidth;lh=innerHeight;size()}
 frames++;if(now-since>2000){if(frames<60&&res>1.1){res-=.25;size()}frames=0;since=now}
 tail.material.color.setRGB(key.B?5:2,.15,.08);
 if(tail.material.emissiveIntensity!==undefined)tail.material.emissiveIntensity=key.B?6.0:2.5; // 3. Emissive material
 tailOmni.intensity=key.B?5.5:2.0; // 2. Omni light braking boost & 6. Light attenuation
 updateLife(dt,now);
 updateAudio();
 updateMarks(dt);
 updateLook();
 updateDay(dt);
 planarReflection();
 renderPost();
 document.getElementById('v').textContent=(speed<-.2?'R ':'')+Math.round(Math.abs(speed)*3.6);
 if(frames%20===0)document.getElementById('info').textContent=(snowF(x,z)>.5?'Sunflower fields':dryF(x,z)>.5?'Desert':'Forest')+', '+phaseName;
 map.clearRect(0,0,112,112);map.strokeStyle='#f6f4e8';map.lineWidth=2;map.beginPath();
 road.forEach((p,i)=>map[i?'lineTo':'moveTo'](56-p.x*.16,56-p.z*.16));map.closePath();map.stroke();
 map.fillStyle='#5cc4e8';for(const k of lakes){map.beginPath();map.arc(56-k.x*.16,56-k.z*.16,3,0,7);map.fill()}
 
 map.strokeStyle='#c49a62';map.beginPath();trail.forEach((p,i)=>map[i?'lineTo':'moveTo'](56-p.x*.16,56-p.z*.16));map.stroke();
 map.strokeStyle='#fff';map.beginPath();for(const v of VILLS)v.lane.forEach((p,i)=>map[i?'lineTo':'moveTo'](56-p.x*.16,56-p.z*.16));map.stroke();
 map.fillStyle='#fff';for(const p of places)map.fillRect(56-p.x*.16-2,56-p.z*.16-2,5,5);
 map.fillStyle='#f2a93b';map.beginPath();map.arc(56-x*.16,56-z*.16,4,0,7);map.fill();
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
