import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {fixture} from './takemi-fixtures.mjs';
const root=fileURLToPath(new URL('..',import.meta.url));
const {chromium}=await import(process.env.TAKEMI_PLAYWRIGHT_MODULE||'playwright');
const out=path.join(root,'.local-evidence','integrated-visual');fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,...(process.env.TAKEMI_BROWSER_PATH?{executablePath:process.env.TAKEMI_BROWSER_PATH}:{})});
const results=[];
async function check(id,fn){try{await fn();results.push({id,pass:true});}catch(e){results.push({id,pass:false,error:e.message});console.error(id,e.message);}}
function pageFixture(scene,lang,collapsed){
 let html=fixture(scene.endsWith('-settings')?'settings':['tools','new-tab'].includes(scene)?'thread':scene==='dot-live'?'dot':scene,lang,collapsed);
 html=html.replace('<div class="history">','<div class="history"><button data-app-action-sidebar-project-row>Project folder</button>');
 if(scene.endsWith('-settings')){
  let content='';
  if(scene==='profile-settings')content='<div class="bg-surface"><div data-profile-scroll><div class="page-fixture"><div class="content-fixture"><div><section><h1 class="identityHeading-fixture">Fixture profile</h1><input aria-label="Profile name" value="Fixture"></section><section><button>Share profile</button><p class="text-secondary">Profile details</p></section></div></div></div></div></div>';
  else{
   const slug=scene==='appshots-settings'?'appshots':'code-review';
   html=html.replace('<main data-app-shell-main-surface>','<button hidden data-settings-panel-slug="'+slug+'" aria-current="page"></button><main data-app-shell-main-surface>');
   const section='<section><h2>Options</h2><div class="native-settings-surface" style="background:#222"><div class="@container/settings-row"><span class="text-secondary">Option text</span><button role="switch" aria-checked="false">Toggle</button></div></div></section>';
   content='<div class="titleContent-fixture"><h1 class="heading-xl">'+(slug==='appshots'?'App snapshots':'Code review')+'</h1></div><div class="group/settings"><div>'+(slug==='appshots'?'<div><div class="snapshot-intro"><p>Preview introduction</p><video poster="data:," controls></video></div><div class="grid">'+section+section+'</div></div>':'<div><div role="tablist"><button role="tab">Review</button></div><div role="tabpanel">'+section+'</div><div role="tabpanel" hidden>'+section+'</div></div>')+'</div></div>';
   content=content.replaceAll('class="native-settings-surface"','class="native-settings-surface [--settings-surface-background:initial]"');
  }
  html=html.replace(/<div class="titleContent-fixture">[\s\S]*<\/main>/,content+'</main>');
  html=html.replace('</style>','[data-profile-scroll]{overflow:auto;height:100%;padding:12px}.page-fixture{background:#111}.content-fixture{max-width:736px;margin:auto}video{max-width:100%;height:80px}</style>');
 }
 if(scene==='tools')html=html.replace('</style>','.native-table-actions{opacity:0;pointer-events:none}.table-fixture:hover .native-table-actions,.table-fixture:focus-within .native-table-actions{opacity:1;pointer-events:auto}</style>');
 if(scene==='new-tab'){
  html=html.replace('</main>',`<div data-new-tab-scroll-root="true" style="height:600px;overflow:auto"><div style="padding-top:25vh;padding-bottom:32px">
   <div data-menu-overlay-surface><div><div><input data-browser-sidebar-address-input role="combobox" aria-label="Search" placeholder="Search files or URL"></div></div></div>
   <section aria-labelledby="open-heading"><div><h3 id="open-heading">Open</h3><button aria-haspopup="menu">More</button></div><div class="new-tab-grid">
    <button class="new-tab-tile"><div class="bg-secondary-soft">Side chat</div></button><button class="new-tab-tile"><div class="bg-secondary-soft">Page</div></button><button class="new-tab-tile"><div class="bg-secondary-soft">Slides</div></button><button class="new-tab-tile"><div class="bg-secondary-soft">File</div></button>
   </div></section><section aria-labelledby="recommended-heading"><div><h3 id="recommended-heading">Recommended</h3></div><a href="#new-tab-link">Release notes</a></section></div></div></main>`);
  html=html.replace('</style>','[data-new-tab-scroll-root]{margin-top:20px;padding:20px}.new-tab-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.new-tab-tile{padding:0}.bg-secondary-soft{padding:20px}section{margin-top:20px}[data-menu-overlay-surface]{height:48px;padding:10px}[data-menu-overlay-surface] input{width:100%}</style>');
 }
 if(scene==='dot-live'){
  html=html.replace(/<div class="dot-native-route">[\s\S]*?<\/textarea><\/div><\/div>/,`<div class="messaging-root messaging-embedded" style="background:#333"><div class="workspace"><main class="thread-pane" style="background:#333"><div class="messaging-root messaging-embedded" style="background:#333">
   <article data-dot-message style="background:#111;backdrop-filter:blur(7px)"><div class="message-bubble-wrap"><div class="message-bubble-content" style="background:rgba(255,255,255,.12);background-image:linear-gradient(red,black)"><div class="message-content-stack" style="background:#101010"><div class="message-body" style="background:#333"><div class="message-surface"><div class="message-bubble" style="background:#262626;padding:12px"><div class="message-text" style="background:#444">Dot reply <a href="#dot-link">Attachment link</a></div></div></div></div></div></div></div></article>
   <article data-dot-message class="outgoing" style="background:#111"><div class="message-bubble-wrap"><div class="message-bubble" style="background:green;padding:12px">User message</div></div></article>
   <article data-dot-message><div class="message-bubble-wrap"><div data-dot-request-card style="background:rgba(255,255,255,.08);padding:12px"><button id="dot-action" style="background:#134c60">Accept request</button></div></div></article>
   <div data-codex-composer-root><div class="_ComposerLayoutRoot_fixture" data-composer-surface-variant="default"><div data-composer-body><textarea aria-label="input"></textarea></div></div></div>
   <div id="dot-drop-overlay" hidden style="background:rgba(8,8,8,.94)">Drop files</div>
   </div></main></div></div>`);
  html=html.replace('</style>','.messaging-root{min-height:0}.message-bubble-wrap{width:fit-content;max-width:90%;margin:8px 0}.outgoing{display:flex;justify-content:flex-end}</style>');
 }
 if(scene==='tools')html=html.replace('<div class="thread-scroll-container">',`<div class="thread-scroll-container">
  <div data-response-annotation-conversation data-response-annotation-target><p>Streaming commentary / 正在处理</p><div data-markdown-table class="table-fixture" style="position:relative"><div data-block-actions data-markdown-copy style="background:#333;position:absolute;right:0;bottom:100%;width:80px;height:40px"><div class="native-table-actions" style="background:#222"><button id="table-copy">Copy</button></div></div><table><tbody><tr><td>Table content</td></tr></tbody></table></div></div>
  <div data-local-conversation-item-target-ids="fixture-tool"><div class="bg-surface" style="background:#080808"><div data-response-annotation-conversation data-response-annotation-target><p>Tool result / 工具结果</p></div><span style="opacity:.25" id="native-fade">Native summary transition</span></div></div>
  <div data-markdown-text-style="reasoning"><p>Reasoning / 思考过程</p></div>`);
 if(scene==='chat-home')html=html.replace('<div data-testid="home-icon"></div>','<div data-testid="home-icon"></div><div class="relative inline-block"><h1><span data-headline>Original home title</span></h1></div>');
 if(scene==='work-home'){
  html=html.replace(/<div data-feature="game-source"><div class="group\/title">.*?<\/div><\/div>/,`<div data-feature="game-source"><div class="relative native-work-title"><h1 aria-hidden="true" inert class="invisible heading-xl"><span>Original work title</span></h1><div class="absolute"><div class="heading-xl"><div><h1><span>Original work title</span></h1></div></div></div></div></div>`);
  html=html.replace('<div class="_ComposerLayoutBody_fixture">','<div class="_ComposerLayoutBody_fixture" data-composer-body style="box-shadow:inset 0 0 1px #fff">');
  html=html.replace('<div class="_ComposerLayoutFooter_fixture"><button>Send</button></div></div>','<div class="_ComposerLayoutFooter_fixture"><button>Send</button></div><div data-composer-utility-rail style="background:rgba(13,13,15,.7)"><button>Project</button><button>Files</button></div></div>');
  html=html.replace('</style>','.invisible{visibility:hidden}.native-work-title{position:relative;width:100%}.native-work-title>.absolute{position:absolute;inset:0}</style>');
 }
 if(scene.endsWith('home')){
  html=html.replaceAll('<button aria-pressed=', '<button class="@max-xs/home-mode-toggle:px-2.5" aria-pressed=');
  html=html.replace('<div class="home-mode-toggle">','<div class="native-header-offset"><div class="home-mode-toggle"><div class="native-shrink"><div class="native-flex"><div class="native-min">').replace('</header>','</div></div></div></div></header>');
  html=html.replace('<div class="group/home-suggestions"><button>Start</button></div>',`<div class="group/home-suggestions">
   <button data-dismissible data-composer-mode><span>Icon</span><span>Start</span></button>
   <div class="relative"><button class="absolute" data-dismissible data-composer-mode aria-label="Recommendation"></button><div data-dismissible data-composer-mode class="Button-new-hash pointer-events-none relative"><span>Icon</span><span><a href="#fixture-link" style="pointer-events:auto">Release notes</a> recommendation</span></div></div>
   <button data-dismissible data-composer-mode><span>Icon</span><span>Third</span></button></div>`);
  html=html.replace('</style>',`.native-shrink{display:flex;flex-shrink:0;min-width:0}.native-flex{min-width:0;flex:1}.native-min{display:flex;min-width:0}.native-header-offset{position:fixed;inset:0 4px auto 0;height:52px;padding-left:260px}.relative{position:relative}.absolute{position:absolute;inset:0}.pointer-events-none{pointer-events:none}.home-mode-toggle [role=group]{display:grid;grid-template-columns:1fr 1fr}.group\\/home-suggestions{max-width:650px;margin:0 auto}.group\\/home-suggestions button,.group\\/home-suggestions [data-dismissible]{width:100%}</style>`);
 }
 return html;
}
try{
 await Promise.all(['windows','macos'].map(async platform=>{
  const engine=path.join(root,platform),injector=await import(pathToFileURL(path.join(engine,'scripts','injector.mjs')));
  const source=path.join(root,'theme-package','theme'),opts={preferencesPath:path.join(out,'absent.json')};
  const loaded=platform==='windows'?await injector.loadPayload(source,await injector.loadTheme(source,opts)):await injector.loadPayload(source,opts);
  for(const [width,height] of [[1440,1000],[900,700]])for(const lang of ['zh-CN','en-US'])for(const collapsed of [false,true])for(const scene of ['chat-home','work-home','settings','thread','tools','overlay','terminal','dot','dot-live','new-tab','profile-settings','appshots-settings','review-settings']){
   const id=[platform,width,lang,collapsed,scene].join('-');
   if(process.env.TAKEMI_SCENE&&scene!==process.env.TAKEMI_SCENE)continue;
   await check(id,async()=>{
    const page=await browser.newPage({viewport:{width,height}});
    try{
     await page.setContent(pageFixture(scene,lang,collapsed));await page.evaluate(loaded.payload);
     if(scene==='overlay')await page.evaluate(()=>document.querySelector('#preview').showPopover());
     await page.waitForFunction(()=>document.documentElement.getAttribute('data-takemi-theme')==='true');
     await page.waitForTimeout(150);
     const state=await page.evaluate(()=>{
      const main=document.querySelector('main'),side=document.querySelector('aside'),mode=document.querySelector('.home-mode-toggle [role=group]'),history=document.querySelector('.history');
      history.scrollTop=history.scrollHeight;
      const r=n=>{const b=n.getBoundingClientRect();return{x:b.x,y:b.y,width:b.width,height:b.height,right:b.right,bottom:b.bottom}};
      return{main:r(main),side:r(side),mode:r(mode),overflow:document.documentElement.scrollWidth>innerWidth,scroll:history.scrollTop,
       owners:[...document.querySelectorAll('[data-takemi-glass-owner]')].map(n=>({bg:getComputedStyle(n).backgroundColor,blur:getComputedStyle(n).backdropFilter,nested:!!n.parentElement.closest('[data-takemi-glass-owner]')})),
       nested:[...document.querySelectorAll('[data-takemi-glass-nested],[data-takemi-glass-inner]')].map(n=>({bg:getComputedStyle(n).backgroundColor,blur:getComputedStyle(n).backdropFilter})),
       wallpaper:getComputedStyle(main).backgroundImage,composer:document.querySelector('[data-ds-part=composer]')?r(document.querySelector('[data-ds-part=composer]')):null,
       composerBlur:document.querySelector('[data-ds-part=composer]')?getComputedStyle(document.querySelector('[data-ds-part=composer]')).backdropFilter:null,
       surfaceCount:[...document.querySelectorAll('[data-takemi-glass-owner]')].length};
     });
     assert.equal(state.side.width,collapsed?52:260,'sidebar width changed');
     assert.equal(await page.locator('[data-app-action-sidebar-thread-row]').first().evaluate(n=>getComputedStyle(n,'::before').content),'none','chat still has project ribbon');
     assert.equal(await page.locator('[data-app-action-sidebar-thread-row]').first().evaluate(n=>getComputedStyle(n).borderLeftWidth),'0px','chat still has decorative left border');
     assert.notEqual(await page.locator('[data-app-action-sidebar-project-row]').evaluate(n=>getComputedStyle(n,'::before').content),'none','folder ribbon removed');
assert.equal(state.overflow,false,'horizontal overflow');assert.ok(state.scroll>0,'sidebar scroll lost');
     assert.match(state.wallpaper,/url\(/,'wallpaper absent on route');
     if(scene.endsWith('home')){
      assert.ok(Math.abs(state.mode.x+state.mode.width/2-state.main.x-state.main.width/2)<=4,'home switch not centered in conversation pane');
      const header=await page.locator('header').boundingBox();
      assert.ok(state.mode.width>=200,'mode switch shrank its buttons');
      const actions=await page.locator('.home-mode-toggle [role=group] > button').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,right:r.right,width:r.width}}));
      assert.ok(actions[0].right<=actions[1].x+1,'mode buttons overlap');
      assert.ok(actions.every(r=>r.width>=90&&r.width<=125),'mode button width changed');
      assert.ok(state.mode.y>=header.y&&state.mode.bottom<=header.y+header.height,'mode switch escaped header');
      const ribbons=page.locator('[class~="group/home-suggestions"] :is(button[data-dismissible]:not(.absolute),div[data-dismissible])');
      assert.equal(await ribbons.count(),3);
      for(const ribbon of await ribbons.all())assert.match(await ribbon.evaluate(n=>getComputedStyle(n,'::before').clipPath),/polygon/,'recommendation missing polygon');
      const overlay=page.locator('button.absolute[data-dismissible]');
      assert.equal(await overlay.evaluate(n=>getComputedStyle(n,'::before').content),'none','overlay click target must remain unpainted');
      await overlay.click({position:{x:8,y:8}});
      await page.locator('a[href="#fixture-link"]').click();
      assert.ok(page.url().endsWith('#fixture-link'),'recommendation link lost interaction');
     }
     for(const surface of state.owners){assert.equal(surface.bg,scene==='dot-live'?'rgba(7, 7, 10, 0.74)':'rgba(9, 10, 15, 0.56)','inconsistent conversation tint');assert.match(surface.blur,/blur\(12px\)/);assert.equal(surface.nested,false,'nested glass paints twice');}
     for(const nested of state.nested){assert.equal(nested.bg,'rgba(0, 0, 0, 0)');assert.equal(nested.blur,'none');}
     if(['tools','thread','overlay'].includes(scene))assert.ok(state.surfaceCount>=1,'conversation glass absent');
     if(state.composer){assert.ok(state.composer.x>=state.main.x-1&&state.composer.right<=width+1,'composer overlaps sidebar or viewport');assert.equal(state.composerBlur,'none','composer root adds a second blur layer');}
     if(scene==='work-home'){
      const title=page.locator('[data-ds-part="home-hero"] > div');
      const titleBox=await title.boundingBox(),heroBox=await page.locator('[data-ds-part="home-hero"]').boundingBox();
      assert.ok(titleBox.height<180,'work title inherited hero card height');
      assert.ok(Math.abs(titleBox.x+titleBox.width/2-heroBox.x-heroBox.width/2)<4,'work title not centered');
      assert.match(await title.evaluate(n=>getComputedStyle(n,'::before').clipPath),/polygon/,'animated work title missing frame');
      assert.match(await title.locator('h1:not([aria-hidden])').textContent(),lang.startsWith('zh')?/小白鼠/:/guinea pig/,'work title not themed');
      const body=page.locator('[data-composer-body]');assert.equal(await body.evaluate(n=>getComputedStyle(n).boxShadow),'none','native rectangular shadow remains');
      assert.equal(await page.locator('[data-composer-utility-rail]').evaluate(n=>getComputedStyle(n).backgroundColor),'rgba(0, 0, 0, 0)','utility rail adds a second glass layer');
      assert.match(await page.locator('[data-ds-part="composer"]').evaluate(n=>getComputedStyle(n,'::before').clipPath),/12px/,'work composer missing fixed bevel');
     }
     if(scene==='tools'){
      assert.equal(await page.locator('#native-fade').evaluate(n=>getComputedStyle(n).opacity),'0.25','native execution fade overwritten');
      const actions=page.locator('[data-block-actions][data-markdown-copy]');
      assert.equal(await actions.evaluate(n=>getComputedStyle(n).backgroundColor),'rgba(0, 0, 0, 0)','hidden toolbar has empty background');
      assert.equal(await page.locator('.native-table-actions').evaluate(n=>getComputedStyle(n).opacity),'0','hidden controls exposed');
      await page.locator('.table-fixture').hover();assert.equal(await page.locator('.native-table-actions').evaluate(n=>getComputedStyle(n).opacity),'1','table actions no longer appear on hover');
      await page.locator('#table-copy').click();
     }
     if(scene==='new-tab'){
      const tab=page.locator('[data-new-tab-scroll-root]');
      assert.match(await tab.evaluate(n=>getComputedStyle(n,'::before').backgroundImage),/url\(/,'new tab wallpaper missing');
      assert.equal(await tab.locator('section').first().evaluate(n=>getComputedStyle(n).borderLeftColor),'rgb(233, 0, 25)');
      assert.equal(await tab.locator('h3').first().evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(198, 0, 27)','nested section heading not styled');
      assert.equal(await tab.locator('div.bg-secondary-soft').first().evaluate(n=>getComputedStyle(n).borderLeftWidth),'4px','new tile style missed');
      assert.equal(await tab.locator(':scope > div').evaluate(n=>getComputedStyle(n).paddingTop),'24px','old large blank area remains');
      await tab.locator('input').fill('local preview');assert.equal(await tab.locator('input').inputValue(),'local preview');
      await tab.locator('.new-tab-tile').first().hover();assert.equal(await tab.locator('.bg-secondary-soft').first().evaluate(n=>getComputedStyle(n).backgroundColor),'rgba(165, 0, 24, 0.85)');
      await tab.locator('.new-tab-tile').first().focus();assert.equal(await tab.locator('.new-tab-tile').first().evaluate(n=>n===document.activeElement),true);
     }
     if(scene.endsWith('-settings')){
      const cards=page.locator('[data-takemi-settings-card]');assert.ok(await cards.count()>=1,'special settings page missing card');
      for(const card of await cards.all())assert.equal(await card.evaluate(n=>getComputedStyle(n).backgroundColor),'rgba(9, 10, 15, 0.74)','special settings surface differs from General');
      assert.equal(await page.locator('[data-takemi-settings-card] [data-takemi-settings-card]').count(),0,'settings card painted twice');
      if(scene==='profile-settings'){
       assert.equal(await page.locator('[data-profile-scroll]').evaluate(n=>getComputedStyle(n).backgroundColor),'rgba(0, 0, 0, 0)');
       assert.equal(await cards.first().evaluate(n=>getComputedStyle(n).paddingLeft),'24px');
       await page.locator('input[aria-label="Profile name"]').fill('Edited fixture');
      }else{
       assert.equal(await page.locator('.native-settings-surface').first().evaluate(n=>getComputedStyle(n).backgroundColor),'rgba(0, 0, 0, 0)');
       const toggle=page.locator('[role="switch"]').filter({visible:true}).first();await toggle.click();
       if(scene==='appshots-settings')assert.equal(await page.locator('video').count(),1,'preview media removed');
       else assert.equal(await page.locator('[role="tabpanel"][hidden]').count(),1,'inactive review tab exposed');
      }
     }
     if(scene==='settings'){
      const card=await page.locator('[class~="group/settings"] section').evaluate(n=>({bg:getComputedStyle(n).backgroundColor,padding:getComputedStyle(n).paddingLeft,fg:getComputedStyle(n.querySelector('.text-secondary')).color}));
      assert.equal(card.bg,'rgba(9, 10, 15, 0.74)');assert.equal(card.padding,'18px');assert.equal(card.fg,'rgb(213, 213, 219)');
     }
     if(scene==='overlay'){assert.equal(await page.locator('#preview').evaluate(n=>getComputedStyle(n).backdropFilter),'none');const bounds=await page.locator('#preview').boundingBox();assert.ok(bounds.x>=state.main.x&&bounds.y+bounds.height<=height,'preview misplaced');}
     if(scene==='terminal')assert.equal(await page.locator('.xterm-screen pre').evaluate(n=>getComputedStyle(n).color),'rgb(0, 255, 0)');
     if(scene==='dot-live'){
      assert.equal(state.surfaceCount,3,'Dot messages not covered exactly once');
      assert.equal(await page.locator('.message-bubble-content').evaluate(n=>getComputedStyle(n).backgroundImage),'none','Dot native gradient remains');
      for(const bubble of await page.locator('.message-bubble').all())assert.equal(await bubble.evaluate(n=>getComputedStyle(n).padding),'0px','Dot bubble has duplicate padding');
      const roots=await page.locator('[data-takemi-dot-root],[data-takemi-dot-canvas],[data-takemi-dot-row]').evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).backgroundColor));
      assert.ok(roots.length>=5);assert.ok(roots.every(bg=>bg==='rgba(0, 0, 0, 0)'),'Dot canvas still opaque');
      const rows=await page.locator('[data-dot-message]').evaluateAll(nodes=>nodes.map(n=>({row:n.getBoundingClientRect().toJSON(),bubble:n.querySelector('.message-bubble-wrap').getBoundingClientRect().toJSON()})));
      assert.ok(rows.every(n=>n.bubble.x>=n.row.x&&n.bubble.right<=n.row.right+1),'Dot bubble overflow');
      await page.locator('a[href="#dot-link"]').click();assert.ok(page.url().endsWith('#dot-link'));
      await page.locator('#dot-action').evaluate(n=>n.addEventListener('click',()=>n.dataset.clicked='true'));
      await page.locator('#dot-action').click();assert.equal(await page.locator('#dot-action').getAttribute('data-clicked'),'true');
      assert.equal(await page.locator('#dot-action').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(19, 76, 96)','request button native status color lost');
      assert.equal(await page.locator('#dot-drop-overlay').evaluate(n=>getComputedStyle(n).backgroundColor),'rgba(8, 8, 8, 0.94)','drop overlay paint changed');
     }
     if(scene==='dot')assert.equal(await page.locator('.dot-native-route').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(22, 22, 22)','unknown Dot structure should remain native');
     if(width===1440&&lang==='zh-CN'&&!collapsed)await page.screenshot({path:path.join(out,id+'.png'),animations:'disabled'});
     if(await page.locator('textarea').count()){await page.locator('textarea').first().fill('input verified');assert.equal(await page.locator('textarea').first().inputValue(),'input verified');}
     const cleanup=await page.evaluate(()=>window.__CODEX_DREAM_SKIN_STATE__.cleanup());assert.equal(cleanup,true);
     if(scene==='work-home')assert.equal(await page.locator('.native-work-title h1:not([aria-hidden]) span').textContent(),'Original work title','pause failed to restore work title');
     assert.equal(await page.locator('[data-takemi-glass-owner],[data-takemi-glass-nested],[data-takemi-glass-inner],[data-takemi-dot-root],[data-takemi-dot-canvas],[data-takemi-dot-row],[data-takemi-settings-card],[data-takemi-settings-canvas],[data-takemi-settings-inner],[data-takemi-theme]').count(),0,'theme cleanup left paint markers');
    }finally{await page.close();}
   });
  }
  console.log('Completed '+platform);
 }));
}finally{
 await browser.close();const report={candidate:'integrated-Takemi',nativeMacOSVerified:false,total:results.length,passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results};
 fs.writeFileSync(path.join(out,process.env.TAKEMI_SCENE?'replay-report.json':'report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({total:report.total,passed:report.passed,failed:report.failed}));if(report.failed)process.exitCode=1;
}
