// Görüntü zinciri: HDR sahne → AO + ekran yansıması + hacimsel sis → birleştirme → ışık huzmesi → parlama → hareket bulanıklığı + ACES + renk düzeni
import * as THREE from 'three';
const V = `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const mat = (f, un, o = {}) => new THREE.ShaderMaterial({ uniforms: Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value: v }])), vertexShader: V, fragmentShader: 'varying vec2 u;' + f, depthTest: false, depthWrite: false, toneMapped: false, ...o });
const RT = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), { type: THREE.HalfFloatType, depthBuffer: false, ...o });
const v2 = () => new THREE.Vector2(), M4 = () => new THREE.Matrix4(), BD = 6;
const IGN = `fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))`;
const POS = `uniform sampler2D d;uniform vec4 pr;uniform vec2 nf;
float lin(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
vec3 P(vec2 p){float z=lin(p);return vec3((p*2.-1.+pr.zw)*pr.xy*z,-z);}
`;
const NRM = `vec3 a=P(u+vec2(px.x,0.))-p,b=p-P(u-vec2(px.x,0.)),c=P(u+vec2(0.,px.y))-p,e=p-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));`;
const pos = () => ({ d: null, pr: new THREE.Vector4(), nf: v2() });
export class Post {
  constructor(r) {
    this.r = r; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.q); this.lvl = 2; this.o = { bloom: .3, night: 0, sun: new THREE.Vector3(0, 1, 0), sunC: new THREE.Color(1, 1, 1), rays: .5, sat: 1.08, vig: .28, wet: 0, vol: 0 }; this.pvp = M4(); this.vp = M4(); this.pc = new THREE.Vector3(1e9, 0, 0);
    this.mD = mat(`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(t,u).rgb*4.;c+=(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u+vec2(-px.x,px.y)).rgb);c=min(c/8.,vec3(40.));if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th*.75,th*1.35,l)*min(1.,6./max(l,.001));}gl_FragColor=vec4(c,1.);}`, { t: null, px: v2(), th: 0 });
    this.mU = mat(`uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,u).rgb*4.;c+=2.*(texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb);c+=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c/16.*k,1.);}`, { t: null, px: v2(), k: 1 }, { blending: THREE.AdditiveBlending, transparent: true });
    // ortam gölgesi: geniş yarıçap + yakın temas
    const ao = n => mat(POS + `uniform vec2 px;void main(){vec3 p=P(u);if(-p.z>70.){gl_FragColor=vec4(1.);return;}` + NRM + `
float h=${IGN}*6.2832,o=0.,k=0.,R=.6+min(-p.z,20.)*.035,Q=R*.28;vec2 s=1./(pr.xy*2.*-p.z);
for(int i=0;i<${n};i++){float f=(float(i)+.5)/${n}.,g=h+float(i)*2.4;vec2 w=vec2(cos(g),sin(g))*s*f;float bi=.0024*-p.z+.012;
vec3 v=P(u+w*R)-p;float l=dot(v,v);o+=max(0.,dot(v,n)-bi)/(l+.03)*smoothstep(R*R*2.,0.,l)*R;
v=P(u+w.yx*vec2(1.,-1.)*Q)-p;l=dot(v,v);k+=max(0.,dot(v,n)-bi*.6)/(l+.004)*smoothstep(Q*Q*2.,0.,l)*Q;}
gl_FragColor=vec4(vec3(clamp(1.-o*${(2.7 / n).toFixed(3)},0.,1.)*clamp(1.-k*${(1.5 / n).toFixed(3)},.35,1.)),1.);}`, { ...pos(), px: v2() }); this.mA = [null, ao(6), ao(11)];
    // kenarları koruyan yumuşatma (AO, sis ve yansıma ortak kullanır)
    this.mB = mat(POS + `uniform sampler2D t;uniform vec2 px;uniform float sp;void main(){float z=lin(u),w=0.;vec4 c=vec4(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 q=u+(vec2(float(i),float(j))-1.5)*px*sp;float k=1./(.02+abs(lin(q)-z)/z*8.);c+=texture2D(t,q)*k;w+=k;}gl_FragColor=c/w;}`, { ...pos(), t: null, px: v2(), sp: 1 });
    // ekran uzayı yansıma: ıslaklık maskesi sahnenin alfa kanalından gelir
    const ssr = n => mat(POS + `uniform sampler2D t;uniform vec2 px;uniform mat4 pm;uniform float tm;
