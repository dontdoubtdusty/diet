// Catch Up small lines in Big Skinny 0.55.0+: S3 log CSV, S4 welcome back, S23 name boxes sized by CSS, S2 snapshot.
// With --bench it instead times 210 redraws of Today with 31 foods logged (CPU 4x slower): full ones and taps, average and worst.
// Run: node diet/claude/check-small.js <diet folder> <empty output folder for screenshots> [--bench]
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = process.argv[2], OUT = process.argv[3], BENCH = process.argv.includes("--bench");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9363, WEB = 8809;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

// Serve the app folder over http so localStorage behaves as on the real site
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(APP, u === "/" ? "index.html" : u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(b); }); });

// A finished setup and a day of 31 foods (some with long names and nutrients), exercise and two weigh-ins
const SETUP = `(()=>{const t=tdy();S.prof=Object.assign(BLANK(),{sex:'f',born:'1990-01',ft:5,inch:6,lbs:170,goal:150,act:1.2,pace:1});S.set.onboarded=1;OB=-1;S.set.theme='light';S.set.lastBk=Date.now();
 S.days={};const names=['Egg','Toast with butter and a thin layer of strawberry jam from the farmers market','Coffee','Greek yogurt, plain nonfat','Banana'];
 for(let i=0;i<31;i++)logItem(t,MEALS[i%4].k,names[i%5]+' '+i,100+i,1,{q:i%3?1:2,per:(100+i)/(i%3?1:2),nu:i%2?{p:10,c:20,fat:5}:null});
 logItem(addDays(t,-1),'b','Oatmeal',166,1,{});logX(t,'Walking',0.5,1);S.wts=[{id:'w1',d:addDays(t,-1),lbs:170},{id:'w2',d:t,lbs:169.5}];D=t;T='today';save();R()})()`;

