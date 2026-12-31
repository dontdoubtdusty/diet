// Suggested target from your results in Big Skinny 0.53.0+ (Catch Up M6): drives the app in headless Edge with three
// weeks of made-up logs. Waits until 14 days are logged and weigh-ins span 14 days; works out what the body burns
// (average net calories + the weight trend x 3,500) and suggests a target at your pace; Use it changes the target
// (and today's), with undo; Not now hides it for a week; Back to the estimate; odd data shows nothing; the Suite's
// copy of the target rule gives the same number; fits 320px; screenshots.
// Run: node diet/claude/check-suggest.js <diet folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http"), vm = require("vm");
const APP = process.argv[2], OUT = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9363, WEB = 8809;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m, x) => { console.log((c ? "PASS " : "FAIL ") + m + (c || x === undefined ? "" : "  got " + JSON.stringify(x))); if (!c) fails++; };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(APP, u === "/" ? "index.html" : u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "text/plain" }); r.end(b); }); }).listen(WEB);

// Made-up history: days -21..-1, food on `logged` of them (1,800 cal; 3 of them also 300 cal of exercise, so 1,500 net),
// weigh-ins on days -21, -14, -7 and today losing exactly 0.5 lb a week (181.5 -> 180). Average net 1,750, so the body
// burns 1,750 + 0.5/7 x 3,500 = 2,000 a day.
const SETUP = (logged, cal = 1800) => `(()=>{const T0=tdy();S.days={};S.wts=[];delete S.prof.adj;S.set.sugNo='';
 Object.assign(S.prof,{sex:'f',born:'1990-06',ft:5,inch:6,lbs:180,goal:160,act:1.2,pace:1});S.set.onboarded=1;
 for(let i=1;i<=${logged};i++){const d=addDays(T0,-i);S.days[d]={b:[{id:uid('x'),n:'Food',cal:${cal}}],l:[],d:[],s:[],x:i<=3?[{id:uid('x'),n:'Walk',h:1,lvl:1,w:180,cal:300}]:[]}}
 [[-21,181.5],[-14,181],[-7,180.5],[0,180]].forEach(([n,l])=>S.wts.push({id:uid('w'),d:addDays(T0,n),lbs:l}));wSync();save();R();return 1})()`;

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
  const size = async w => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 1400, deviceScaleFactor: 1, mobile: true }); await sleep(300); };
  const CARD = `[...document.querySelectorAll('#app section.card')].find(c=>c.querySelector('.sec')?.textContent=='Suggested target')`;
  const cardText = () => ev(`(${CARD})?.textContent.replace(/\\s+/g,' ').trim()||''`);
  const shot = async name => { const b = await ev(`(()=>{const c=${CARD};c.scrollIntoView();const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: Math.max(0, b.y - 8), width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const click = a => ev(`document.querySelector('#app [data-a=${a}]').click()`).then(() => sleep(200));
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1500);
  for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app')`).catch(() => false)); i++) await sleep(250);
  await ev(`S.set.theme='light';OB=-1;goTab('goal')`); await sleep(300);

  // 1. Not enough yet: says how far along
  await ev(SETUP(10)); await sleep(200);
  const w = await cardText();
  ok(/10 of 14 days logged/.test(w) && !/Use /.test(w), "10 days logged: waits and says 10 of 14", w);

  // 2. Enough: the numbers
  await ev(SETUP(18)); await sleep(200);
  const est = await ev(`target(null,0).tdee`), adj = Math.round((2000 - est) / 10) * 10, sug = Math.round(Math.max(est + adj - 500, 1200) / 10) * 10, cur = await ev(`target().t`);
  const fmt = n => Math.round(n).toLocaleString("en-US");
  const t = await cardText();
  console.log("  card:", t);
  ok(/ate about 1,750 a day \(18 days logged, 4 weigh-ins\)/.test(t), "average net calories on logged days only (exercise taken off)");
  ok(/you lost 0\.5 lb a week/.test(t) && /burns about 2,000 a day; the estimate says/.test(t), "the weight trend and what the body burns");
  ok(t.includes(`eat about ${fmt(sug)} a day instead of ${fmt(cur)}`) && t.includes(`Use ${fmt(sug)}`), `suggests ${sug} (estimate ${Math.round(est)}, now ${cur})`);
  ok((await ev(`target().t`)) === cur && (await ev(`S.prof.adj`)) == null, "showing the suggestion changes nothing");
  await shot("1-suggest");

  // 3. Use it: the target and today's target follow; undo puts it back
  await click("sugUse");
  ok((await ev(`S.prof.adj`)) === adj && (await ev(`target().t`)) === sug && (await ev(`dayTarget(tdy())`)) === sug, "Use: target and today's target are now " + sug);
  ok((await ev(`JSON.parse(localStorage.getItem('calorie-v1')||'{}').prof?.adj`)) === adj || (await ev(`(flush(),JSON.parse(localStorage.getItem('calorie-v1')).prof.adj)`)) === adj, "the adjustment is saved");
  const after = await cardText();
  ok(/already fits your results/.test(after) && /Back to the estimate/.test(after), "after Use: fits, with a way back", after);
  ok(/Maintenance \(from your results\)/.test(await ev(`document.querySelector('#app').textContent`)), "Maintenance says it comes from your results");
  await shot("2-using");
  await ev(`document.querySelector('#toast button')?.click()`); await sleep(200);
  ok((await ev(`S.prof.adj`)) == null && (await ev(`target().t`)) === cur, "Undo puts the old target back");

  // 4. Back to the estimate
  await click("sugUse"); await click("sugReset");
  ok((await ev(`S.prof.adj`)) == null && (await ev(`target().t`)) === cur, "Back to the estimate removes the adjustment");

  // 5. Not now: hidden for a week, then back
  await click("sugNo");
  ok((await cardText()) === "", "Not now hides the card");
  await ev(`S.set.sugNo=addDays(tdy(),-7);R()`); await sleep(150);
  ok(/Use /.test(await cardText()), "a week later it asks again");

  // 6. Odd data (300 cal a day logged) gives no suggestion
  await ev(SETUP(18, 300)); await sleep(200);
  ok(!/Use /.test(await cardText()), "odd results (body would burn under 1,000) suggest nothing");

  // 7. The Suite's copy of the rule matches, with and without the adjustment
  const suite = fs.readFileSync(path.join(APP, "..", "suite", "index.html"), "utf8");
  const src = /function dietTarget\(p,act\)\{[\s\S]*?\n \}?[^\n]*return r10\(Math\.max\([^\n]*\}\n/.exec(suite);
  if (!src) ok(false, "found the Suite's dietTarget");
  else {
    const ctx = { num: v => +v || 0, Date, Math }; vm.runInNewContext(src[0], ctx);
    await ev(SETUP(18)); await sleep(100);
    const p0 = await ev(`S.prof`);
    ok(ctx.dietTarget(p0, 0) === (await ev(`target().t`)), "the Suite's target matches with no adjustment");
    await click("sugUse");
    const p1 = await ev(`S.prof`);
    ok(ctx.dietTarget(p1, 0) === (await ev(`target().t`)), "the Suite's target matches after Use: " + ctx.dietTarget(p1, 0));
    ok(ctx.dietTarget(p1, 1.55) === (await ev(`target(1.55).t`)), "and on a busier day");
  }

  // 8. Fits 320px; dark
  await ev(SETUP(18)); await size(320); await ev(`R()`); await sleep(200);
  const f = await ev(`(()=>{const c=${CARD},r=c.getBoundingClientRect(),b=[...c.querySelectorAll('button')].map(x=>x.getBoundingClientRect());return {sw:document.documentElement.scrollWidth,right:r.right,bR:Math.max(...b.map(x=>x.right)),bH:Math.min(...b.map(x=>x.height))}})()`);
  console.log("  320:", JSON.stringify(f));
  ok(f.sw <= 320 && f.right <= 320 && f.bR <= 320 && f.bH >= 44, "fits 320px, buttons 44 px+");
  await shot("3-suggest-320");
  await size(412); await ev(`S.set.theme='dark';R()`); await sleep(200); await shot("4-suggest-dark");

  console.log(fails ? `RESULT: ${fails} FAILED` : "RESULT: ALL PASS");
  ws.close(); ed.kill(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
