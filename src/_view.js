import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {BIKES,makeBike} from './bikes.js';
window.go=async(id,mode='side',cfg={})=>{
 await document.fonts.load('900 40px Archivo');await document.fonts.load('italic 900 40px Archivo');await document.fonts.load('40px "Great Vibes"');
 document.body.innerHTML='';const W=innerWidth,H=innerHeight,r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.toneMapping=THREE.ACESFilmicToneMapping;r.shadowMap.enabled=true;document.body.append(r.domElement);
 const s=new THREE.Scene();s.background=new THREE.Color(0xffffff);const p=new THREE.PMREMGenerator(r);s.environment=p.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.55;
 const l=new THREE.DirectionalLight(0xffffff,1.6);l.position.set(1,3,3);s.add(l);const b=makeBike(id,cfg);s.add(b.root);b.tick(0);
 const w=b.wb+b.r*2;let c;if(mode=='side'){c=new THREE.PerspectiveCamera(12,W/H,.1,50);c.position.set(0,w*.32,w*7);c.lookAt(0,w*.32,0)}else if(mode=='q'){c=new THREE.PerspectiveCamera(30,W/H,.05,50);c.position.set(w*.95,w*.6,w*1.7);c.lookAt(0,w*.27,0)}else{c=new THREE.PerspectiveCamera(30,W/H,.05,50);c.position.set(-w*1.1,w*.75,w*1.5);c.lookAt(0,w*.27,0)}
 r.render(s,c);return {tris:r.info.render.triangles,calls:r.info.render.calls,wb:b.wb};}
window.ids=BIKES.map(b=>[b.id,b.photo]);

// Mağaza ikonu için saydam zeminde bisiklet
window.cut=async(id,W,H,yaw,pitch,tilt,cfg={})=>{for(const f of['900 40px Archivo','italic 900 40px Archivo','40px "Great Vibes"'])await document.fonts.load(f);
 document.body.innerHTML='';document.body.style.background='transparent';const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(W,H);r.setClearColor(0,0);r.toneMapping=THREE.NeutralToneMapping;r.toneMappingExposure=1.25;document.body.append(r.domElement);
 const s=new THREE.Scene(),p=new THREE.PMREMGenerator(r);s.environment=p.fromScene(new RoomEnvironment(),.03).texture;s.environmentIntensity=.8;const l=new THREE.DirectionalLight(0xffffff,2.4);l.position.set(2,3,4);s.add(l);
 const b=makeBike(id,cfg),g=new THREE.Group(),w=b.wb+b.r*2;b.root.position.y=-w*.27;g.add(b.root);g.rotation.z=tilt;s.add(g);b.tick(0);const c=new THREE.PerspectiveCamera(26,W/H,.05,50);const d=w*2.45;c.position.set(Math.sin(yaw)*Math.cos(pitch)*d,Math.sin(pitch)*d,Math.cos(yaw)*Math.cos(pitch)*d);c.lookAt(0,0,0);r.render(s,c);return r.domElement.toDataURL('image/png')};
