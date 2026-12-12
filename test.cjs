const { chromium } = require("playwright");
(async () => {
  let b = await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox"],
    }),
    p = await b.newPage();
  p.on("pageerror", (e) => console.error(e));
  await p.goto("http://localhost:3000");
  await p.waitForTimeout(450);
  for (let [width, height] of [
    [1440, 900],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.screenshot({ path: "/tmp/" + width + ".jpg" });
    console.log(
      width,
      await p.evaluate(() => {
        let arr = [];
        for (let n = 1; n < 8; n++) {
          go(n);
          if (panel.scrollWidth > innerWidth) arr.push(n);
        }
        go(0);
        return arr;
      }),
    );
  }
  console.log(
    await p.evaluate(() => [
      performance.getEntriesByType("navigation")[0].loadEventEnd,
      scenes.reduce((a, x) => a + x[3].length, 0),
    ]),
  );
  await b.close();
})();
