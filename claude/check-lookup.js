// Food lookup check for Big Skinny 0.52.0+ (Catch Up L3): drives the app in headless Edge with Open Food Facts and the
// camera faked, so it runs offline and the same every time. A v8 save migrates to v9 (barcodes tidied); Search online
// lists results, a pick shows what was found, Add saves it to My foods with its barcode and nutrients and logs it;
// Scan barcode reads a code from the (fake) camera; a barcode already in My foods logs with no lookup at all (works
// offline); Edit first and "not found" open the food editor with the barcode; a food with no serving logs by weight;
// typing the number works without a camera; a lookup failure says so; fits 320 px; screenshots.
// Run: node diet/claude/check-lookup.js <diet folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = path.resolve(process.argv[2] || path.join(__dirname, "..")), OUT = path.resolve(process.argv[3] || fs.mkdtempSync(path.join(require("os").tmpdir(), "lookup-")));
const EDGE = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(fs.existsSync);
const PORT = 9361, WEB = 8807;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m, got) => { console.log((c ? "PASS " : "FAIL ") + m + (c || got === undefined ? "" : "  got " + JSON.stringify(got))); if (!c) fails++; };

// Fake Open Food Facts answers, by barcode and by search words
const PB = { code: "041220917358", product_name: "Creamy Peanut Butter Spread", brands: ["xx:h-e-b"], serving_size: "2 tbsp (32 g)", serving_quantity: 32, serving_quantity_unit: "g",
  nutriments: { "energy-kcal_100g": 593.75, proteins_100g: 21.875, carbohydrates_100g: 21.875, fat_100g: 50, "saturated-fat_100g": 9.4, fiber_100g: 6.25 } };
const BAR = { code: "0722252100900", product_name: "Oat Bar", brands: "Clif, Other", serving_size: "1 bar (68 g)", serving_quantity: 68,
  nutriments: { "energy-kcal_serving": 250, "energy-kcal_100g": 368, proteins_serving: 9, carbohydrates_serving: 44, fat_serving: 5 } };
const NOSERV = { code: "20012345", product_name: "Loose Almonds", brands: "", nutriments: { "energy_100g": 2420, proteins_100g: 21 } };   // kJ only, no serving
const PRODUCTS = { "0041220917358": PB, "0722252100900": BAR, "20012345": NOSERV };
let offCalls = 0, offDown = false;
function offAnswer(url) {
  offCalls++;
  if (offDown) return null;
  const u = new URL(url);
  const m = /\/api\/v2\/product\/(\d+)\.json/.exec(u.pathname);
  if (m) { const p = PRODUCTS[m[1]]; return p ? { status: 200, body: { code: m[1], status: 1, product: p } } : { status: 404, body: { code: m[1], status: 0, status_verbose: "product not found" } }; }
  if (u.hostname === "search.openfoodfacts.org") {
    const q = (u.searchParams.get("q") || "").toLowerCase();
    const hits = q.includes("peanut") ? [PB, { code: "1", product_name: "No Calories Listed", nutriments: {} }, { ...PB, code: "0041220900001", product_name: "Crunchy Peanut Butter" }] : [];
    return { status: 200, body: { hits, count: hits.length } };
  }
  return { status: 404, body: {} };
}

// Serve the app folder over http so localStorage behaves as on the real site
const srv = http.createServer((q, r) => { if (q.url.startsWith("/blank")) { r.writeHead(200, { "Content-Type": "text/html" }); r.end("<p>blank</p>"); return; } const f = path.join(APP, decodeURIComponent(q.url.split("?")[0]) === "/" ? "index.html" : decodeURIComponent(q.url.split("?")[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "text/plain" }); r.end(b); }); }).listen(WEB);

// Before the app loads: a fake camera (a blank canvas stream) and a fake BarcodeDetector that "sees" window.__code
const FAKES = `
window.__code='';
class BarcodeDetector{static async getSupportedFormats(){return ['ean_13','ean_8','upc_a','upc_e','qr_code']}constructor(o){this.o=o}async detect(){return window.__code?[{rawValue:window.__code,format:'upc_a'}]:[]}}
if(!window.__noBD)window.BarcodeDetector=BarcodeDetector;
navigator.mediaDevices.getUserMedia=async()=>{const c=document.createElement('canvas');c.width=320;c.height=240;const x=c.getContext('2d');x.fillStyle='#888';x.fillRect(0,0,320,240);return c.captureStream(5)};`;

