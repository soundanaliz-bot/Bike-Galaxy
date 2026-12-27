import * as es from 'esbuild';import fs from 'fs';
// node build.mjs → dist/index.html (tarayıcı) | node build.mjs app → www/ (mağaza uygulamaları)
const view=process.argv.includes('view'),app=process.argv.includes('app');
const f=(p)=>'data:font/woff2;base64,'+fs.readFileSync('node_modules/'+p).toString('base64');
const A='@fontsource-variable/archivo/files/archivo-latin',G='@fontsource/great-vibes/files/great-vibes-latin-400-normal.woff2';
const U='U+0100-02BA,U+1E00-1E9F,U+20A0-20C0';
const fonts=`@font-face{font-family:Archivo;src:url(${f(A+'-wdth-normal.woff2')});font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Archivo;src:url(${f(A+'-ext-wdth-normal.woff2')});font-weight:100 900;font-stretch:62% 125%;unicode-range:${U}}
@font-face{font-family:Archivo;font-style:italic;src:url(${f(A+'-wdth-italic.woff2')});font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:"Great Vibes";src:url(${f(G)})}`;
const r=await es.build({entryPoints:[view?'src/_view.js':app?'src/app.js':'src/main.js'],bundle:true,alias:{platform:app?'./src/platform.app.js':'./src/platform.web.js'},format:'iife',minify:!view,write:false,target:'es2020',loader:{'.webp':'dataurl','.jpg':'dataurl','.png':'dataurl'},charset:'utf8'});
const js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script');
fs.mkdirSync('dist',{recursive:true});
if(view)fs.writeFileSync('dist/view.html',`<!DOCTYPE html><meta charset=utf8><style>${fonts} body{margin:0}</style><body><script>${js}</script>`);
else{const css=fs.readFileSync('src/style.css','utf8');const h=fs.readFileSync('src/index.html','utf8').replace('/*FONTS*/',()=>fonts).replace('/*CSS*/',()=>css).replace('/*JS*/',()=>js);const out=app?'www':'dist';fs.mkdirSync(out,{recursive:true});fs.writeFileSync(out+'/index.html',app?h.replace('<title>Bike Galaxy oyunu','<title>Bike Galaxy').replace(/<meta name="claude:search"[^>]*>\n?/,''):h);console.log(out+'/index.html',(h.length/1e6).toFixed(2)+' MB')}
