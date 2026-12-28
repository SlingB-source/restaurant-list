import{test as base,expect}from'@playwright/test';
// Made up places only. Real data must never be committed: this repository is public.
const P=(id,name,city,cuisine,occasion,price,status,x={})=>({id,name,city,cuisine,occasion,price,status,notes:'',address:'',visitedOn:'',createdAt:0,...x});
export const DATA={app:'restaurant-list',version:1,savedOn:'2026-01-01',restaurants:[
 P('w1','Test Pizza','Ottawa','Pizza','Lunch/Dinner','$','want'),P('w2','Test Thai','Ottawa','Thai','Lunch/Dinner','$$','want',{notes:'try the curry'}),
 P('w3','Test Fancy','Toronto','French','Special Occasion','$$$$','want'),P('w4','Test Snack','Ottawa','Sandwiches','Snack','','want'),
 P('c1','Cafe One','Montreal','Café','Breakfast','$$','visited'),P('c2','Cafe Two','Montreal','Café','Lunch','$','visited'),
 P('l1','Lunch One','Vancouver','Chinese','','$$','visited'),
 P('d1','Dinner One','Vancouver','Seafood','','$$$$','visited'),P('d2','Dinner Two','Ottawa','Vietnamese','Dinner','$$','visited'),P('d3','Dinner Three','Vancouver','Italian','','$$$','visited')],
 ranking:{order:['l1','c1','c2','d1','d2','d3'],again:{c1:'yes',d1:'yes',d2:'maybe',d3:'no'},rankedIn:{c1:'cafe',c2:'cafe',d1:'dinner',d2:'dinner',d3:'dinner'},scores:{c1:9,c2:8}}};
export const test=base.extend({
 // Every test fails on a script error, a console error, or any request to an outside site that it did not set up.
 guard:[async({page,context},use)=>{const bad=[];page.on('pageerror',e=>bad.push('page error: '+e.message));page.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))bad.push('console: '+m.text())});
  await context.route(u=>u.hostname!=='localhost',r=>{bad.push('outside request: '+r.request().url());return r.abort()});await use();expect(bad).toEqual([])},{auto:true}],
 empty:async({page},use)=>{await page.goto('./');await expect(page.locator('#sub')).toHaveText('0 places, 0 visited');await use(page)},
 app:async({empty:page},use)=>{await seed(page);await use(page)}});
export const seed=async(page,d=DATA)=>{await page.evaluate(async d=>{await local.replaceAll(local.parse(JSON.stringify(d)))},d);await expect(page.locator('#sub')).toContainText(d.restaurants.length+' places')};
export const stored=page=>page.evaluate(()=>new Promise((ok,no)=>{const r=indexedDB.open('restaurant-list');r.onerror=no;r.onsuccess=()=>{const s=r.result.transaction('docs').objectStore('docs'),k=s.getAllKeys(),v=s.getAll();v.onsuccess=()=>{r.result.close();ok(Object.fromEntries(k.result.map((x,i)=>[x,v.result[i]])))}}}));
export const names=page=>page.locator('#list h3').allInnerTexts();
export const tab=(page,t)=>page.locator('#t-'+t).click();
export{expect};