vec3 pj(vec3 q){vec4 c=pm*vec4(q,1.);return vec3(c.xy/c.w*.5+.5,c.w);}
void main(){gl_FragColor=vec4(0.);float m=texture2D(t,u).a-1.;if(m<.04)return;vec3 p=P(u);if(-p.z>60.)return;` + NRM + `
float j=${IGN},j2=fract(j*7.31+.37);vec3 v=normalize(p);n=normalize(n+vec3((j2-.5)*.35,(j-.5),0.)*mix(.13,.012,m));vec3 r=reflect(v,n);if(r.z>.25)return;
float s=.12+.02*-p.z,l=s*(.4+j),hit=0.;vec3 q=p+n*.02,uvz;for(int i=0;i<${n};i++){vec3 g=q+r*l;uvz=pj(g);if(uvz.z<.05||uvz.x<0.||uvz.x>1.||uvz.y<0.||uvz.y>1.)break;float f=-g.z-lin(uvz.xy);if(f>0.&&f<s*1.8+.25){float a0=l-s,b0=l;for(int k=0;k<4;k++){float c0=(a0+b0)*.5;vec3 h=q+r*c0;uvz=pj(h);if(-h.z-lin(uvz.xy)>0.)b0=c0;else a0=c0;}hit=1.;break;}s*=${n > 16 ? '1.2' : '1.36'};l+=s;}
if(hit<.5)return;float F=.09+.91*pow(1.-max(dot(-v,n),0.),4.);vec2 eg=smoothstep(0.,.08,uvz.xy)*smoothstep(0.,.08,1.-uvz.xy);
gl_FragColor=vec4(min(texture2D(t,uvz.xy).rgb,vec3(9.)),clamp(m*F*1.25,0.,.92)*eg.x*eg.y*smoothstep(60.,35.,-p.z));}`, { ...pos(), t: null, px: v2(), pm: M4(), tm: 0 }); this.mS = [null, ssr(13), ssr(24)];
    // hacimsel sis: yere yakın yoğun, rüzgârla akan; güneş gölge haritasından süzülür
    const vol = n => mat(`
#include <packing>
` + POS + `uniform mat4 cw,sm;uniform sampler2D sh;uniform vec3 cp,sun,sc,am;uniform float den,y0,tm,hs;
float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(h(i),h(i+e.yxx),f.x),mix(h(i+e.xyx),h(i+e.yyx),f.x),f.y),mix(mix(h(i+e.xxy),h(i+e.yxy),f.x),mix(h(i+e.xyy),h(i+e.yyy),f.x),f.y),f.z);}
void main(){vec3 w=(cw*vec4(P(u),1.)).xyz,r=w-cp;float L=length(r);r/=L;L=min(L,58.);float ds=L/${n}.,t=ds*${IGN},T=1.,mu=dot(r,sun),ph=.18+.95*pow(max(.5+.5*mu,0.),7.);vec3 S=vec3(0.);
for(int i=0;i<${n};i++){vec3 q=cp+r*t;float e=exp(-max(q.y-y0,-1.5)*.42)*(.25+1.35*smoothstep(.28,.75,n3(q*vec3(.24,.42,.24)+vec3(tm*.35,tm*.05,tm*.12))))+.12;float k=1.-exp(-e*den*ds),lit=1.;
if(hs>.5){vec4 c=sm*vec4(q,1.);c.xyz/=c.w;if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.)lit=step(c.z-.0015,unpackRGBAToDepth(texture2D(sh,c.xy)));}
S+=T*k*(am+sc*ph*lit);T*=1.-k;t+=ds;}
gl_FragColor=vec4(S,T);}`, { ...pos(), cw: M4(), sm: M4(), sh: null, cp: new THREE.Vector3(), sun: new THREE.Vector3(), sc: new THREE.Color(), am: new THREE.Color(), den: 0, y0: 0, tm: 0, hs: 0 }); this.mV = [null, vol(7), vol(15)];
    // birleştirme; alfa = bulanıklaşabilir mi (bisikletler net kalır)
    this.mC = mat(POS + `uniform sampler2D t,a,s,v;uniform float ao,ss,vo,ol;uniform vec2 px;uniform mat4 cw;uniform vec4 bd[${BD}];
