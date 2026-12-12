const $ = (s) => document.querySelector(s),
  panel = $("article"),
  modal = $("dialog"),
  nav = $("nav"),
  btn = (s, f, c = "") =>
    '<button class="' + c + '" onclick="' + f + '">' + s + "</button>",
  img = (i) => '<img src="' + i + '.webp">',
  names = "首页 世界观 角色 故事 影音 画廊 特别企划 互动序章".split(" "),
  titles =
    "HOME TOKYO CHARACTERS STORY SOUNDTRACK GALLERY EXTRA PROLOGUE".split(" ");
document.addEventListener("pointermove", (e) => {
  if (
    !page &&
    e.pointerType === "mouse" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    $("#art").style.translate =
      (0.5 - e.clientX / innerWidth) * 16 +
      "px " +
      (0.5 - e.clientY / innerHeight) * 12 +
      "px";
});
let page = 0,
  current = 0,
  playing = false,
  track = 0,
  ctx,
  timer,
  beat,
  group,
  flags = +localStorage.flags || 0;
nav.innerHTML = names
  .slice(0, 7)
  .map((s, i) => btn(s, "go(" + i + ")"))
  .join("");
document
  .querySelectorAll("i")
  .forEach(
    (i) =>
      (i.innerHTML = [7, 15, 26, 12, 22, 15, 6]
        .map(
          (h) =>
            '<u style="height:' +
            h +
            "px;animation-delay:-" +
            h / 30 +
            's"></u>',
        )
        .join("")),
  );
function clock() {
  $("#time").textContent = new Date().toLocaleTimeString("en-GB", {
    timeZone: "Asia/Tokyo",
  });
}
clock();
setInterval(clock, 1000);
function slide(d) {
  current = (current + d + 5) % 5;
  $("#art").style.backgroundImage = "url(" + current + ".webp)";
  $("#art").animate([{ opacity: 0.2 }, { opacity: 1 }], 700);
  $("output").textContent = "0" + (current + 1);
  $("progress").value = current + 1;
}
function collect(n) {
  localStorage.flags = flags |= n;
  go(page);
}
function secret(n) {
  return flags & n
    ? "<small>✓ 已收录　未播音轨 0" + (1 + Math.log2(n)) + "</small>"
    : btn("◌　拾取未播音轨", "collect(" + n + ")");
}
let person = 0,
  face = 0;
function show(i) {
  person = i;
  face = 0;
  go(2);
}
function go(n) {
  page = n;
  nav.className = "";
  [...nav.children].forEach((v, i) => (v.className = i === n ? "active" : ""));
  panel.hidden = !n;
  panel.scrollTop = 0;
  if (!n) return;
  let x = "",
    c = cast[person];
  if (n === 1)
    x =
      "<div class=row>" +
      img(5) +
      "<div><h2>涩谷，凌晨一点。</h2><p>穿过神泉站旁的铁道口，沿坡道往上走。洗衣店对面那幢四层楼里，有一家只在夜里亮灯的社区电台。</p><p>每周四 01:00，FM 79.6 的《夜间频率》播出一段听众寄来的城市录音。租约到期前还剩六个星期。主播水野澪等来了她最熟悉的录音师，也是她三年前失去的恋人。</p>" +
      secret(1) +
      "</div></div>";
  if (n === 2)
    x =
      cast
        .map((v, i) =>
          btn((i === person ? "● " : "") + v[0], "show(" + i + ")"),
        )
        .join("") +
      "<div class=row>" +
      img((face ? "2e97" : "44be") + person) +
      "<div><h2>" +
      c[0] +
      "</h2><small>" +
      c[1] +
      "</small><p>" +
      c[2] +
      "</p><p>「" +
      c[3] +
      "」</p>" +
      btn("切换表情", "face^=1;go(2)") +
      btn("▶ 人物短片", "movie(person)") +
      (person === 1 ? secret(2) : "") +
      "</div></div>";
  if (n === 3)
    x =
      "<h2>最后六个星期</h2>" +
      episodes
        .map(
          ([a, b], i) =>
            "<details " +
            (!i ? "open" : "") +
            "><summary>第 0" +
            (i + 1) +
            " 话　　 " +
            a +
            "</summary><p>" +
            b +
            "</p></details>",
        )
        .join("") +
      btn("进入互动序章 →", "go(7)", "pink");
  if (n === 4)
    x =
      '<div class=row><div><div class="disc ' +
      (playing ? "spin" : "") +
      '"></div><br>' +
      btn("▶　正式 PV　01:36", "movie()", "pink") +
      "</div><div><h2>原声唱片</h2>" +
      ["夜间频率", ...cast.map((v) => v[4]), "神泉站 · 夜雨"]
        .map((t, i) =>
          btn(
            (playing && track === i ? "Ⅱ　" : "▷　") +
              "0" +
              (i + 1) +
              "　　 " +
              t,
            "music(playing&&track===" + i + "?-1:" + i + ")",
            "line",
          ),
        )
        .join("") +
      (track === 7 ? secret(4) : "") +
      "</div></div>";
  if (n === 5)
    x =
      "<h2>东京夜景集</h2><div class=wall>" +
      [0, 1, 2, 3, 5, 6, 7, 8, 4]
        .map((i) => '<img onclick="zoom(' + i + ')" src="' + i + '.webp">')
        .join("") +
      "</div>";
  if (n === 6)
    x =
      "<h2>未播出的那一分钟</h2>" +
      img(6) +
      "<p>有三段音轨散落在电台、凛的档案和夜雨声里。找齐它们，序章结尾会多出一段录音。</p><p>" +
      [1, 2, 4]
        .map((v, i) =>
          flags & v
            ? [
                "00:11　澪：试音。妈妈，听得到吗？",
                "00:28　凛：你不用现在打。",
                "00:57　母亲：下次来，记得告诉我凛喜欢吃什么。",
              ][i]
            : "···",
        )
        .join("<br>") +
      "</p>" +
      btn("进入序章", "go(7)", "pink") +
      '<p><a href="0.webp" download>下载主视觉壁纸 ↓</a>　　 <a href="guide.md" download>设定手册 ↓</a></p>';
  if (n === 6)
    x +=
      "<h2>夜班纪念品</h2><small>CONCEPT GOODS　 /　 非卖品</small><div class=goods><div class=poster>夜の周波数</div><div class=badge>79.6<br><small>TOKYO FM</small></div><div class=ticket>STAFF　 /　 02<br>" +
      img("44be1") +
      "<br>佐伯 凛　 ·　 SOUND</div></div>";
  if (n === 7) return game();
  panel.innerHTML =
    "<small>0" +
    n +
    "　 /　 " +
    titles[n] +
    "</small><br><br><div>" +
    x +
    "</div>";
}
go(0);
function zoom(i) {
  modal.innerHTML =
    img(i) +
    '<br><a download href="' +
    i +
    '.webp">下载原图 ↓</a>' +
    btn("关闭 ×", "modal.close()");
  modal.showModal();
}
let state = JSON.parse(localStorage.save || "[0,0,[]]");
function linesAt(s, r) {
  let extra = s ? echoes[s - 1][r[s - 1]] + "\n" : "";
  return (extra + scenes[s][3]).split("\n");
}
function next(a) {
  let [s, l, r] = state;
  if (a !== undefined) r.push(a);
  state = l > linesAt(s, r).length ? [s + 1, 0, r] : [s, l + 1, r];
  game();
}
function game() {
  localStorage.save = JSON.stringify(state);
  let [s, l, r] = state,
    sc = scenes[s];
  if (!sc) {
    let end = r[6] ? 1 : r[7] ? 2 : 0;
    panel.innerHTML =
      "<small>END 0" +
      (end + 1) +
      "</small><h2>" +
      ["十指之间", "六周的约定", "早餐，两位"][end] +
      "</h2><div class=row>" +
      img([4, 7, 8][end]) +
      "<div><p>" +
      [
        "道口的栏杆升起来了。你牵住澪，走了三步又退回来。「等一下。我想在这里吻你。」她点点头。第一班电车载着半梦半醒的乘客，从你们身旁经过。",
        "她在手机里认真地设好六周后的提醒。你们约定，每个星期四，关掉所有的麦克风，轮流问对方一个很难回答的问题。今天由你先问。「这三年，你过得好吗？」",
        "你们隔着一个座位坐下。澪替你点了两份黄油，问下个星期还要不要再来。你说好，然后在她的日历上把「加班」改成了「约会」。",
      ][end] +
      "</p>" +
      (flags === 7
        ? "<p>隐藏尾声 · 电话那边<br>澪的母亲在留言最后轻声问：「这回，可以把她的名字写在贺年片上吗？」你接过手机，一个字一个字地告诉她你的名字怎么写。</p>"
        : "") +
      btn("重新开始", "state=[0,0,[]];game()") +
      btn("探索未播音轨", "go(6)") +
      "</div></div>";
    return;
  }
  let [t, h, b, script, choices, reactions] = sc,
    lines = linesAt(s, r),
    q = l === lines.length,
    v = lines[l] || "■" + (q ? "你会怎么做？" : reactions[r[s]]),
    id = +v[0],
    pic = isNaN(id) ? b : (/[！？]/.test(v) ? "2e97" : "44be") + id;
  panel.innerHTML =
    "<small>FM 79.6　 /　 " +
    t +
    "　 ·　 " +
    h +
    "　 " +
    (s + 1) +
    '/8</small><div class=row style="margin-top:4vh">' +
    img(pic) +
    '<div style="flex:1"><small>' +
    (cast[id]?.[0] || "佐伯 凛　 /　 心声") +
    "</small><p id=text>" +
    v.slice(1) +
    "</p>" +
    (q
      ? choices.map((x, i) => btn(x, "next(" + i + ")", "line")).join("")
      : btn("继续　 ›", "next()", "pink")) +
    btn("回看", "back()") +
    btn("存档退出", "go(0)") +
    "</div></div>";
  panel.scrollTop = 0;
}
function back() {
  let [s, l, r] = state;
  if (l) {
    if (l > linesAt(s, r).length) r.pop();
    state[1]--;
  } else if (s) state = [s - 1, linesAt(s - 1, r).length + 1, r];
  game();
}
document.onkeydown = (e) => {
  if (
    page === 7 &&
    !modal.open &&
    e.key === "ArrowRight" &&
    panel.querySelector(".pink")
  )
    next();
  if (e.key === "Escape" && !modal.open) go(0);
};
function tone(n, d, g, type = "sine", delay = 0) {
  let o = ctx.createOscillator(),
    a = ctx.createGain(),
    t = ctx.currentTime + delay;
  o.type = type;
  o.frequency.value = 440 * 2 ** ((n - 69) / 12);
  a.gain.setValueAtTime(0, t);
  a.gain.linearRampToValueAtTime(g, t + 0.032);
  a.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(a).connect(group);
  o.start(t);
  o.stop(t + d);
}
function stop() {
  clearInterval(timer);
  if (group) group.disconnect();
  playing = false;
  $("#sound").className = "";
  $("#sound span").textContent = "SOUND OFF";
}
function start(k) {
  stop();
  ctx ??= new AudioContext();
  ctx.resume();
  group = ctx.createGain();
  group.connect(ctx.destination);
  if (k === 7 || k === 0) {
    let buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate),
      data = buf.getChannelData(0),
      x = 0;
    for (let i = 0; i < data.length; i++)
      data[i] = x = 0.96 * x + 0.024 * (Math.random() - 0.5);
    let noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    noise.connect(group);
    group.noise = noise;
    noise.start();
  }
}
function note(k, j, energy = 1) {
  let chord = [
      [41, 48, 57, 60, 64],
      [43, 50, 59, 62, 69],
      [40, 47, 55, 59, 62],
      [45, 52, 60, 64, 67],
      [38, 45, 53, 57, 60],
      [43, 50, 57, 59, 62],
      [36, 43, 52, 55, 59],
      [36, 43, 50, 55, 60],
    ][Math.floor(j / 8) % 8],
    p = j % 8;
  if (!p) chord.forEach((n, i) => tone(n + k, 3, 0.055, "sine", i * 0.048));
  if (energy && !(p % 2)) tone(chord[1 + p / 2] + k, 1, 0.036, "triangle");
  let m = [
    [4, 3, 2, 3, 4, 3, 1, 2],
    [3, 4, 2, 1, 3, 2, 4, 3],
    [1, 2, 4, 3, 1, 4, 3, 2],
  ][k % 3][(p + Math.floor(j / 8)) % 8];
  if (energy === 2 || p % 3 === 0) {
    tone(chord[m] + 12 + k, 1.7, 0.062);
    tone(chord[m] + 12 + k, 1, 0.019, "sine", 0.34);
  }
  if (energy === 2 && p % 2 === 0) tone(chord[0] - 12, 0.55, 0.14, "triangle");
}
function music(k) {
  if (group?.noise) group.noise.stop();
  stop();
  group = null;
  if (k >= 0) {
    track = k;
    start(k);
    playing = true;
    $("#sound").className = "on";
    $("#sound span").textContent = "SOUND ON";
    beat = 0;
    if (k !== 7) {
      let play = () => note(k, beat++ % 64, k % 3);
      play();
      timer = setInterval(play, [375, 410, 310, 460, 340, 238, 390][k]);
    }
  }
  if (page === 4) go(4);
}
const shots = [5, 7, 6, 2, 1, 3, 6, 5, 1, 2, 3, 7, 1, 2, 0, 8],
  words = [
    "东京，凌晨一点。",
    "末班车已经开走。",
    "三年前，我录下了一间空屋子。",
    "以为里面什么都没有。",
    "「凛。你在听吗？」",
    "我们曾经一起走过这座城市。",
    "直到她说……",
    "「妈妈，她是我的同事。」",
    "还剩六次直播。",
    "还有一次，说实话的机会。",
    "如果那天我牵起你的手",
    "如果那班车再晚一点",
    "「我还是喜欢你。」",
    "「这次，换我先走向你。」",
    "东京，听得到吗？",
    "夜の周波数",
  ];
