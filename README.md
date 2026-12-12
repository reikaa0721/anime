# anime
## 夜の周波数
[打开作品](https://yoru-no-shuhasu.vercel.app/) · [IP 与分镜](guide.md) · [测试](TEST.md)

原生 JavaScript 单页应用，无构建、第三方运行时、后端或密钥。用 python -m http.server 3000 启动。Vercel 使用静态文件发布。当前部署为直传快照，Git 更新后需重新发布。

- index.html 和 style.css 负责布局、响应式导航、视差与唱片动效。
- data.js 包含六人资料、六集提要、八场剧本和十四段分支回声。app.js 的 linesAt 根据上一场选择拼接下一场。localStorage.save 记录场次、行号和选择数组，flags 三个位分别对应世界观、凛和夜雨。清理站点数据会删除进度。存档只在同一设备同一浏览器有效。
- Canvas 1280×720 以 requestAnimationFrame 时间戳生成分镜，按秒定位合成层、雨线和字幕。音乐按 375 毫秒划分 PV 节拍，独立曲目使用各自节奏、移调及织体。切到后台可能跳拍。声音需点击开启。
- 研究参考 [电视动画官网的角色、电影和音乐导航](https://lycoris-recoil.com/)、[Tone.js](https://tonejs.github.io/) 的时间调度与 [Anime.js](https://animejs.com/) 的时间线组织。未使用其素材或模板。
