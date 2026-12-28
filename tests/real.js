// Restores a real backup file the way a person would and compares every field. Usage: node tests/real.js FILE [URL] [SCREENSHOT_DIR]
import{webkit,devices}from'@playwright/test';import{readFile}from'node:fs/promises';import assert from'node:assert/strict';
const[,,file,url='http://localhost:4173/restaurant-list/',dir]=process.argv,want=JSON.parse(await readFile(file,'utf8')),b=await webkit.launch(),p=await(await b.newContext({...devices['iPhone 15'],reducedMotion:'reduce'})).newPage(),bad=[];p.on('pageerror',e=>bad.push(e.message));
await p.addInitScript(()=>Object.defineProperty(navigator,'standalone',{value:true}));await p.goto(url);await p.waitForSelector('text=0 places');await p.setInputFiles('#bfile',file);await p.click('#rgo');await p.waitForSelector(`text=${want.restaurants.length} places`);await p.reload();await p.waitForSelector(`text=${want.restaurants.length} places`);
const got=await p.evaluate(()=>new Promise(ok=>{const r=indexedDB.open('restaurant-list');r.onsuccess=()=>{const s=r.result.transaction('docs').objectStore('docs'),k=s.getAllKeys(),v=s.getAll();v.onsuccess=()=>ok(Object.fromEntries(k.result.map((x,i)=>[x,v.result[i]])))}}));
for(const{id,...d}of want.restaurants)for(const k in d)assert.deepEqual(got['restaurants/'+id][k],d[k],id+'.'+k);
assert.deepEqual(got['rankings/me'],want.ranking);assert.equal(Object.keys(got).length,want.restaurants.length+1);
for(const t of['want','been','again']){await p.click('#t-'+t);const l=await p.locator('#list').innerText();if(t==='been')console.log((await p.locator('#list h2, #list h3').allInnerTexts()).join(' | '));if(dir)await p.screenshot({path:`${dir}/real-${t}.png`,fullPage:true});assert(l.length)}
assert.deepEqual(bad,[]);await b.close();console.log('Every field matches.');
