import{defineConfig,devices}from'@playwright/test';
export default defineConfig({testDir:'tests',fullyParallel:true,forbidOnly:!!process.env.CI,retries:0,workers:process.env.CI?2:4,timeout:20000,expect:{timeout:4000},reporter:[['list'],['html',{open:'never'}]],
 use:{baseURL:'http://localhost:4173/restaurant-list/',screenshot:'only-on-failure',trace:'retain-on-failure',reducedMotion:'reduce',serviceWorkers:'block'},
 webServer:{command:'node tests/serve.js',url:'http://localhost:4173/restaurant-list/',reuseExistingServer:!process.env.CI},
 projects:[{name:'iphone',use:{...devices['iPhone 15']}},{name:'iphone-se',use:{...devices['iPhone SE']}},{name:'android',use:{...devices['Pixel 7']}}]});