(async () => {
  const prof = fs.mkdtempSync(path.join(OUT, "prof-"));
  const ed = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "--autoplay-policy=no-user-gesture-required", "about:blank"]);
  // Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
  process.on("exit", () => { ed.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map();
  const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); return; }
    // Answer requests to Open Food Facts with the fakes (CORS headers as the real ones send)
    if (d.method === "Fetch.requestPaused") {
      const p = d.params, a = offAnswer(p.request.url);
      if (!a) { send("Fetch.failRequest", { requestId: p.requestId, errorReason: "InternetDisconnected" }); return; }
      send("Fetch.fulfillRequest", { requestId: p.requestId, responseCode: a.status, responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }], body: Buffer.from(JSON.stringify(a.body)).toString("base64") });
    } };
  const ev = async x => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(x + "\n" + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
  const size = async w => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 1400, deviceScaleFactor: 1, mobile: true }); await sleep(300); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  await send("Fetch.enable", { patterns: [{ urlPattern: "*openfoodfacts.org*" }] });
  await send("Page.addScriptToEvaluateOnNewDocument", { source: FAKES });
  const go = async () => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1500);
    for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app')`).catch(() => false)); i++) await sleep(250); };
  const put = async save => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/blank` }); await sleep(600); await ev(`localStorage.clear();localStorage.setItem('calorie-v1',${JSON.stringify(JSON.stringify(save))})`); await go(); };
  const shot = async (name, js) => { const b = await ev(`(()=>{const c=${js};c.scrollIntoView();const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: Math.max(0, b.y - 8), width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const until = async (js, ms = 4000) => { for (let t = 0; t < ms; t += 100) { if (await ev(js).catch(() => false)) return true; await sleep(100); } return false; };
  const today = await (async () => { await go(); return ev(`tdy()`); })();

  // 1. A v8 save migrates to v9: a 12-digit barcode gets its leading 0, junk is dropped, the rest is untouched
  const pro = { sex: "f", born: "1985-06", ft: 5, inch: 6, lbs: 180, goal: 150, act: 1.2, pace: 1 };
  const v8 = { v: 8, set: { theme: "light", onboarded: 1, units: ["g", "tbsp"], nut: { sg: 0, sgp: "gen", sgo: 25, ch: 0, chp: "gen", sfo: 13, cho: 200 } }, prof: pro, wts: [{ id: "w1", d: today, lbs: 180 }],
    foods: [{ id: "f1", n: "Banana", cal: 105, bc: "736211000011x" }, { id: "f2", n: "Junk", cal: 1, bc: "abc" }, { id: "f3", n: "Egg", cal: 72 }],
    days: { [today]: { b: [], l: [], d: [], s: [], x: [] } } };
  await put(v8);
  const m = await ev(`({v:S.v,f1:S.foods.find(f=>f.id=='f1').bc,f2:'bc' in S.foods.find(f=>f.id=='f2'),f3:'bc' in S.foods.find(f=>f.id=='f3')})`);
  ok(m.v === 9 && m.f1 === "0736211000011" && !m.f2 && !m.f3, "v8 save migrates to v9: barcode tidied, junk barcode dropped", m);

  // 2. The Add tab has Scan barcode and Search online; searching with an empty box asks for words
  await ev(`openAdd('l')`); await sleep(300);
  ok(await ev(`!!document.querySelector('[data-a=lkScan]')&&!!document.querySelector('[data-a=lkSearch]')`), "Add tab shows Scan barcode and Search online");
  await ev(`document.querySelector('[data-a=lkSearch]').click()`); await sleep(200);
  ok(/Type a food name first/.test(await ev(`document.querySelector('.sflash').textContent`)), "Search online with an empty box asks for a name");
  await shot("1-add-buttons", `document.querySelector('[data-a=addF]').closest('.card')`);

  // 3. Search: results without calories are left out; a pick shows the food; Add saves and logs it
  await ev(`document.getElementById('fn').value='peanut butter';document.getElementById('fn').dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('[data-a=lkSearch]').click()`);
  await until(`LK&&LK.st=='list'`);
  const list = await ev(`[...document.querySelectorAll('[data-a=lkPick]')].map(b=>b.textContent)`);
  ok(list.length === 2 && /Creamy Peanut Butter Spread/.test(list[0]) && /H-E-B/.test(list[0]) && /2 tbsp/.test(list[0]) && /190 cal/.test(list[0]), "search lists 2 results (no-calorie one left out), with brand, serving and calories", list);
  await shot("2-results", `document.querySelector('.lkl').closest('.card')`);
  await ev(`document.querySelector('[data-a=lkPick][data-i="0"]').click()`); await sleep(200);
  const found = await ev(`document.querySelector('.lkf').textContent.replace(/\\s+/g,' ')`);
  ok(/190 cal per 2 tbsp/.test(found) && /Protein 7 g/.test(found) && /Fat 16 g/.test(found), "found panel: 190 cal per 2 tbsp, protein and fat per serving", found);
  await shot("3-found", `document.querySelector('.lkf').closest('.card')`);
  await ev(`document.querySelector('[data-a=lkAdd]').click()`); await sleep(300);
  const added = await ev(`(()=>{const f=S.foods.find(f=>f.bc=='0041220917358'),x=S.days[tdy()].l[0];return {f:f&&{n:f.n,br:f.br,cal:f.cal,amt:f.amt,u:f.u,nu:f.nu},x:x&&{n:x.n,cal:x.cal,fid:x.fid==(f&&f.id),nu:x.nu},lk:LK}})()`);
  ok(added.f && added.f.n === "Creamy Peanut Butter Spread" && added.f.br === "H-E-B" && added.f.cal === 190 && added.f.amt === 2 && added.f.u === "tbsp", "Add saved it to My foods with its barcode, brand and kitchen serving", added.f);
  ok(added.f && JSON.stringify(added.f.nu) === '{"p":7,"c":7,"fat":16,"sf":3,"fb":2}', "nutrients per serving from per-100 g values (sugar left out: only total sugar)", added.f && added.f.nu);
  ok(added.x && added.x.cal === 190 && added.x.fid && added.x.nu && added.x.nu.p === 7 && !added.lk, "and logged it to Lunch, linked, with nutrients", added.x);

  // 4. Scan: the fake camera reads the same barcode (12-digit UPC): found in My foods, logged with no lookup
  offCalls = 0; offDown = true;   // the internet is "down" too: a known barcode must not need it
  await ev(`openAdd('s')`); await sleep(200);
  await ev(`window.__code='041220917358';document.querySelector('[data-a=lkScan]').click()`);
  const gone = await until(`!document.getElementById('scan')`);
  await sleep(300);
  const snack = await ev(`(()=>{const x=S.days[tdy()].s[0];return x&&{n:x.n,cal:x.cal}})()`);
  ok(gone && snack && snack.n === "Creamy Peanut Butter Spread" && snack.cal === 190 && offCalls === 0, "a scanned barcode already in My foods logs straight away, offline, no lookup", { gone, snack, offCalls });
  ok(await ev(`!(document.querySelector('video')?.srcObject)`), "the camera is turned off after a scan");

  // 5. Scan a new barcode: found -> Edit first opens the food editor with the barcode; saving keeps it
  offDown = false;
  await ev(`openAdd('b')`); await sleep(200);
  await ev(`window.__code='0722252100900';document.querySelector('[data-a=lkScan]').click()`);
  await until(`LK&&LK.st=='found'`);
  await shot("4-found-scan", `document.querySelector('.lkf').closest('.card')`);
  ok(await ev(`/250 cal per 1 bar/.test(document.querySelector('.lkf').textContent)&&/Clif/.test(document.querySelector('.lkf').textContent)`), "scanned bar: label's own per-serving calories, first brand");
  await ev(`document.querySelector('[data-a=lkEdit]').click()`); await sleep(300);
  const fe = await ev(`({t:T,fe:FE&&{n:FE.n,cal:FE.cal,bc:FE.bc},line:/Barcode 0722252100900/.test(document.getElementById('app').textContent)})`);
  ok(fe.t === "foods" && fe.fe && fe.fe.n === "Oat Bar" && fe.fe.cal === 250 && fe.fe.bc === "0722252100900" && fe.line, "Edit first opens My foods' editor with the values and the barcode", fe);
  await ev(`document.getElementById('fec').value='240';document.getElementById('fec').dispatchEvent(new Event('input',{bubbles:true}));ACT.feSave()`); await sleep(300);
  ok(await ev(`(()=>{const f=S.foods.find(f=>f.n=='Oat Bar');return !!f&&f.cal==240&&f.bc=='0722252100900'})()`), "saving the edited food keeps the barcode and the change");

  // 6. A barcode Open Food Facts doesn't know: say so, then the editor opens with the barcode
  await ev(`openAdd('b')`); await sleep(200);
  await ev(`window.__code='5000000000017';document.querySelector('[data-a=lkScan]').click()`);
  await until(`LK&&LK.st=='none'`);
  ok(/isn’t in Open Food Facts yet/.test(await ev(`document.getElementById('app').textContent`)), "unknown barcode: says it isn't in Open Food Facts");
  await ev(`document.querySelector('[data-a=lkNew]').click()`); await sleep(300);
  ok(await ev(`T=='foods'&&FE&&FE.bc=='5000000000017'`), "Enter it from the label opens the editor with that barcode");
  await ev(`goTab('today')`); await sleep(200);

  // 7. No serving on the label: one serving is 100 g, kJ turned into calories, and adding opens the weigh panel
  await ev(`openAdd('d')`); await sleep(200);
  await ev(`window.__code='20012345';document.querySelector('[data-a=lkScan]').click()`);
  await until(`LK&&LK.st=='found'`);
  ok(await ev(`LK.f.amt==100&&LK.f.u=='g'&&LK.f.cal==578`), "no serving: 100 g, 2420 kJ = 578 cal", await ev(`LK.f`));
  await ev(`document.querySelector('[data-a=lkAdd]').click()`); await sleep(300);
  ok(await ev(`!!WG&&WG.n=='Loose Almonds'&&!!document.getElementById('wgw')`), "a food measured in g opens the weigh panel after Add");
  await ev(`ACT.wgCancel()`);

  // 8. A lookup that can't reach the internet says so and goes back cleanly
  offDown = true;
  await ev(`openAdd('d')`); await sleep(200);
  await ev(`window.__code='0099999999999';document.querySelector('[data-a=lkScan]').click()`);
  await until(`LK&&LK.st=='err'`);
  ok(/Couldn’t reach Open Food Facts|No connection/.test(await ev(`document.querySelector('.lkm').textContent`)), "a failed lookup says so");
  await ev(`document.querySelector('[data-a=lkCancel]').click()`); await sleep(200);
  ok(await ev(`!LK&&!!document.getElementById('fn')`), "Cancel goes back to the food form");
  offDown = false;

  // 9. No BarcodeDetector (most desktop browsers): the scanner asks for the number, and typing it works
  await send("Page.addScriptToEvaluateOnNewDocument", { source: "window.__noBD=1;delete window.BarcodeDetector" });
  await go(); await ev(`delete window.BarcodeDetector`); await ev(`openAdd('l')`); await sleep(200);
  await ev(`document.querySelector('[data-a=lkScan]').click()`); await sleep(400);
  ok(/can’t read barcodes with the camera/.test(await ev(`document.getElementById('scm').textContent`)), "without BarcodeDetector the scanner says to type the number");
  await size(320); await sleep(200);
  const r = await send("Page.captureScreenshot", { format: "png" }); fs.writeFileSync(path.join(OUT, "5-scanner-320.png"), Buffer.from(r.result.data, "base64"));
  ok(await ev(`(()=>{const p=document.querySelector('#scan .scp');return p.scrollWidth<=p.clientWidth+1&&[...document.querySelectorAll('#scan button,#scan input')].every(e=>e.getBoundingClientRect().height>=48)})()`), "scanner fits 320 px, controls at least 48 px tall");
  await ev(`document.getElementById('scn').value='abc';ACT.scGo()`); await sleep(150);
  ok(/isn’t a barcode number/.test(await ev(`document.getElementById('scm').textContent`)) && await ev(`!!document.getElementById('scan')`), "a non-number is refused in place");
  await ev(`document.getElementById('scn').value='0722 2521 00900';ACT.scGo()`);
  await until(`!document.getElementById('scan')&&!LK&&S.days[tdy()].l.length>=2`);
  ok(await ev(`S.days[tdy()].l.some(x=>x.n=='Oat Bar')`), "a typed barcode already in My foods logs it");
  await ev(`openAdd('l')`); await sleep(200);
  ok(await ev(`(()=>{const c=document.querySelector('[data-a=addF]').closest('.card');return c.scrollWidth<=c.clientWidth+1})()`), "Add tab with the lookup buttons fits 320 px");
  await shot("6-add-320", `document.querySelector('[data-a=addF]').closest('.card')`);

  console.log(fails ? `FAIL: ${fails} check(s) failed` : "PASS: food lookup");
  console.log("Screenshots: " + OUT);
  ws.close(); ed.kill(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
