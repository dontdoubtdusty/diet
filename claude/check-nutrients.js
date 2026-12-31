// Nutrients check for Big Skinny 0.51.0+ (Catch Up M5): drives the app in headless Edge. A v7 save migrates to v8 (junk
// nutrients dropped, trackers off); the food editor saves protein, carbs and fat; logging copies them and servings scale
// them; Today's Nutrients card adds them up with each one's share of calories and says how many foods had data; editing
// the food updates logged days; recipes add up their parts; the added sugar and cholesterol trackers add boxes and
// rows with limits from the calorie target, go orange when over, and take own numbers; fits 320px; screenshots.
// Run: node diet/claude/check-nutrients.js <diet folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = process.argv[2], OUT = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9359, WEB = 8805;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

// Serve the app folder over http so localStorage behaves as on the real site
const srv = http.createServer((q, r) => { if (q.url.startsWith("/blank")) { r.writeHead(200, { "Content-Type": "text/html" }); r.end("<p>blank</p>"); return; } const f = path.join(APP, decodeURIComponent(q.url.split("?")[0]) === "/" ? "index.html" : decodeURIComponent(q.url.split("?")[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "text/plain" }); r.end(b); }); }).listen(WEB);

(async () => {
  const prof = fs.mkdtempSync(path.join(OUT, "prof-"));
  const ed = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "about:blank"]);
  // Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
  process.on("exit", () => { ed.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(x + "\n" + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
  const size = async w => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 1800, deviceScaleFactor: 1, mobile: true }); await sleep(300); };
  // Screenshot of just the Life Savers card
  const shot = async name => { const b = await ev(`(()=>{const c=CARD();c.scrollIntoView();const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: b.x - 8, y: b.y - 8, width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  const go = async () => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1500);
    for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app')`).catch(() => false)); i++) await sleep(250); };
  const put = async save => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/blank` }); await sleep(600); await ev(`localStorage.clear();localStorage.setItem('calorie-v1',${JSON.stringify(JSON.stringify(save))})`); await go(); };
  const toastText = () => ev(`document.querySelector('#toast span')?.textContent||''`);
  const shotOf = async (name, js) => { const b = await ev(`(()=>{const c=${js};c.scrollIntoView();const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: b.y - 8, width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const NUT = `document.querySelector('#app .card.nut')`;
  const nut = () => ev(`(()=>{const c=${NUT};if(!c)return null;return {tiles:[...c.querySelectorAll('.mac')].map(m=>m.querySelector('span').textContent+' '+m.querySelector('b').textContent+' '+m.querySelector('small').textContent),rows:[...c.querySelectorAll('.nrow')].map(r=>[...r.querySelector('.ntop').children].map(e=>e.textContent).join(' ').replace(/\\s+/g,' ').trim()+(r.querySelector('.nbar.ov')?' [over]':'')),note:[...c.querySelectorAll('p.mu')].map(p=>p.textContent).join(' | ')}})()`);
  const today = await (async () => { await go(); return ev(`tdy()`); })();

  // 1. A v7 save migrates to v8: trackers off, junk nutrients dropped, good ones rounded, the rest kept
  const pro = { sex: "f", born: "1985-06", ft: 5, inch: 6, lbs: 180, goal: 150, act: 1.2, pace: 1 };
  const v7 = { v: 7, set: { theme: "light", onboarded: 1, units: ["g", "tbsp"] }, prof: pro, wts: [{ id: "w1", d: today, lbs: 180 }],
    foods: [{ id: "f1", n: "Peanut butter", cal: 190, amt: 2, u: "tbsp", nu: { p: "7.04", c: 8, fat: 16, sg: "abc", ch: -3 } }, { id: "f2", n: "Bread", cal: 80, nu: [1, 2] }, { id: "f3", n: "Banana", cal: 105 }],
    days: { [today]: { b: [{ id: "i1", n: "Banana", cal: 105, q: 1, per: 105, fid: "f3" }], l: [], d: [], s: [], x: [] } } };
  await put(v7);
  const m = await ev(`({v:S.v,nut:JSON.stringify(S.set.nut),f1:JSON.stringify(S.foods.find(f=>f.id=='f1').nu),f2:'nu' in S.foods.find(f=>f.id=='f2'),unread:localStorage.getItem('calorie-v1-unreadable'),card:!!${NUT}})`);
  console.log("  migrated:", JSON.stringify(m));
  ok(m.v >= 8 && m.f1 === '{"p":7,"c":8,"fat":16}' && !m.f2 && m.unread === null, "v7 save migrates to v8: junk nutrients dropped, good ones kept and rounded");
  ok(m.nut === '{"sg":0,"sgp":"gen","sgo":25,"ch":0,"chp":"gen","sfo":13,"cho":200}', "trackers start off");
  ok(!m.card, "no Nutrients card while today's foods have none");

  // 2. The food editor saves protein, carbs and fat; a bad number is refused
  await ev(`goTab('foods')`); await sleep(250);
  await ev(`ACT.editFood({i:S.foods.findIndex(f=>f.id=='f3')})`); await sleep(200);
  const typeIn = async (sel, v) => ev(`(()=>{const i=document.querySelector('${sel}');i.value=${JSON.stringify(v)};i.dispatchEvent(new Event('input',{bubbles:true}))})()`);
  ok((await ev(`[...document.querySelectorAll('[data-nu]')].map(i=>i.dataset.nu).join()`)) === "p,c,fat", "editor shows Protein, Carbs, Fat boxes (trackers off)");
  await typeIn("[data-nu=p]", "1.3"); await typeIn("[data-nu=c]", "-2"); await ev(`ACT.feSave()`); await sleep(200);
  ok(/Carbs should be a number/.test(await ev(`document.querySelector('.sflash.err')?.textContent||''`)), "a negative number is refused with a message");
  await typeIn("[data-nu=c]", "27"); await typeIn("[data-nu=fat]", "0.4"); await shotOf("1-editor", `document.querySelector('.nug').closest('.card')`); await ev(`ACT.feSave()`); await sleep(250);
  const b = await ev(`({f:JSON.stringify(S.foods.find(f=>f.id=='f3').nu),x:JSON.stringify(S.days[tdy()].b[0].nu),t:document.querySelector('#toast span')?.textContent})`);
  console.log("  banana:", JSON.stringify(b));
  ok(b.f === '{"p":1.3,"c":27,"fat":0.4}' && b.x === b.f && /updated 1 logged/.test(b.t), "saved on the food and copied to today's logged banana");

  // 3. Logging copies nutrients; servings scale them; the card adds up and counts foods without data
  await ev(`(()=>{const f=S.foods.find(f=>f.id=='f1');logItem(tdy(),'l',f.n,f.cal*2,0,{...metaOf(f),fid:f.id,q:2,per:f.cal});logItem(tdy(),'s','Mystery bar',200,0,{});goTab('today')})()`); await sleep(300);
  let c = await nut(); console.log("  card:", JSON.stringify(c));
  // protein 1.3 + 14 = 15.3 -> 15 g; carbs 27 + 16 = 43; fat 0.4 + 32 = 32.4 -> 32; calories 15.3*4 + 43*4 + 32.4*9 = 524.8
  ok(c && c.tiles[0] === "Protein 15 g 12% of cal" && c.tiles[1] === "Carbs 43 g 33% of cal" && c.tiles[2] === "Fat 32 g 56% of cal", "tiles add up with servings and show each share of calories");
  ok(/From 2 of 3 foods today/.test(c.note) && c.rows.length === 0, "says 2 of 3 foods had data; no tracker rows while off");
  await shotOf("2-today", NUT);

  // 4. Recipes add up their linked parts; a one-off adds nothing
  await ev(`S.foods.unshift({id:'r1',n:'PB banana',cal:0,parts:[{fid:'f1',n:'Peanut butter',cal:190,q:1},{fid:'f3',n:'Banana',cal:105,q:2},{fid:'',n:'Honey',cal:60,q:1}]});syncRecipes();save()`);
  ok((await ev(`JSON.stringify(S.foods.find(f=>f.id=='r1').nu)`)) === '{"p":9.6,"c":62,"fat":16.8}', "recipe nutrients: peanut butter + 2 bananas, honey one-off adds none");

  // 5. Added sugar tracker: Settings switch, a box in the editor, a row on Today, over goes orange, own number
  await ev(`goTab('more')`); await sleep(250);
  await ev(`document.querySelector('input[data-a=nutOn][data-k=sg]').click()`); await sleep(200);
  ok((await ev(`S.set.nut.sg`)) === 1 && /Under \d+ g a day: 10%/.test(await ev(`document.querySelector('input[data-k=sg]').closest('.card').textContent`)), "sugar on: General shows a limit at 10% of calories");
  const lim = await ev(`nuLimits(tdy())`); console.log("  limits:", JSON.stringify(lim), "target", await ev(`dayTarget(tdy())`));
  ok(lim.sg === Math.round((await ev(`dayTarget(tdy())`)) * 0.1 / 4), "sugar limit = 10% of the target / 4");
  await ev(`ACT.nutPick({k:'sgp',v:'own'})`); await sleep(150);
  await ev(`(()=>{const i=document.querySelector('input[data-a=nutOwn][data-k=sgo]');i.value='12';i.dispatchEvent(new Event('change',{bubbles:true}))})()`); await sleep(150);
  ok((await ev(`nuLimits(tdy()).sg`)) === 12, "own sugar limit 12 g");
  await shotOf("3-settings-sugar", `document.querySelector('input[data-k=sg]').closest('.card')`);
  await ev(`(()=>{const f=S.foods.find(f=>f.id=='f1');f.nu.sg=9;syncLogged();save();goTab('today')})()`); await sleep(300);
  c = await nut(); console.log("  sugar:", JSON.stringify(c.rows));
  ok(c.rows[0] === "Added sugar 18 g over your 12 g [over]", "sugar row: 2 servings x 9 g = 18 g, over the 12 g limit, orange");

  // 6. Cholesterol tracker: three rows, General limits from the target, Doctor's numbers
  await ev(`S.set.nut.ch=1;S.set.nut.chp='gen';(()=>{const f=S.foods.find(f=>f.id=='f1');Object.assign(f.nu,{sf:3.3,ch:0,fb:1.6})})();syncLogged();save();R()`); await sleep(250);
  c = await nut(); console.log("  chol:", JSON.stringify(c.rows));
  const L = await ev(`nuLimits(tdy())`);
  ok(c.rows.length === 4 && c.rows[1] === `Saturated fat 7 g of ${L.sf} g` && c.rows[2] === "Cholesterol 0 mg of 300 mg" && c.rows[3] === `Fiber 3 g of ${L.fb} g goal`, "cholesterol on: saturated fat, cholesterol (300 mg), fiber goal");
  ok((await ev(`[...document.querySelectorAll('#app .card.nut p')].some(p=>/not medical advice/.test(p.textContent))`)), "the not-medical-advice line shows with a tracker on");
  await ev(`ACT.nutPick({k:'chp',v:'ldl'})`); ok((await ev(`nuLimits(tdy()).ch`)) === 200, "Lowering LDL: cholesterol 200 mg");
  await ev(`ACT.nutPick({k:'chp',v:'own'})`); await ev(`goTab('more')`); await sleep(200);
  await ev(`(()=>{const i=document.querySelector('input[data-a=nutOwn][data-k=sfo]');i.value='5';i.dispatchEvent(new Event('change',{bubbles:true}))})()`); await sleep(150);
  ok((await ev(`nuLimits(tdy()).sf`)) === 5, "Doctor's: own saturated fat 5 g");
  await ev(`(()=>{const i=document.querySelector('input[data-a=nutOwn][data-k=cho]');i.value='0';i.dispatchEvent(new Event('change',{bubbles:true}))})()`); await sleep(150);
  ok((await ev(`S.set.nut.cho`)) === 200 && /above 0/.test(await toastText()), "an own number of 0 is refused");
  await ev(`goTab('foods')`); await sleep(200); await ev(`ACT.editFood({i:S.foods.findIndex(f=>f.id=='f3')})`); await sleep(200);
  ok((await ev(`[...document.querySelectorAll('[data-nu]')].map(i=>i.dataset.nu).join()`)) === "p,c,fat,sg,sf,ch,fb", "editor shows all seven boxes with both trackers on");
  await shotOf("4-editor-all", `document.querySelector('.nug').closest('.card')`); await ev(`ACT.feCancel()`);

  // 7. Copy yesterday keeps nutrients
  await ev(`(()=>{const y=addDays(tdy(),-1);const f=S.foods.find(f=>f.id=='f1');logItem(y,'d',f.n,f.cal,0,{...metaOf(f),fid:f.id});D=tdy();ACT.copyY({m:'d'})})()`); await sleep(200);
  ok((await ev(`JSON.stringify(S.days[tdy()].d[0].nu)`)) === (await ev(`JSON.stringify(S.foods.find(f=>f.id=='f1').nu)`)), "Copy yesterday keeps the nutrients");

  // 8. 320px and dark
  await ev(`goTab('today')`); await size(320); await sleep(300);
  const f = await ev(`(()=>{const c=${NUT},r=c.getBoundingClientRect();return {right:r.right,sw:document.documentElement.scrollWidth,tiles:[...c.querySelectorAll('.mac b')].every(b=>b.scrollWidth<=b.clientWidth+1)}})()`);
  console.log("  320:", JSON.stringify(f));
  ok(f.right <= 320 && f.sw <= 320 && f.tiles, "Nutrients card fits 320px, tile numbers not cut off");
  await shotOf("5-today-320", NUT);
  await size(412); await ev(`S.set.theme='dark';R()`); await sleep(250); await shotOf("6-today-dark", NUT);
  await ev(`goTab('more')`); await sleep(200); await shotOf("7-settings-dark", `document.querySelector('input[data-k=sg]').closest('.card')`);

  console.log(fails ? `RESULT: ${fails} FAILED` : "RESULT: ALL PASS");
  ws.close(); ed.kill(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