(async () => {
  await new Promise(r => srv.listen(WEB, r));
  fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(OUT, "prof-"));
  const ed = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "about:blank"]);
  // Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
  process.on("exit", () => { ed.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(x.slice(0, 200) + "\n" + JSON.stringify(r.result.exceptionDetails).slice(0, 600)); return r.result.result.value; };
  const size = async w => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 1800, deviceScaleFactor: 1, mobile: true }); await sleep(300); };
  const card = t => `[...document.querySelectorAll('#app .card')].find(c=>c.querySelector('h3,h2')?.textContent.startsWith(${JSON.stringify(t)}))`;
  const shot = async (t, name) => { const b = await ev(`(()=>{const c=${card(t)};if(!c)return null;scrollTo(0,0);const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    if (!b) { ok(false, "card for screenshot: " + t); return; }
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: b.y - 8, width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const open = async () => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1200);
    for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app *')`).catch(() => false)); i++) await sleep(250); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  await open();
  await ev(SETUP);

  if (BENCH) {
    // 60 full redraws of Today (each draws every card from scratch), CPU 4x slower
    await send("Emulation.setCPUThrottlingRate", { rate: 4 }); await sleep(300);
    // full: every card drawn from scratch (opening the tab); tap: one food's servings change, then the usual redraw (the diff)
    for (const [name, step] of [["full (open the tab)", "RK='';"], ["tap (servings change)", "it.q=1+(i%3);it.cal=Math.round(it.per*it.q);"]]) {
      const t = await ev(`(()=>{const it=S.days[tdy()].b[0],L=[];for(let i=0;i<220;i++){${step}const a=performance.now();R();document.body.offsetHeight;L.push(performance.now()-a)}const x=L.slice(10).sort((a,b)=>a-b);return {avg:x.reduce((s,v)=>s+v,0)/x.length,med:x[x.length>>1],p90:x[Math.floor(x.length*.9)],worst:x[x.length-1]}})()`);
      console.log(`Redraw of Today, 31 foods, CPU 4x, ${name}: average ${t.avg.toFixed(1)} ms, median ${t.med.toFixed(1)} ms, 90th ${t.p90.toFixed(1)} ms, worst ${t.worst.toFixed(1)} ms`);
    }
    await send("Emulation.setCPUThrottlingRate", { rate: 1 });
    ws.close(); ed.kill(); srv.close(); process.exit(0);
  }

  // S23: name boxes fit their text without script measuring
  ok(await ev(`FSZ===true`), "this browser sizes the boxes itself (field-sizing supported)");
  const hs = await ev(`(()=>{const L=[...document.querySelectorAll('textarea.nm')];const long=L.find(x=>x.value.startsWith('Toast')),short=L.find(x=>x.value.startsWith('Egg'));return [long.offsetHeight,short.offsetHeight,long.scrollHeight<=long.clientHeight+1,long.style.height]})()`);
  ok(hs[0] > hs[1] * 1.5 && hs[2], "a long name grows its box to show every line, a short one stays one line: " + hs.slice(0, 2));
  ok(hs[3] === "", "no height set by script");
  // field-sizing also sizes the width to the text: no name box may get narrower than before S23 (35% of the card at 412 px)
  const nw = await ev(`[...document.querySelectorAll('#app textarea.nm')].map(x=>x.offsetWidth/x.closest('.card').clientWidth).reduce((a,b)=>Math.min(a,b),1)`);
  ok(nw > 0.3, "name boxes keep the row width at 412 px (35% before S23) (narrowest is " + Math.round(nw * 100) + "% of the card)");
  await ev(`(()=>{const x=[...document.querySelectorAll('textarea.nm')].find(x=>x.value.startsWith('Egg'));x.value='Egg with a much longer name that now needs to wrap onto a second and maybe a third line';x.dispatchEvent(new Event('input',{bubbles:true}))})()`);
  ok(await ev(`(()=>{const x=[...document.querySelectorAll('textarea.nm')].find(x=>x.value.startsWith('Egg with'));return x.offsetHeight>40&&x.scrollHeight<=x.clientHeight+1})()`), "typing a longer name grows the box as you type");
  await size(320); await shot("Breakfast", "names-320"); await size(412);

  // S3: the log as rows
  const rows = await ev(`logRows()`), head = await ev(`csvHead()`);
  ok(rows.length === 35, "rows: 32 foods + 1 exercise + 2 weigh-ins = 35: " + rows.length);
  ok(rows.every((r, i) => i === 0 || rows[i - 1][0] <= r[0]), "rows run oldest first");
  ok(head.length === rows[0].length && head[6] === "Protein (g)" && head[head.length - 1] === "Weight (lb)", "header matches the rows: " + head.join("|"));
  const two = await ev(`logRows().find(r=>r[2]=='Greek yogurt, plain nonfat 3')`);
  ok(two && two[4] === 2 && two[6] === 20, "a 2-serving food with 10 g protein each says 2 servings and 20 g: " + JSON.stringify(two));
  const ex = await ev(`logRows().find(r=>r[1]=='Exercise')`);
  ok(ex && ex[5] < 0 && ex[ex.length - 2] === 30, "exercise row: calories negative, 30 minutes: " + JSON.stringify(ex));
  ok(/Download log \(CSV\)/.test(await ev(`(T='more',R(),document.getElementById('app').textContent)`)), "Settings has Download log (CSV)");
  await ev(`T='today';R()`);

  // S2: snapshot of Today
  await sleep(900);
  ok(await ev(`(()=>{const q=JSON.parse(localStorage.getItem('calorie-v1-snap')||'null');return !!q&&q.v==document.querySelector('.ver').textContent&&q.h.app.includes('Breakfast')})()`), "Today snapshot saved with this version");
  await ev(`D=addDays(tdy(),-1);R()`); await sleep(900);
  ok(await ev(`JSON.parse(localStorage.getItem('calorie-v1-snap')).h.app.includes('Egg 0')`), "looking at yesterday does not overwrite the Today snapshot");
  await ev(`D=tdy();R()`);

  // S4: welcome back
  await ev(`flush();localStorage.setItem('calorie-v1-seen',String(Date.now()-9*864e5))`);
  await open();
  const wb = await ev(`${card("Welcome back")}?.textContent||''`);
  ok(/It's been 9 days\. Days you didn't log are left out of your averages/.test(wb), "9 days away: the calm card: " + wb.slice(0, 90));
  await size(320); await shot("Welcome back", "welcome-back-320"); await size(412);
  await ev(`document.querySelector('[data-a=awayOff]').click()`);
  ok(!(await ev(`!!${card("Welcome back")}`)), "Start from today closes it");
  await open();
  ok(!(await ev(`!!${card("Welcome back")}`)), "opening again: no card");
  await ev(`localStorage.setItem('calorie-v1-seen',String(Date.now()-3*864e5))`); await open();
  ok(!(await ev(`!!${card("Welcome back")}`)), "3 days away: no card");

  // Nothing wider than the screen at 320 px
  // 0.55.2 redraw shortcut: parts that are already the same are skipped, but a field's typed text and a changed number still follow the data
  await ev(`(document.activeElement&&document.activeElement.blur(),T='today',R())`);
  const keep = await ev(`(()=>{const x=[...document.querySelectorAll('#app textarea.nm')].find(x=>x.value.startsWith('Coffee 2'));x.value='typed but not saved';R();
    const card=()=>[...document.querySelectorAll('#app .card')].find(c=>c.textContent.startsWith('Breakfast')).textContent,was=card(),it=S.days[tdy()].b[0];it.q=7;it.cal=Math.round(it.per*7);R();
    return [x.isConnected?x.value:'(replaced)',card()!==was&&/servings/.test(card())]})()`);
  ok(keep[0] === "Coffee 2", "a name box with unsaved text goes back to the saved name on redraw: " + keep[0]);
  ok(keep[1], "a changed serving count changes the meal total after a redraw");

  await size(320);
  for (const t of ["today", "week", "foods", "goal", "more"]) { await ev(`T='${t}';R()`); await sleep(100);
    const w = await ev(`document.documentElement.scrollWidth`); ok(w <= 320, `${t}: no sideways scroll at 320 px (${w})`); }

  ws.close(); ed.kill(); srv.close();
  console.log(fails ? `Verdict: FAIL (${fails})` : "Verdict: ALL PASS");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.log("Verdict: FAIL " + e.message); process.exit(1); });