void main(){vec3 q=texture2D(t,u).rgb;vec3 p=P(u);float z=-p.z;if(ao>0.){float o=mix(1.,texture2D(a,u).r,ao*exp(-z*.018));q*=mix(vec3(o),vec3(1.),min(q*.45,vec3(.4))*(1.-o));}
if(ss>0.){vec4 r=texture2D(s,u);q=mix(q,r.rgb/max(r.a,.001),r.a);}if(vo>0.){vec4 f=texture2D(v,u);q=q*f.a+f.rgb;}
float k=1.;if(z<40.){vec3 w=(cw*vec4(p,1.)).xyz;for(int i=0;i<${BD};i++){vec3 e=w-bd[i].xyz;if(e.y>-.92*bd[i].w)k*=smoothstep(.95,1.2,length(e*vec3(1.,.82,1.))/max(bd[i].w,.001));}}
if(ol>0.&&z<26.&&k<.98){float m=max(max(lin(u+vec2(px.x,0.)),lin(u-vec2(px.x,0.))),max(lin(u+vec2(0.,px.y)),lin(u-vec2(0.,px.y))))-z;q*=1.-ol*(1.-k)*smoothstep(.05+z*.008,.12+z*.016,m);}
gl_FragColor=vec4(q,k);}`, { ...pos(), px: v2(), ol: 0, t: null, a: null, s: null, v: null, ao: 0, ss: 0, vo: 0, cw: M4(), bd: Array.from({ length: BD }, () => new THREE.Vector4(0, -999, 0, .01)) });
    this.mP = mat(`uniform sampler2D t;void main(){vec4 c=texture2D(t,u);gl_FragColor=vec4(c.rgb*c.a,c.a);}`, { t: null });
    this.mR = mat(`uniform sampler2D t,d;uniform vec2 s;uniform float asp;void main(){vec2 v=(s-u)/22.*.85,p=u;float j=${IGN};p+=v*j;vec3 a=vec3(0.);float k=1.;for(int i=0;i<22;i++){if(texture2D(d,p).r>.99999){vec2 q=(p-s)*vec2(asp,1.);a+=min(texture2D(t,p).rgb,vec3(3.))*k*exp(-dot(q,q)*9.);}k*=.955;p+=v;}gl_FragColor=vec4(a/22.,1.);}`, { t: null, d: null, s: v2(), asp: 1 });
    this.mF = mat(POS + `uniform sampler2D t,b,w,g;uniform vec2 px;uniform float bl,ray,mb,mk,dof,foc,vig,sat,time,night;uniform vec3 rc;uniform mat4 cw,pv;
