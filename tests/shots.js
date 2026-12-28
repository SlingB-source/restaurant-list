// Takes pictures of every screen for review: npm run shots (saved in shots/)
import{webkit,devices}from'@playwright/test';import{mkdir}from'node:fs/promises';import{DATA}from'./helpers.js';
await mkdir('shots',{recursive:true});const b=await webkit.launch();
const jobs=['iPhone 15','iPhone SE'].flatMap(d=>['light','dark'].map(c=>[d,c]));
await Promise.all(jobs.map(async([d,c])=>{const p=await(await b.newContext({...devices[d],colorScheme:c,reducedMotion:'reduce',serviceWorkers:'block'})).newPage(),s=(n,f)=>p.screenshot({path:`shots/${d.replace(' ','')}-${c}-${n}.png`,fullPage:!!f,scale:'css'});
 await p.goto('http://localhost:4173/restaurant-list/');await p.waitForSelector('text=0 places');await s('1-first-open');
 await p.addInitScript(()=>Object.defineProperty(navigator,'standalone',{value:true}));await p.reload();await p.waitForSelector('text=0 places');
 const x=structuredClone(DATA);Object.assign(x.restaurants[0],{name:'A Very Long Restaurant Name That Goes On And On Bistro & Bar',address:'1234 Boulevard Saint-Laurent Ouest',notes:'A long note about what to order here, with plenty of words so that it wraps over several lines on a phone.'});x.restaurants[4].visitedOn='2026-01-02';
 await p.evaluate(async d=>{await local.replaceAll(local.parse(JSON.stringify(d)))},x);await p.waitForSelector('text=10 places');
 for(const t of['want','been','again']){await p.click('#t-'+t);await p.waitForTimeout(100);await s('2-tab-'+t,1)}
 await p.click('#t-want');await p.evaluate(()=>scrollTo(0,400));await s('3-scrolled');await p.evaluate(()=>scrollTo(0,0));
 await p.click('#addBtn');await s('4-add');await p.locator('#form [data-close]').click();
 await p.click('#n-w1');await p.locator('#form').evaluate(e=>e.scrollTo(0,9999));await s('5-edit-bottom');await p.locator('#form [data-close]').click();
 await p.click('#pickBtn');await s('6-pick');await p.locator('#pick [data-close]').click();
 await p.click('#v-w3');await s('7-went');await p.locator('#wf .go').click();await p.waitForSelector('#duel[open]');await s('8-ranking');await p.locator('#duel [data-close]').click();await p.waitForTimeout(100);await s('9-needs-rank')}));
await b.close();
