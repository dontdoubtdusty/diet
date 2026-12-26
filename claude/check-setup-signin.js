// Skipping setup by signing in (Big Skinny 0.56.0+): on a new phone the first setup question offers sign in and backup
// restore; Back returns to the questions; a synced copy or a backup file that is set up closes setup and lands on Today;
// the link is not there when setup is reopened from Settings; fits 320px; screenshots. sync.js is replaced by a stand-in.
// Run: node diet/claude/check-setup-signin.js [output folder for screenshots]
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http"), os = require("os");
const APP = path.resolve(__dirname, ".."), OUT = process.argv[2] || path.join(os.tmpdir(), "skinny-signin");
const EDGE = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(fs.existsSync);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".woff2": "font/woff2" };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let fails = 0, n = 0; const ok = (c, m, x) => { n++; console.log((c ? "PASS " : "FAIL ") + m + (c || x === undefined ? "" : "  got " + JSON.stringify(x))); if (!c) fails++; };
// The stand-in keeps the options the app gives sync, so the check can hand it a synced copy
const FAKE = `window.CloudSync={init:o=>{window.__sync=o},saved(){},signedIn:()=>false,view:()=>__sync.card('<form class="cs-f" data-cs-form><input name="email" type="email" placeholder="Email" aria-label="Email"><input name="pw" type="password" placeholder="Password" aria-label="Password"><div class="cs-row"><button class="btn">Sign in</button></div></form>')}`;
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(APP, u === "/" ? "index.html" : u);
  if (u === "/sync.js") { r.writeHead(200, { "Content-Type": "text/javascript" }); return r.end(FAKE); }
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(b); }); });

(async () => {
  await new Promise(r => srv.listen(0, r)); fs.mkdirSync(OUT, { recursive: true });
  const port = 9400 + Math.floor(Math.random() * 400), prof = fs.mkdtempSync(path.join(os.tmpdir(), "skinny-edge-")), url = `http://127.0.0.1:${srv.address().port}/`;
  const ed = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "--no-first-run", "about:blank"], { stdio: "ignore" });
  // Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
  process.on("exit", () => { ed.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });
  let t; for (let i = 0; i < 80 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === "page"); } catch {} if (!t) await sleep(250); }
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map(), errors = []; ws.onmessage = m => { const d = JSON.parse(m.data); if (wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(x + "\n" + (r.result.exceptionDetails.exception?.description || "")); return r.result.result.value; };
  const size = w => send("Emulation.setDeviceMetricsOverride", { width: w, height: 915, deviceScaleFactor: 2, mobile: true });
  const load = async () => { await send("Page.navigate", { url }); for (let i = 0; i < 40; i++) { await sleep(250); if (await ev(`document.readyState=='complete'&&typeof S=='object'&&!!S&&!!document.querySelector('#app .ob,#app .hero,#app section')`).catch(() => false)) break; } await sleep(200); };
  const fresh = async () => { await ev(`S=null;localStorage.clear()`).catch(() => {}); await send("Page.navigate", { url: "about:blank" }); await sleep(150); await send("Storage.clearDataForOrigin", { origin: url.slice(0, -1), storageTypes: "local_storage" }); await load(); };
  const shot = async name => { const r = await send("Page.captureScreenshot", { format: "png" }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const click = a => ev(`(()=>{const b=document.querySelector('#app [data-a=${a}]');if(!b)return 0;b.click();return 1})()`).then(async r => { await sleep(250); return r; });
  // A real tap: the browser only lets the app add a Back step after one
  const tap = async a => { const [x, y] = await ev(`(()=>{const r=document.querySelector('#app [data-a=${a}]').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`); for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); await sleep(400); };
  const text = () => ev(`[document.querySelector('#app').innerText,...[...document.querySelectorAll('#app textarea')].map(i=>i.value)].join(' ').replace(/\\s+/g,' ')`);   // food names sit in text boxes
  // A made-up log from another device, set up and with one food today
  const SAVE = `(()=>{const j=JSON.parse(JSON.stringify(S));Object.assign(j.prof,{sex:'f',born:'1990-06',ft:5,inch:6,lbs:180,goal:160,act:1.2,pace:1});j.set.onboarded=1;j.days[tdy()]={b:[{id:'z1',n:'Synced toast',cal:120}],l:[],d:[],s:[],x:[]};return j})()`;
  try {
    await send("Page.enable"); await send("Runtime.enable"); await size(412);
    await fresh();
    ok(/Welcome/.test(await text()), "a new phone starts on the setup questions"); await shot("1-first-question");
    ok(await ev(`(document.querySelector('#app [data-a=obSignIn]')?.getBoundingClientRect().height||0)>=48`), "the skip link is tall enough to tap");
    ok(await click("obSignIn"), "the first question offers to skip setup and sign in");
    ok(await ev(`!!document.querySelector('#app [data-cs-form]')&&!!document.querySelector('#app [data-a=pickFile]')`), "that screen has sign in and restore a backup"); await shot("2-sign-in");
    await size(320); await sleep(200); ok(await ev(`document.documentElement.scrollWidth<=innerWidth`), "it fits 320px"); await shot("3-sign-in-320");
    await size(412); await click("obSignBack"); ok(/Welcome! Let/.test(await text()), "Back returns to the first question");
    await tap("obSignIn"); ok(/Pick up where/.test(await text()), "a tap opens the sign-in screen"); await ev(`history.back()`); await sleep(500); ok(/Welcome! Let/.test(await text()), "the phone's Back button does too");
    await click("obSignIn"); await ev(`__sync.apply(${SAVE})`); await sleep(300);
    ok(await ev(`OB`) === -1 && /Synced toast/.test(await text()), "a synced copy closes setup and shows its log on Today"); await shot("4-today");
    ok(await ev(`JSON.parse(localStorage.getItem(LS)).days[tdy()].b[0].n`) === "Synced toast", "and it is saved on this phone");
    await ev(`ACT.obStart({})`); await sleep(300); ok(await ev(`OB==0&&!document.querySelector('#app [data-a=obSignIn]')`), "no sign-in link when setup is reopened from Settings");
    await fresh(); await click("obSignIn");
    await ev(`(async()=>{window.confirm=()=>true;const f=new File([JSON.stringify({app:LS,data:${SAVE}})],'b.json');ACT.importFile({},{files:[f],value:'x'});await new Promise(r=>setTimeout(r,600))})()`);
    ok(await ev(`OB`) === -1 && /Synced toast/.test(await text()), "a backup file closes setup too");
    ok(!errors.length, "no script errors", errors);
  } catch (e) { ok(false, "ran to the end", e.message.slice(0, 300)); }
  ws.close(); srv.close(); console.log(`Screenshots: ${OUT}\nVerdict: ${fails ? "FAIL" : "PASS"}, ${n - fails} of ${n} checks passed.`); process.exit(fails ? 1 : 0);
})();
