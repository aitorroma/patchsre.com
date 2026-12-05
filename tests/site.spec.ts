import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {config} from '../src/data/config';

const beacon = 'https://waf.nimbox360.com/_nim/beacon.js';
test.beforeEach(async({page})=>{
 // Do not send synthetic test traffic to the production security service.
 await page.route(beacon,route=>route.fulfill({contentType:'text/javascript',body:'/* test stub */'}));
});
for(const lang of ['es','en']){
 const url=lang==='es'?'/':'/en/';
 for(const width of [360,390,768,1280,1586,1920]){
  test(`${lang} responsive ${width}`,async({page})=>{
   await page.setViewportSize({width,height:1000});
   const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
   await page.goto(url);await page.emulateMedia({reducedMotion:'reduce'});
   await expect(page.locator('a.login')).toHaveAttribute('href','https://manager.patchsre.com/ui/');
   await expect(page.locator('h1')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
   expect(errors).toEqual([]);
   expect(await page.locator('script:not([src]):not([type="application/ld+json"])').count()).toBe(0);
   if(width===390||width===1586){await page.screenshot({path:`artifacts/${lang}-${width}.png`,fullPage:true});}
  });
 }
 test(`${lang} accessible in light and dark`,async({page})=>{
  await page.goto(url);await page.emulateMedia({reducedMotion:'reduce'});
  for(const colorScheme of ['light','dark'] as const){
   await page.emulateMedia({colorScheme});
   const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   expect(result.violations).toEqual([]);
  }
 });
 test(`${lang} configurator and form`,async({page})=>{
  test.skip(!config.pricingPublished,'Pricing and checkout are intentionally unpublished.');
  await page.goto(url);await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('#hosts').fill('10000');await expect(page.locator('#hosts-range')).toHaveValue('10000');
  await page.locator('#hosts').fill('200');await expect(page.locator('#hosts-range')).toHaveValue('200');
  await expect(page.locator('#total')).toContainText('300');
  await page.locator('#domain').check();await expect(page.locator('#whitelabel')).toBeChecked();await expect(page.locator('[data-extras]')).toBeVisible();
  await page.locator('#hosts').fill('49');expect(await page.locator('#hosts').evaluate((el:HTMLInputElement)=>el.checkValidity())).toBe(false);
  await page.locator('#hosts').fill('200');
  // Inspect submission without contacting checkout or creating a purchase.
  const submitted=await page.locator('form').evaluate((f:HTMLFormElement)=>({action:f.action,method:f.method,data:Object.fromEntries(new FormData(f))}));
  expect(submitted.method).toBe('post');expect(submitted.action).toBe('https://api.patchsre.com/checkout');expect(submitted.data).toMatchObject({hosts:'200',clients:'10',domain:'1',whitelabel:'1'});
  await page.locator('.faq-list summary').first().click();await expect(page.locator('.faq-list details').first()).toHaveAttribute('open','');
 });
}
test('mobile menu keyboard and copy',async({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write']);
 await page.setViewportSize({width:390,height:844});await page.goto('/');await page.emulateMedia({reducedMotion:'reduce'});
 await page.locator('.menu-toggle').click();await expect(page.locator('#navigation')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('.menu-toggle')).toBeFocused();await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded','false');
 await page.locator('[data-copy]').click();expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain('claude plugin install patch@nimboxsre');
 await page.getByRole('tab',{name:'Codex'}).click();await expect(page.locator('#install-panel-1')).toBeVisible();await expect(page.locator('#install-panel-0')).toBeHidden();
 await page.getByRole('tab',{name:'Codex'}).press('ArrowRight');await expect(page.locator('#install-tab-2')).toBeFocused();await expect(page.locator('#install-tab-2')).toHaveAttribute('aria-selected','true');
 await page.locator('[data-copy]').click();expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain('Authorization: Bearer pmk_…');
});
test('static links, legal pages and schema',async({page})=>{
 await page.goto('/');const schema=JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());expect(schema['@type']).toBe('SoftwareApplication');if(config.pricingPublished){expect(schema.offers[1].price).toBe(config.prices.msp);}else{expect(schema.offers).toBeUndefined();}
 const links=await page.locator('a').evaluateAll(els=>els.map(el=>el.getAttribute('href')).filter(Boolean));
 for(const path of new Set(links.filter(s=>s!.startsWith('/')&&!s!.includes('#')))){const response=await page.request.get(path!);expect(response.status()).toBe(200);}
 for(const path of ['/sitemap.xml','/sitemap-index.xml','/sitemap-0.xml','/robots.txt','/og.png','/CNAME','/404.html']){const response=await page.request.get(path);expect(response.status()).toBe(200);}
});
test('no JavaScript form remains usable',async({browser,baseURL})=>{
 test.skip(!config.pricingPublished,'Pricing and checkout are intentionally unpublished.');
 const context=await browser.newContext({javaScriptEnabled:false,baseURL});const page=await context.newPage();await page.goto('/');await page.locator('#hosts').fill('75');await expect(page.locator('form button')).toBeEnabled();expect(await page.locator('form').evaluate((f:HTMLFormElement)=>new FormData(f).get('hosts'))).toBe('75');await context.close();
});

test('security policy, metadata, only the configured security beacon and no site cookies',async({page,context,baseURL})=>{
 const external:string[]=[];page.on('request',r=>{if(new URL(r.url()).origin!==baseURL)external.push(r.url());});
 await page.goto('/');
 await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute('content',"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' https://waf.nimbox360.com; connect-src 'self' https://waf.nimbox360.com; font-src 'self'; base-uri 'self'; form-action 'self' https://api.patchsre.com mailto:");
 expect(await context.cookies()).toEqual([]);expect(external).toEqual([beacon]);
 await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://patchsre.com/');
 await expect(page.locator('.hero a.primary')).toHaveAttribute('href',config.freeAccess);
 const {width,height}=await page.evaluate(async()=>{const image=new Image();image.src='/og.png';await image.decode();return {width:image.naturalWidth,height:image.naturalHeight};});expect([width,height]).toEqual([1200,630]);
});

test('language switch highlights locale and keeps equivalent legal page',async({page})=>{
 await page.goto('/privacidad/');
 await expect(page.locator('.language-switch [aria-current="page"]')).toHaveText('ES');
 await page.getByRole('link',{name:'English (EN)',exact:true}).click();
 await expect(page).toHaveURL('/en/privacidad/');
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await expect(page.locator('.language-switch [aria-current="page"]')).toHaveText('EN');
 await page.getByRole('link',{name:'Español (ES)',exact:true}).click();
 await expect(page).toHaveURL('/privacidad/');
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 await page.locator('.menu-toggle').click();
 await expect(page.locator('.language-switch')).toBeVisible();
 await page.getByRole('link',{name:'English (EN)',exact:true}).click();
 await expect(page).toHaveURL('/en/');
});

for(const lang of ['es','en']){
 test(`${lang} cluster coordination content and discovery`,async({page})=>{
  await page.goto(lang==='es'?'/':'/en/');await page.emulateMedia({reducedMotion:'reduce'});
  const section=page.locator('#clusters');
  await expect(section.locator('h2')).toHaveText(lang==='es'?'Parchea la flota. Respeta sus dependencias.':'Patch your fleet. Respect its dependencies.');
  await expect(section.locator('.cluster-group')).toHaveCount(2);
  await expect(section.locator('.cluster-node')).toHaveCount(5);
  await expect(section.locator('.coordination-note')).toContainText(lang==='es'?'no para políticas ni tareas recurrentes':'not policies or recurring jobs');
  await page.locator('.coordination-link').click();await expect(page).toHaveURL(/#clusters$/);
  await expect(page.locator('.tool-details')).toHaveCount(0);
  await expect(page.locator('.faq-list')).toContainText(lang==='es'?'¿Cómo coordina el parcheo de un clúster?':'How does Patch coordinate cluster patching?');
 });
}

for(const lang of ['es','en']){
 test(`${lang} pricing is coming soon without offers or checkout`,async({page})=>{
  test.skip(config.pricingPublished,'Only applies while pricing is unpublished.');
  await page.goto(lang==='es'?'/':'/en/');
  await expect(page.locator('#precios h2')).toHaveText(lang==='es'?'Próximamente':'Coming soon');
  await expect(page.locator('#precios form')).toHaveCount(0);
  await expect(page.locator('#precios .price')).toHaveCount(0);
  await expect(page.locator('#precios a')).toHaveAttribute('href','mailto:hola@patchsre.com');
  expect(JSON.parse(await page.locator('script[type="application/ld+json"]').innerText()).offers).toBeUndefined();
 });
}

for(const lang of ['es','en']){
 const root=lang==='es'?'/':'/en/';
 test(`${lang} legal routes identify the operator and explain tracking and rights`,async({page})=>{
  for(const [path,title] of [
   ['aviso-legal/',lang==='es'?'Aviso legal':'Legal notice'],
   ['privacidad/',lang==='es'?'Privacidad':'Privacy'],
   ['cookies/',lang==='es'?'Cookies':'Cookies'],
  ]){
   await page.goto(root+path);
   await expect(page.locator('main h1')).toHaveText(title);
   if(path!=='cookies/'){
    await expect(page.locator('main dl')).toContainText('Aitor Roma Vázquez');
    await expect(page.locator('main a[href="mailto:hola@patchsre.com"]')).toBeVisible();
   }
   if(path!=='aviso-legal/') await expect(page.locator('main')).toContainText('NimWAF');
   if(path==='privacidad/') await expect(page.locator('main a[href="https://www.aepd.es/"]')).toBeVisible();
  }
 });
 test(`${lang} mobile and desktop show the free plan limits and email CTA`,async({page})=>{
  await page.goto(root);
  await expect(page.locator('.stats')).toContainText(lang==='es'?'ejemplo ilustrativo':'illustrative example');
  for(const width of [390,1280]){
   await page.setViewportSize({width,height:900});
   await expect(page.locator('.hero .eyebrow')).toContainText('Linux');
   await expect(page.locator('.hero-copy > p')).toContainText('Claude Code, Codex');
   await expect(page.locator('.hero-note')).toBeVisible();
   await expect(page.locator('.hero-note')).toContainText(lang==='es'?'5 servidores, sin IA':'5 servers, no AI');
   await expect(page.locator('.hero a.primary')).toHaveAttribute('href',config.freeAccess);
  }
 });
}

for(const lang of ['es','en']){
 test(`${lang} distinguishes Windows coverage and Shirudo mitigations`,async({page})=>{
  const isEs=lang==='es';
  await page.goto(isEs?'/':'/en/');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('.hero .compatibility-link').click();
  await expect(page).toHaveURL(/#compatibilidad$/);
  const windows=page.locator('#compatibilidad article').filter({has:page.getByRole('heading',{name:'Windows',exact:true})});
  await expect(windows).toContainText(isEs?'actualizaciones de seguridad':'security updates');
  await expect(windows).toContainText(isEs?'Patch no analiza CVE individuales en Windows':'Patch does not scan for individual CVEs on Windows');
  await expect(page.locator('#shirudo')).toContainText(isEs?'Mitigaciones firmadas sin reinicio':'Signed mitigations without rebooting');
  const schema=JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
  expect(schema.operatingSystem).toEqual(['Linux','Windows']);
 });
}
