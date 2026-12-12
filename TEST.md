# Chromium 验证
在 Linux 无头 Chromium 中执行。需 Node.js、npm install --no-save playwright 和 /usr/bin/chromium。服务端口 3000。

- node test.cjs 检查 1440×900、390×844 和 844×390。七个栏目均未出现横向溢出。首页本地 loadEventEnd 一次采样 290.5 ms，未限制网络和 CPU，不代表公网指标。
- node verify.cjs 在浏览器中跳至八个决策点，遍历 256 组选择，逐个回退重选。十指之间 64，六周的约定 128，早餐两位 64。单线统计含说话人标记约 4824–4903 字符。测试还覆盖重载续读、三处收集、隐藏尾声、PV 暂停、跳至片尾、重播及六支人物片打开关闭。
- 首帧偶发负时间导致请求 undefined.webp，已钳制时间增量。测试脚本可传正式网址给 verify.cjs 复测。
- 未测实体手机、Safari、长时间后台音频与真人阅读速度。移动全屏依赖浏览器 Fullscreen API。无配音，人物短片为插画演出，角色表情切换可能有细节差异。原声共用和声动机，非录音棚母带。