void main(){vec2 c=u-.5;vec3 q;float r2=dot(c,c);vec4 q0=texture2D(t,u);vec2 v=vec2(0.);
if(mk>.001){vec4 h=pv*(cw*vec4(P(u),1.));if(h.w>.05){v=(u-(h.xy/h.w*.5+.5))*mk;v*=min(1.,.045/max(length(v),1e-5))*smoothstep(.0,.05,r2+.012);}}
v+=c*mb*.04*smoothstep(.03,.34,r2);v*=q0.a;
if(dot(v,v)>2.*dot(px,px)){float j=${IGN}-.5,k=1.;q=q0.rgb;for(int i=0;i<9;i++){vec4 e=texture2D(t,u+v*((float(i)+.5+j)/9.-.5));q+=e.rgb*e.a;k+=e.a;}q/=k;}
else{q=q0.rgb;vec3 n=(texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb)*.25;vec3 s=q-n;q=max(q+clamp(s,-.12,.12)*.5,0.);}
if(dof>.01){float k=smoothstep(foc+.9,foc+9.,lin(u))*dof;q=mix(q,texture2D(w,u).rgb,k);}
q+=texture2D(b,u).rgb*bl;if(ray>0.)q+=texture2D(g,u).rgb*rc*ray;
gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
vec3 o=gl_FragColor.rgb;float l=dot(o,vec3(.2126,.7152,.0722));o=mix(vec3(l),o,sat);o=mix(o,o*o*(3.-2.*o),.3);
o+=mix(vec3(-.010,.002,.018),vec3(.018,.006,-.014),smoothstep(.1,.8,l))*(1.-night*.5);
o*=1.-vig*smoothstep(.16,.62,r2);o+=(fract(sin(dot(gl_FragCoord.xy+time*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;gl_FragColor=vec4(o,1.);}`, { ...pos(), t: null, b: null, w: null, g: null, px: v2(), bl: .3, ray: 0, mb: 0, mk: 0, dof: 0, foc: 3, vig: .3, sat: 1.05, time: 0, night: 0, rc: new THREE.Color(1, 1, 1), cw: M4(), pv: M4() }, { toneMapped: true });
  }
  set(o) { Object.assign(this.o, o); }
  size(w, h, q) {
    const W = w * q | 0, H = h * q | 0, k = W + 'x' + H + this.lvl + (q > 1.6); if (k === this.k) return; this.k = k; this.free(); const hi = this.lvl > 1, dt = new THREE.DepthTexture(W, H, THREE.UnsignedIntType); this.S = RT(W, H, { samples: q > 1.6 ? 2 : 4, depthBuffer: true, depthTexture: dt }); this.C = RT(W, H);
    this.M = []; let a = W, b = H; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.M.push(RT(a, b)); } this.W1 = RT(W / 2, H / 2); this.W2 = RT(W / 4, H / 4); const U = { type: THREE.UnsignedByteType }, m = hi ? 2 : 3; this.A1 = RT(W / m, H / m, U); this.A2 = RT(W / m, H / m, U); const n = hi ? 3 : 5; this.V1 = RT(W / n, H / n); this.V2 = RT(W / n, H / n); if (hi) this.G = RT(W / 4, H / 4); this.R1 = this.R2 = this.R3 = null; this.rs = [W / m, H / m];
  }
  free() { for (const k of ['S', 'C', 'W1', 'W2', 'A1', 'A2', 'V1', 'V2', 'R1', 'R2', 'R3', 'G']) { this[k]?.depthTexture?.dispose(); this[k]?.dispose(); this[k] = null; } this.M?.forEach(m => m.dispose()); this.M = []; }
  dispose() { this.free(); this.k = ''; }
  pass(m, to, keep) { const r = this.r; this.q.material = m; r.setRenderTarget(to); const a = r.autoClear; r.autoClear = !keep; r.render(this.sc, this.cam); r.autoClear = a; }
  // o: { time, dt, mb, dof, foc, light, y0, bodies, still }
  render(scene, cam, o) {
    const r = this.r, S = this.S, M = this.M, O = this.o; if (!S) return; const L = Math.min(2, this.lvl), sh = r.shadowMap.autoUpdate; r.setRenderTarget(S); r.render(scene, cam); r.shadowMap.autoUpdate = false;
    const e = cam.projectionMatrix.elements, px = (m, t, k = 1) => m.uniforms.px.value.set(k / t.width, k / t.height), D = this.mD.uniforms, U = this.mU.uniforms, F = this.mF.uniforms, C = this.mC.uniforms; const ps = m => { const u = m.uniforms; u.d.value = S.depthTexture; u.nf.value.set(cam.near, cam.far); u.pr.value.set(1 / e[0], 1 / e[5], e[8], e[9]); return u; }, blur = (a, b, sp) => { const u = ps(this.mB); u.t.value = a.texture; u.sp.value = sp; px(this.mB, a); this.pass(this.mB, b); }, half = S.width / this.A1.width;
    ps(this.mA[L]); px(this.mA[L], S, half); this.pass(this.mA[L], this.A1); blur(this.A1, this.A2, 1);
    const wet = O.wet && !o.eco; if (wet) { if (!this.R1) { const [w, h] = this.rs; this.R1 = RT(w, h); this.R2 = RT(w, h); this.R3 = RT(w, h); } const u = ps(this.mS[L]); u.t.value = S.texture; u.pm.value.copy(cam.projectionMatrix); px(this.mS[L], S, half); this.pass(this.mS[L], this.R1); this.mP.uniforms.t.value = this.R1.texture; this.pass(this.mP, this.R2); blur(this.R2, this.R3, 1); }
    const vo = O.vol > 0 && !o.eco; if (vo) { const u = ps(this.mV[L]), s = o.light?.shadow; u.cw.value.copy(cam.matrixWorld); u.cp.value.setFromMatrixPosition(cam.matrixWorld); u.sun.value.copy(O.sun).normalize(); u.sc.value.copy(O.volS); u.am.value.copy(O.volA); u.den.value = O.vol; u.y0.value = o.y0 || 0; u.tm.value = o.time || 0; u.hs.value = s?.map ? 1 : 0; if (s?.map) { u.sh.value = s.map.texture; u.sm.value.copy(s.matrix); } this.pass(this.mV[L], this.V1); blur(this.V1, this.V2, 1); }
    ps(this.mC); C.t.value = S.texture; C.a.value = this.A2.texture; C.ao.value = O.ao ?? 1; C.ol.value = O.ol || 0; px(this.mC, S, Math.max(1, S.height / 1000)); C.ss.value = wet ? 1 : 0; C.s.value = this.R3?.texture || null; C.vo.value = vo ? 1 : 0; C.v.value = this.V2.texture; C.cw.value.copy(cam.matrixWorld); C.bd.value.forEach((v, i) => { const b = o.bodies?.[i]; b ? v.set(b[0], b[1], b[2], b[3]) : v.set(0, -999, 0, .01); }); this.pass(this.mC, this.C); const T = this.C, N = M.length;
    D.t.value = T.texture; px(this.mD, T); D.th.value = O.th ?? 1; this.pass(this.mD, M[0]); D.th.value = 0; for (let i = 1; i < N; i++) { D.t.value = M[i - 1].texture; px(this.mD, M[i - 1]); this.pass(this.mD, M[i]); }
    for (let i = N - 1; i > 0; i--) { U.t.value = M[i].texture; px(this.mU, M[i]); U.k.value = .82; this.pass(this.mU, M[i - 1], 1); }
    const dof = o.dof || 0; if (dof > .01) { D.t.value = T.texture; px(this.mD, T); this.pass(this.mD, this.W1); D.t.value = this.W1.texture; px(this.mD, this.W1, 1.6); this.pass(this.mD, this.W2); }
    let ray = 0; if (L > 1) { const s = this.sv ||= new THREE.Vector3(); s.copy(O.sun).normalize().multiplyScalar(300).add(cam.position); const dz = cam.getWorldDirection(this.dv ||= new THREE.Vector3()).dot(O.sun); if (dz > .05 && O.rays) { s.project(cam); const m = Math.max(Math.abs(s.x), Math.abs(s.y)); ray = O.rays * Math.min(1, dz * 3) * Math.max(0, 1 - Math.max(0, m - 1) * .9); if (ray > .01) { const G = this.mR.uniforms; G.t.value = S.texture; G.d.value = S.depthTexture; G.s.value.set(s.x * .5 + .5, s.y * .5 + .5); G.asp.value = cam.aspect; this.pass(this.mR, this.G); } } }
    // hareket bulanıklığı: bir önceki karenin kamerasına göre; ani kamera geçişinde kapalı
    this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const cut = this.pc.distanceToSquared(cam.position) > 4; this.pc.copy(cam.position); ps(this.mF); F.mk.value = cut || o.still ? 0 : .5 * Math.min(1.6, 1 / 60 / Math.max(.004, o.dt || 1 / 60)); F.cw.value.copy(cam.matrixWorld); F.pv.value.copy(this.pvp); this.pvp.copy(this.vp);
    F.t.value = T.texture; F.b.value = M[0].texture; F.w.value = this.W2.texture; F.g.value = this.G?.texture || null; px(this.mF, T); F.bl.value = O.bloom; F.ray.value = ray; F.rc.value.copy(O.sunC); F.mb.value = o.mb || 0; F.dof.value = dof; F.foc.value = o.foc || 3; F.vig.value = O.vig; F.sat.value = O.sat; F.night.value = O.night; F.time.value = (o.time || 0) % 7; this.pass(this.mF, null); r.shadowMap.autoUpdate = sh;
  }
}
