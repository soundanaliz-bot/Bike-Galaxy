// Ortak malzeme eklentileri: gürültüyle çeşitlenen yüzey, ıslaklık + su birikintisi, kenar ışığı, mesafeye göre yumuşayan gölge.
// Malzeme bunları `defines` ile açar: SURFN (gürültü), WETF (ıslaklık 0-1), RIM (kenar ışığı).
import * as THREE from 'three';
export const PHONE = typeof matchMedia !== 'undefined' && matchMedia('(pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches;
export const GT = { x: 0, y: 0 }; // x: zaman, y: yağmur şiddeti (bütün malzemeler aynı nesneyi okur)
const K = THREE.ShaderChunk, rep = (n, a, b) => { if (!K[n].includes(a)) throw new Error('shader: ' + n); K[n] = K[n].replace(a, b); };
for (const k of ['standard', 'physical']) THREE.ShaderLib[k].uniforms.gT = { value: GT };
K.common += `
#if defined(SURFN)||defined(WETF)
uniform vec2 gT;
float gh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1.,0.)),f.x),mix(gh(i+vec2(0.,1.)),gh(i+vec2(1.,1.)),f.x),f.y);}
float gf(vec2 p){return gn(p)*.53+gn(p*2.13+5.)*.3+gn(p*4.7+11.)*.17;}
#ifndef WETR
#define WETR .62
#endif
float gWet=0.,gPud=0.;vec3 gW;
#endif
#ifdef WETF
vec2 gRip(vec2 p){vec2 i=floor(p),f=fract(p)-.5;float r=gh(i),t=fract(gT.x*1.35+r*7.);vec2 o=(vec2(gh(i+3.1),gh(i+7.7))-.5)*.45;f-=o;float d=length(f),w=sin((d-t*.42)*44.)*smoothstep(.09,0.,abs(d-t*.42))*(1.-t);return f/max(d,.01)*w;}
#endif
`;
// pürüzlülük: gürültü lekesi; ıslakta koyulaşan, parlayan zemin ve düz su birikintileri
K.roughnessmap_fragment += `
#if defined(SURFN)||defined(WETF)
gW=cameraPosition+vFogW;float gNa=gf(gW.xz*.19),gNb=gn(gW.xz*2.6);
diffuseColor.rgb*=.74+gNa*.42+(gNb-.5)*.12;roughnessFactor=clamp(roughnessFactor*(.78+gNb*.3+(gNa-.5)*.3),.05,1.);
#endif
#ifdef WETF
float gQ=gf(gW.xz*vec2(.31,.31)+19.);gPud=smoothstep(.5,.6,gQ);float gE=smoothstep(.36,.54,gQ);
diffuseColor.rgb*=mix(.68,.36,gPud)*mix(1.,.86,gE);roughnessFactor=mix(roughnessFactor*mix(WETR,WETR*.62,gE),.045,gPud);gWet=mix(.3+gE*.22,1.,gPud)*float(WETF);
#endif
`;
K.normal_fragment_maps += `
#ifdef WETF
{float up=smoothstep(.8,.95,dot(nonPerturbedNormal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz));gPud*=up;gWet*=mix(.45,1.,up);
vec2 r=(gRip(gW.xz*3.1)+gRip(gW.xz*4.3+17.))*gT.y*exp(-length(vFogW)*.07);normal=normalize(mix(normal,nonPerturbedNormal,gPud*.94)+(viewMatrix*vec4(r.x,0.,r.y,0.)).xyz*(.1+.22*gPud));}
#endif
`;
// kenar ışığı (Fresnel) + yansıma maskesi (alfa kanalında 1'in üstü)
rep('opaque_fragment', 'gl_FragColor = vec4( outgoingLight, diffuseColor.a );', `
#if defined(RIM)&&NUM_DIR_LIGHTS>0
{float rf=pow(1.-saturate(dot(normal,geometryViewDir)),3.);vec3 rl=directionalLights[0].direction;float rb=.35+.65*saturate(-dot(geometryViewDir,rl)*.8+.45);
vec3 rc=directionalLights[0].color*.3*rb*saturate(dot(normal,rl)*.5+.62);
#ifdef USE_FOG
rc+=fogColor*.34*saturate(dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)*.5+.6);
#endif
outgoingLight+=rc*rf*float(RIM);}
#endif
gl_FragColor=vec4(outgoingLight,diffuseColor.a);
#ifdef WETF
gl_FragColor.a=1.+gWet;
#endif
`);
// gölge: önce engeli ara, uzaklığına göre yarı gölgeyi genişlet (temas noktasında keskin, uzakta yumuşak)
{ const c = K.shadowmap_pars_fragment, a = c.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'), b = c.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )'); if (a < 0 || b < a) throw new Error('shader: gölge'); const N = PHONE ? 8 : 16, B = PHONE ? 4 : 8;
  K.shadowmap_pars_fragment = c.slice(0, a) + `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
float ga=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853,bs=0.,bn=0.;
for(int i=0;i<${B};i++){float f=sqrt((float(i)+.5)/${B}.),g=ga+float(i)*2.3999632;float d=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+vec2(cos(g),sin(g))*f*.0032));if(d<shadowCoord.z-.0004){bs+=d;bn+=1.;}}
if(bn>.5){float pn=clamp((shadowCoord.z-bs/bn)*.085,1.4/shadowMapSize.x,.0036),z=shadowCoord.z-pn*.12;shadow=0.;
for(int i=0;i<${N};i++){float f=sqrt((float(i)+.5)/${N}.),g=ga+float(i)*2.3999632;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(g),sin(g))*f*pn,z);}shadow/=${N}.;}
` + c.slice(b); }
export const defs = (m, d) => { m.defines = { ...(m.defines || {}), ...d }; m.needsUpdate = true; return m; };
export const rim = (o, k = 1) => o.traverse(q => { for (const m of [].concat(q.material || [])) if (m.isMeshStandardMaterial && !(m.defines && m.defines.RIM)) defs(m, { RIM: k.toFixed(2) }); });
