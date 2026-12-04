(() => {
'use strict';
const host=document.getElementById('exp-scene'),status=document.getElementById('exp-render-status');
if(!host)return;
let renderer;
try{if(typeof THREE==='undefined')throw Error('3D library unavailable');renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});}catch(e){status.textContent='Still scene · 3D unavailable on this device';host.style.background='url(assets/ocean-fallback.svg) center / cover no-repeat';document.getElementById('exp-motion').disabled=true;document.getElementById('exp-light').disabled=true;return;}
renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.7));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;host.append(renderer.domElement);
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x24434b,.013);
const camera=new THREE.PerspectiveCamera(42,1,.1,220);camera.position.set(17,9,23);camera.lookAt(-5,4,0);
scene.add(new THREE.HemisphereLight(0xb4dbdb,0x153439,2.1));const sun=new THREE.DirectionalLight(0xffdfaa,3);sun.position.set(-8,18,8);scene.add(sun);const rim=new THREE.DirectionalLight(0x84cddd,2.4);rim.position.set(10,8,-12);scene.add(rim);
const waterUniforms={time:{value:0},night:{value:0}};
const water=new THREE.Mesh(new THREE.PlaneGeometry(200,200,100,100),new THREE.ShaderMaterial({uniforms:waterUniforms,vertexShader:`uniform float time; varying vec3 vPos; varying float wave; void main(){vec3 p=position;p.z=sin(p.x*.44+time*.7)*.23+sin(p.y*.6+time*.9)*.19+sin(p.x*.9+p.y*.6+time*1.1)*.08;wave=p.z;vPos=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`uniform float time;uniform float night;varying vec3 vPos;varying float wave;void main(){float bands=pow(max(0.,sin(vPos.x*2.7+vPos.y*.8+time*.8)),16.);float highlight=pow(max(0.,1.-abs(vPos.x-10.+sin(vPos.y*.6)*2.)/14.),4.);vec3 deep=mix(vec3(.018,.12,.16),vec3(.008,.045,.09),night);vec3 col=deep+vec3(.075,.17,.18)*(wave+.5)+vec3(.55,.53,.35)*bands*highlight*.45;float fog=1.-exp(-length(vPos.xy)*.012);col=mix(col,vec3(.15,.26,.29),fog);gl_FragColor=vec4(col,1.);}`}));water.rotation.x=-Math.PI/2;scene.add(water);
const ship=new THREE.Group();scene.add(ship);ship.rotation.y=-.45;ship.position.set(3,.45,0);
const wood=new THREE.MeshStandardMaterial({color:0x372c25,roughness:.85}),trim=new THREE.MeshStandardMaterial({color:0xb39352,metalness:.5,roughness:.5}),deck=new THREE.MeshStandardMaterial({color:0x705737,roughness:1}),dark=new THREE.MeshStandardMaterial({color:0x111f22,roughness:.7});
function mesh(g,m,x,y,z,parent=ship){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o;}
function beam(a,b,r,material=wood,parent=ship){const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),dir=end.clone().sub(start);const o=mesh(new THREE.CylinderGeometry(r,r,dir.length(),8),material,...start.clone().add(end).multiplyScalar(.5).toArray(),parent);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());return o;}
const hullShape=new THREE.Shape();hullShape.moveTo(-1.6,-4.7);hullShape.quadraticCurveTo(-2.2,-2,-1.7,2.8);hullShape.quadraticCurveTo(-1.3,4.7,0,6);hullShape.quadraticCurveTo(1.3,4.7,1.7,2.8);hullShape.quadraticCurveTo(2.2,-2,1.6,-4.7);hullShape.closePath();
const hull=mesh(new THREE.ExtrudeGeometry(hullShape,{depth:1.55,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.28,bevelThickness:.3}),wood,0,.4,0);hull.rotation.x=Math.PI/2;
const top=mesh(new THREE.ShapeGeometry(hullShape),deck,0,.5,0);top.rotation.x=Math.PI/2;
mesh(new THREE.BoxGeometry(3.1,1.1,2.1),wood,0,1,-3.6);mesh(new THREE.BoxGeometry(3.3,.14,2.3),deck,0,1.6,-3.6);
for(let side of [-1,1]){for(let z=-4;z<4;z+=.65){const x=side*(Math.abs(z)>3?1.55:1.85);beam([x,.5,z],[x,1.1,z],.035,trim);if(z<3.4)beam([x,1.1,z],[x,1.1,z+.62],.035,wood);if(z>-3.5&&z<2.8){mesh(new THREE.BoxGeometry(.08,.27,.4),dark,x,.03,z);beam([x,0,z],[x+side*.4,0,z],.07,dark);}}}
for(let x=-1.4;x<=1.4;x+=.28)beam([x,.52,-4.5],[x,.52,3.8],.012,wood);
beam([0,.6,4.5],[0,2.3,7.2],.095);const ropes=new THREE.LineBasicMaterial({color:0x918a6a,transparent:true,opacity:.65});function rope(a,b){ship.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a),new THREE.Vector3(...b)]),ropes));}
const sails=[];
for(const [z,height,width] of [[-2.7,7.2,3.1],[.1,9.3,4.6],[3,6.8,3]]){beam([0,.7,z],[0,height,z],.085);for(let level=0;level<2;level++){const y=height-.55-level*2.3,w=width*(level===0?.8:1),h=1.9;beam([-w/2,y,z],[w/2,y,z],.055);const g=new THREE.PlaneGeometry(w,h,16,12);const arr=g.attributes.position;for(let i=0;i<arr.count;i++){const x=arr.getX(i),v=arr.getY(i);arr.setZ(i,Math.sin((x/w+.5)*Math.PI)*.6+Math.cos(v/h*Math.PI)*.13);}g.computeVertexNormals();const mat=new THREE.MeshStandardMaterial({color:level?0xbcb89a:0xd9d3b6,side:THREE.DoubleSide,roughness:1});const s=mesh(g,mat,0,y-h/2,z);sails.push(s);rope([-w/2,y,z],[0,.8,z+1.6]);rope([w/2,y,z],[0,.8,z+1.6]);}rope([0,height,z],[-1.65,.6,z-1]);rope([0,height,z],[1.65,.6,z-1]);}
rope([0,8.8,.1],[0,2.3,7.2]);rope([0,7,-2.7],[0,6.6,3]);
// Original black pennant, not a reconstruction of a specific historical ship.
const flag=mesh(new THREE.PlaneGeometry(1.3,.65,8,4),dark,.65,9.05,.1);sails.push(flag);
const lantern=new THREE.MeshStandardMaterial({color:0xffb94a,emissive:0xff951c,emissiveIntensity:2});for(let x of [-1.25,1.25]){mesh(new THREE.BoxGeometry(.17,.3,.17),lantern,x,2,-4.45);const l=new THREE.PointLight(0xffb54f,3,5);l.position.set(x,2,-4.45);ship.add(l);}
// Distant rocky silhouettes and a hazy moon create depth without downloaded assets.
const rocks=new THREE.MeshStandardMaterial({color:0x1c373c,roughness:1});for(let i=0;i<8;i++){const o=mesh(new THREE.ConeGeometry(5+i%3,6+i%4*2,5),rocks,23+i*7,1,-28-i%3*8,scene);o.rotation.y=i*1.7;}
const moon=mesh(new THREE.SphereGeometry(3.4,32,24),new THREE.MeshBasicMaterial({color:0xdcd9ae}),-11,23,-60,scene);
const starsGeo=new THREE.BufferGeometry();const starPositions=[];for(let i=0;i<180;i++)starPositions.push(Math.sin(i*12.98)*100,15+(i%13)*4,-40-Math.abs(Math.cos(i*2.37))*65);starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3));const stars=new THREE.Points(starsGeo,new THREE.PointsMaterial({color:0xc9e0db,size:.13,transparent:true,opacity:.45}));scene.add(stars);
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,isNight=false,raf=0,last=0,elapsed=0,pointer=0;const pause=document.getElementById('exp-motion');function updatePause(){pause.textContent=paused?'Resume scene':'Pause scene';pause.setAttribute('aria-pressed',String(paused));}updatePause();
function render(){camera.position.x=17+pointer*2;camera.lookAt(-5,4,0);renderer.render(scene,camera);}
function frame(now){raf=0;if(!visible||document.hidden||paused)return;const dt=Math.min((now-last)/1000,.04);last=now;elapsed+=dt;waterUniforms.time.value=elapsed;ship.rotation.z=Math.sin(elapsed*.6)*.035;ship.rotation.x=Math.cos(elapsed*.48)*.025;ship.position.y=.45+Math.sin(elapsed*.7)*.13;sails.forEach((s,i)=>s.rotation.y=Math.sin(elapsed*.65+i)*.04);render();raf=requestAnimationFrame(frame);}
function resume(){cancelAnimationFrame(raf);raf=0;last=performance.now();if(visible&&!document.hidden&&!paused)raf=requestAnimationFrame(frame);else if(visible)render();}
pause.onclick=()=>{paused=!paused;updatePause();resume();};document.getElementById('exp-light').onclick=()=>{isNight=!isNight;waterUniforms.night.value=isNight?1:0;sun.intensity=isNight?.6:3;renderer.toneMappingExposure=isNight?.75:1.1;stars.material.opacity=isNight?.9:.45;host.parentElement.style.background=isNight?'radial-gradient(ellipse at 75% 30%,#223b50,#08131f 70%)':'';render();};
host.parentElement.addEventListener('pointermove',e=>{pointer=(e.clientX/window.innerWidth-.5)*2;if(paused)render();});document.addEventListener('exp-scene-visible',e=>{visible=e.detail;resume();});document.addEventListener('visibilitychange',resume);matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{paused=e.matches;updatePause();resume();});
new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();render();}).observe(host);
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);status.textContent='3D paused · graphics context lost. Reload to restore.';});
status.textContent='LIVE 3D · ORIGINAL GALLERY SCENE';resume();
})();
