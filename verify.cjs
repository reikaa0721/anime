const { chromium } = require("playwright"),
  assert = require("node:assert");
(async () => {
  let b = await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox"],
    }),
    p = await b.newPage({ viewport: { width: 390, height: 844 } }),
    errors = [];
  try {
    p.setDefaultTimeout(2500);
    p.on("pageerror", (e) => errors.push(String(e)));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await p.goto(process.argv[2] || "http://localhost:3000/");
    await p.click("main button");
    await p.click("article .pink");
    await p.reload();
    await p.click("main button");
    assert.equal(await p.evaluate(() => state[1]), 1);
    console.log(
      await p.evaluate(() => {
        let ends = {},
          counts = [];
        for (let m = 0; m < 256; m++) {
          state = [0, 0, []];
          let count = 0;
          for (let s = 0; s < 8; s++) {
            let lines = linesAt(s, state[2]);
            count += lines.join("").length;
            state[1] = lines.length;
            next((m >> s) & 1);
            back();
            if (state[2].length !== s) throw Error("back");
            next((m >> s) & 1);
            next();
          }
          let h = panel.querySelector("h2").textContent;
          ends[h] = (ends[h] || 0) + 1;
          counts.push(count);
        }
        return [ends, Math.min(...counts), Math.max(...counts)];
      }),
    );
    await p.evaluate(() => {
      go(1);
      collect(1);
      show(1);
      collect(2);
      go(4);
      music(7);
      collect(4);
      go(7);
      if (!panel.innerText.includes("隐藏尾声")) throw Error("hidden");
      go(0);
    });
    await p.click("main button:nth-child(2)");
    await p.waitForTimeout(600);
    await p.click("#pause");
    await p.evaluate(() => {
      let r = $("input");
      r.value = 95.8;
      r.oninput();
    });
    await p.click("#pause");
    await p.waitForTimeout(600);
    assert.equal(await p.textContent("#pause"), "↻");
    await p.click("#pause");
    await p.keyboard.press("Escape");
    await p.waitForTimeout(200);
    for (let i = 0; i < 6; i++) {
      await p.evaluate((i) => {
        show(i);
        movie(i);
      }, i);
      await p.waitForTimeout(100);
      await p.keyboard.press("Escape");
      await p.waitForTimeout(80);
    }
    console.log("errors", errors);
    assert(!errors.length);
  } finally {
    await b.close();
  }
})();