let frames = {};
function frame(k) {
  if (!frames[k]) {
    let im = (frames[k] = new Image());
    im.src = k + ".webp";
  }
  return frames[k];
}
function movie(id = -1) {
  music(-1);
  let full = id < 0,
    D = full ? 96 : 18,
    seq = full ? shots : [(id % 4) + 5, "44be" + id, "2e97" + id],
    sub = full ? words : [cast[id][1], cast[id][0], cast[id][3]];
  seq.forEach(frame);
  modal.innerHTML =
    "<canvas width=1280 height=720></canvas><br><button id=pause>Ⅱ</button><input type=range min=0 max=" +
    D +
    " step=.05 value=0><span id=stamp></span><button id=wide>全屏</button>" +
    btn("×", "modal.close()");
  modal.showModal();
  let cv = $("canvas"),
    a = cv.getContext("2d"),
    range = $("input"),
    pause = $("#pause"),
    t = 0,
    last = performance.now(),
    run = true,
    prev = -1,
    raf;
  $("#wide").onclick = () =>
    document.fullscreenElement
      ? document.exitFullscreen()
      : modal.requestFullscreen?.();
  function reset() {
    start(full ? 0 : id + 1);
    prev = -1;
  }
  reset();
  function mute() {
    group?.noise?.stop();
    stop();
    group = null;
  }
  pause.onclick = () => {
    if (t >= D) t = 0;
    run = !run;
    pause.textContent = run ? "Ⅱ" : "▶";
    run ? reset() : mute();
  };
  range.oninput = () => {
    t = +range.value;
    mute();
    if (run) reset();
  };
  modal.onclose = () => {
    modal.onclose = null;
    cancelAnimationFrame(raf);
    mute();
    if (document.fullscreenElement) document.exitFullscreen();
  };
  function draw(now) {
    if (!run && draw.old === t) {
      last = now;
      raf = requestAnimationFrame(draw);
      return;
    }
    draw.old = t;
    if (run) t = Math.min(D, t + Math.max(0, now - last) / 1000);
    last = now;
    range.value = t;
    $("#stamp").textContent = " " + Math.floor(t) + " / " + D + "s ";
    let j = Math.floor(t / 0.375),
      i = Math.min(seq.length - 1, Math.floor(t / 6)),
      p = t / 6 - i;
    if (run && prev !== j) {
      prev = j;
      note(
        full ? 0 : id + 1,
        j,
        i >= 9 && i < 15 ? 2 : i < 3 || i === 15 ? 0 : 1,
      );
    }
    function layer(key, z, x = 640, y = 360, w = 1280, h = 720) {
      let im = frame(key);
      if (!im.complete || !im.naturalWidth) return;
      let scale = Math.max(w / im.width, h / im.height) * z;
      a.save();
      a.beginPath();
      a.rect(x - w / 2, y - h / 2, w, h);
      a.clip();
      a.translate(x, y);
      a.scale(scale, scale);
      a.drawImage(im, -im.width / 2, -im.height / 2);
      a.restore();
    }
    a.fillStyle = "#0a1028";
    a.fillRect(0, 0, 1280, 720);
    let fast = full && i >= 10 && i < 14;
    a.save();
    a.translate((p - 0.5) * (i % 2 ? 100 : -100), 0);
    layer(seq[i], 1.1 + 0.16 * (i % 2 ? p : 1 - p));
    a.restore();
    if (!full && i) {
      a.fillStyle = "#131835";
      a.fillRect(0, 0, 650, 720);
      layer(seq[i], 1.01 + p * 0.08, 965, 360, 630, 720);
    }
    if (full && (i === 7 || i === 12 || i === 13)) {
      let pos = 880 + 400 * (1 - Math.min(1, p * 4)) ** 3;
      a.save();
      a.transform(1, 0, -0.14, 1, 0, 0);
      layer(
        (p < 0.59 ? "44be" : "2e97") + (i === 13 ? 1 : 0),
        1.1,
        pos,
        360,
        520,
        720,
      );
      a.restore();
    }
    if (fast) {
      a.save();
      a.beginPath();
      a.moveTo(0, 0);
      a.lineTo(490, 0);
      a.lineTo(280, 720);
      a.lineTo(0, 720);
      a.clip();
      layer([3, 7, 2, 1][Math.floor(t / 0.75) % 4], 1.5, 340, 360, 680, 720);
      a.restore();
    }
    if (full && [1, 5, 10, 11].includes(i)) {
      a.strokeStyle = "#a7cfff77";
      a.beginPath();
      for (let k = 0; k < 170; k++) {
        let x = ((k * 139 - t * 213) % 1500) + 120,
          y = ((k * k * 13 + t * 805) % 830) - 50;
        a.moveTo(x, y);
        a.lineTo(x - 8, y + 32);
      }
      a.stroke();
    }
    if (full && [2, 6].includes(i)) {
      for (let x = 0; x < 1280; x += 6) {
        let h =
          5 + 70 * Math.abs(Math.sin(x * 54) * Math.sin(x * 0.03 + t * 4));
        a.fillStyle = "#ff91aca0";
        a.fillRect(x, 360 - h, 2, h * 2);
      }
    }
    let g = a.createLinearGradient(0, 400, 0, 720);
    g.addColorStop(0, "transparent");
    g.addColorStop(1, "#090e29ee");
    a.fillStyle = g;
    a.fillRect(0, 400, 1280, 320);
    a.fillStyle = "#fff";
    a.font = "17px monospace";
    a.fillText(
      "●  FM 79.6    /    TOKYO     + " + String(i + 1).padStart(2, "0"),
      52,
      60,
    );
    a.save();
    a.globalAlpha = Math.min(1, p * 6, (1 - p) * 7);
    a.textAlign = "center";
    a.font = i === 15 ? "98px y" : "38px serif";
    a.shadowBlur = 10;
    a.shadowColor = "#101225";
    a.fillText(
      sub[i],
      full ? 640 : 320,
      (i === 15 ? 385 : full ? 622 : 390) + 16 * (1 - p) ** 4,
      full ? 1100 : 550,
    );
    a.restore();
    if (p < 0.09) {
      a.fillStyle = fast ? "#ffc5d9" : "#101633";
      a.fillRect(0, 0, 1280 * (1 - p / 0.09) ** 2, 720);
    }
    if (t >= D && run) {
      pause.click();
      pause.textContent = "↻";
    }
    raf = requestAnimationFrame(draw);
  }
  raf = requestAnimationFrame(draw);
}
