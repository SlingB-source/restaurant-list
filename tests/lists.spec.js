import{test,expect,names,tab,stored}from'./helpers.js';
test('empty app explains what to do',async({empty:p})=>{await expect(p.locator('#list')).toContainText('Nothing to try yet');await expect(p.locator('#list')).toContainText('Restore a backup');await expect(p.locator('#bdate')).toHaveText('never')});
test('tabs show the right places and counts',async({app:p})=>{
 await expect(p.locator('#t-want span')).toHaveText('4');await expect(p.locator('#t-been span')).toHaveText('6');await expect(p.locator('#t-again span')).toHaveText('2');
 expect((await names(p)).sort()).toEqual(['Test Fancy','Test Pizza','Test Snack','Test Thai']);
 await tab(p,'been');expect(await names(p)).toEqual(['Cafe One','Cafe Two','Lunch One','Dinner One','Dinner Two','Dinner Three']);
 await expect(p.locator('#list h2')).toHaveText(['Cafés','Lunch spots','Dinner places']);await expect(p.locator('#list .plate b')).toHaveText(['1','2','1','1','2','3']);
 await tab(p,'again');expect(await names(p)).toEqual(['Cafe One','Dinner One'])});
test('every place shows a cuisine icon and a price',async({app:p})=>{for(const t of['want','been','again']){await tab(p,t);const n=await p.locator('#list li').count();await expect(p.locator('#list li .plate svg use')).toHaveCount(n);await expect(p.locator('#list li .pr')).toHaveCount(n)}
 await tab(p,'want');await expect(p.locator('li',{hasText:'Test Snack'}).locator('.pr')).toHaveText('No price yet');await expect(p.locator('li',{hasText:'Test Pizza'}).locator('use')).toHaveAttribute('href','#ic-pizza')});
test('every icon a cuisine can use exists in the page',async({app:p})=>{const src=await p.content();const used=[...src.matchAll(/\/i,'([a-z-]+)'\]/g)].map(m=>m[1]);expect(used.length).toBeGreaterThan(30);for(const i of[...used,'fork-and-knife-with-plate'])expect(await p.locator('#ic-'+i).count(),i).toBe(1)});
test('search, city, occasion, price and cuisine filters',async({app:p})=>{
 await p.fill('#q','CURRY');expect(await names(p)).toEqual(['Test Thai']);await p.click('#clear');expect((await names(p)).length).toBe(4);
 await p.selectOption('#f-city','Toronto');expect(await names(p)).toEqual(['Test Fancy']);await p.click('#clear');
 await p.selectOption('#f-occ','Dinner');expect((await names(p)).sort()).toEqual(['Test Pizza','Test Thai']);await p.click('#clear');
 await p.click('#pf1');await p.click('#pf4');expect((await names(p)).sort()).toEqual(['Test Fancy','Test Pizza']);await p.click('#clear');
 await p.locator('#chips button',{hasText:'Thai'}).click();expect(await names(p)).toEqual(['Test Thai']);await p.fill('#q','zzz');await expect(p.locator('#list')).toContainText('No matches');
 await p.click('#clear');await expect(p.locator('#clear')).toBeHidden()});
test('go again can be changed and cleared',async({app:p})=>{await tab(p,'been');await p.click('#g-yes-d3');await expect(p.locator('#g-yes-d3')).toHaveAttribute('aria-pressed','true');await expect(p.locator('#t-again span')).toHaveText('3');
 await p.click('#g-yes-d3');await expect(p.locator('#t-again span')).toHaveText('2');expect((await stored(p))['rankings/me'].again.d3).toBeNull();expect((await stored(p))['rankings/me'].again.c1).toBe('yes')});
test('pick for us draws from the right places',async({app:p})=>{
 await p.click('#pickBtn');for(let i=0;i<8;i++){await expect(p.locator('#dish')).toContainText('Test ');await p.click('#proll')}
 await p.locator('#p-again').check({force:true});for(let i=0;i<4;i++){await expect(p.locator('#dish')).toContainText(/Cafe One|Dinner One/);await p.click('#proll')}await expect(p.locator('#pwent')).toBeHidden();
 await p.selectOption('#p-city','Toronto');await expect(p.locator('#dish')).toContainText('Nothing here yet');await expect(p.locator('#proll')).toBeDisabled();
 await p.locator('#p-new').check({force:true});await expect(p.locator('#dish')).toContainText('Test Fancy');await p.click('#pwent');await expect(p.locator('#wh')).toHaveText('How was Test Fancy?')});
test('copy for Google Sheets has every place, one row each',async({app:p})=>{await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.copied=t}}})});await p.click('#copy');await expect(p.locator('#toast')).toContainText('Copied');
 const rows=(await p.evaluate(()=>window.copied)).split('\n').map(r=>r.split('\t'));expect(rows.length).toBe(11);expect(rows.every(r=>r.length===11)).toBe(true);expect(rows[0][0]).toBe('Name');expect(rows.find(r=>r[0]==='Dinner Two')[6]).toBe('2')});
test.describe('with motion',()=>{test.use({reducedMotion:'no-preference'});
 test('we went waits until the plate stops',async({app:p})=>{await p.click('#pickBtn');await expect(p.locator('#pwent')).toBeDisabled();await p.click('#pwent');const n=await p.evaluate(()=>document.querySelector('#wh').textContent);const d=await p.locator('#dish').textContent();expect(d).toContain(n.replace('How was ','').replace('?',''))})});
