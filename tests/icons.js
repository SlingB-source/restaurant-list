// Draws the home screen icons from the app's own gingham and plate artwork: npm run icons
import{chromium}from'@playwright/test';import{readFile}from'node:fs/promises';
const app=new URL('../app/',import.meta.url).pathname,sprite=(await readFile(app+'index.html','utf8')).match(/<symbol id="ic-spaghetti"[\s\S]*?<\/symbol>/)[0];
const b=await chromium.launch(),p=await b.newPage();
for(const[file,size,plate]of[['icon-180.png',180,.74],['icon-192.png',192,.74],['icon-512.png',512,.74],['icon-maskable.png',512,.62]]){
 await p.setViewportSize({width:size,height:size});const c=size/6,a='rgba(207,46,28,.55)';
 await p.setContent(`<body style="margin:0"><svg width="0" height="0" style="position:absolute">${sprite}</svg><div style="width:${size}px;height:${size}px;display:grid;place-items:center;background:repeating-linear-gradient(90deg,${a} 0 ${c}px,transparent ${c}px ${2*c}px),repeating-linear-gradient(0deg,${a} 0 ${c}px,transparent ${c}px ${2*c}px),#fff"><div style="box-sizing:border-box;width:${size*plate}px;height:${size*plate}px;border-radius:50%;background:#fff;border:${size*.03}px solid #cf2e1c;display:grid;place-items:center"><svg width="${size*plate*.66}" height="${size*plate*.66}"><use href="#ic-spaghetti"/></svg></div></div>`);
 await p.screenshot({path:app+file})}
await b.close();
