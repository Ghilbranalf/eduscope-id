const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const { chromium } = require("playwright-core");
const source = require("../raw_data/bps_sekolah_2024_2025_38_provinsi.json");
const url = pathToFileURL(resolve(__dirname, "../index.html")).href;
const errors = [];
const fmt = (n) => n.toLocaleString("id-ID");

async function check(browser, touch) {
  const p = await browser.newPage({
    viewport: touch ? { width: 390, height: 844 } : { width: 1366, height: 768 },
    isMobile: touch, hasTouch: touch, reducedMotion: touch ? "reduce" : "no-preference"
  });
  p.on("pageerror", (e) => errors.push(e.stack));
  p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await p.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  assert.deepEqual(await p.evaluate(() => dataSekolah), source);
  const select = (id, value) => p.selectOption("#" + id, value);
  const press = (selector) => touch ? p.tap(selector) : p.click(selector);
  if (!touch) {
    await p.waitForFunction(() => document.querySelector("#kpiTotalMurid").textContent === "44.568.526");
    await select("filterPulau", "Jawa");
    await select("filterJenjang", "smk");
    await p.waitForFunction(() => document.querySelector("#kpiTotalMurid").textContent === "3.210.265");
    await press("#resetFilter");
    await p.waitForFunction(() => document.querySelector("#kpiTotalSekolah").textContent === "221.132");
  }
  for (const width of touch ? [320, 360, 390] : [768, 1024, 1366]) {
    await p.setViewportSize({ width, height: 844 });
    await p.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
      [...document.querySelectorAll("canvas,.chart-card,.filter-bar,.kpi-card")].every((e) =>
        e.offsetWidth > 0 && e.getBoundingClientRect().right <= innerWidth + 1)), "Lebar " + width);
  }
  if (touch) {
    for (const island of ["", ...new Set(source.map((d) => d.pulau))]) {
      await select("filterPulau", island);
      for (const level of ["", "sd", "smp", "sma", "smk"]) {
        await select("filterJenjang", level);
        const rows = source.filter((r) => !island || r.pulau === island).map((r) => {
          const d = level ? r.detail[level] : r;
          return { ...d, name: r.wilayah, count: d.negeri + d.swasta };
        }).sort((a, b) => b.count - a.count);
        const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
        const values = await p.evaluate(() => ({
          cards: [...document.querySelectorAll(".kpi-value")].map((e) => e.textContent),
          names: chart1.data.labels,
          bars: chart1.data.labels.map((_, i) => chart1.data.datasets.reduce((t, d) => t + d.data[i], 0)),
          slices: chart2.data.datasets[0].data,
          points: chart3.data.datasets.flatMap((d) => d.data.map((r) => [r.provinsi.wilayah, r.x, r.y])).sort(),
          table: [...document.querySelectorAll("tbody tr")].map((tr) => [...tr.cells].map((c) => c.textContent))
        }));
        assert.deepEqual(values, {
          cards: [fmt(sum("count")), fmt(sum("murid")), fmt(sum("guru")), rows.length + " Provinsi"],
          names: rows.slice(0, 10).map((r) => r.name), bars: rows.slice(0, 10).map((r) => r.count),
          slices: [sum("negeri"), sum("swasta")],
          points: rows.map((r) => [r.name, r.count, r.murid]).sort(),
          table: rows.map((r) => [r.name, ...[r.count, r.negeri, r.swasta, r.murid, r.guru].map(fmt)])
        }, island + " " + level);
      }
    }
    console.log("35 kombinasi filter lulus");
    await press("#resetFilter");
  }
  await select("batasBar", "semua");
  await select("modeBar", "status");
  assert.deepEqual(await p.evaluate(() => [chart1.data.labels.length, ...chart1.data.datasets.map((d) => d.data[0])]), [38, 19775, 10556]);
  await press("#legend1 button:first-child");
  assert.equal(await p.evaluate(() => chart1.isDatasetVisible(0)), false);
  await press('input[value="jenjang"] + span');
  assert.deepEqual(await p.evaluate(() => chart2.data.datasets[0].data), [149034, 43098, 14675, 14325]);
  await press("#legend2 button:first-child");
  assert.equal(await p.evaluate(() => chart2.getDataVisibility(0)), false);
  await press("#legend3 button:first-child");
  await press('input[value="guru"] + span');
  assert.equal(await p.evaluate(() => chart3.isDatasetVisible(0)), false);
  await press("#legend3 button:first-child");
  await select("filterPulau", "Jawa");
  await select("filterJenjang", "smk");
  await p.locator("#chart3").scrollIntoViewIfNeeded();
  await p.waitForFunction(() => {
    const dot = chart3.getDatasetMeta(0).data[0];
    return dot.y === dot.getProps(["y"], true).y;
  });
  const point = await p.evaluate(() => {
    const { x, y } = chart3.getDatasetMeta(0).data[0];
    const box = chart3.canvas.getBoundingClientRect();
    return [box.left + x, box.top + y];
  });
  if (touch) await p.touchscreen.tap(...point);
  else await p.mouse.move(...point);
  await p.waitForFunction(() => chart3.tooltip.title?.[0] === "Jawa Barat", null, { timeout: 3500 });
  assert.match(await p.evaluate(() => chart3.tooltip.body[0].lines.join(" ")), /2.922 sekolah 57.274 guru/);
  await p.fill("#cariProvinsi", "  baRat ");
  assert.equal(await p.locator("tbody tr").count(), 1);
  await p.fill("#cariProvinsi", "Aceh");
  assert.ok(await p.isVisible("#hasilKosong"));
  await press("#resetFilter");
  assert.deepEqual(await p.evaluate(() => [chart3.data.datasets.length, chart1.data.labels.length,
    chart2.data.labels.length, document.querySelectorAll("tbody tr").length, chart3.options.scales.y.title.text]),
    [6, 10, 2, 38, "Jumlah murid"]);
  await p.close();
  console.log(touch ? "Emulasi HP lulus" : "Desktop lulus");
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    await check(browser, true);
    await check(browser, false);
    assert.deepEqual(errors, []);
    console.log("Chrome", browser.version(), "tanpa error konsol");
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e, errors); process.exitCode = 1; });
