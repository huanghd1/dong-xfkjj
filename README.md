# DY-480 · 海岛飞行秀

[进入海岛](https://huanghd1.github.io/dong-xfkjj/) · [星夜海港](https://huanghd1.github.io/dong-xfkjj/?time=night) · [观看五机编队](https://huanghd1.github.io/dong-xfkjj/?show=flight)

从东岸港湾驾驶主舰出发。五辆赛车会自己起跑，在赛程约三分之一处切换为五架 F-22，编队飞越沙丘与海湾，低空掠海后返回起点。点「观赛」可以跟拍，点「自由驾驶」回到自己的舰。

## 手机上手

横握手机，用支持 WebGL 2 的浏览器打开。手机在竖屏锁定时也能显示横向画面。浏览器允许时，点「全屏」会尝试锁定横屏。

- **左半屏**任意位置按住并滑动，控制 360° 移动方向和油门，滑得越远推力越大。松手收油。
- **右半屏**滑动环视，松手停在当前视角。飞行中抬头或低头就能爬升或下降，双击右侧回正。
- 按住右下角大键「加力」直接推进，按着滑动也能调方向。旁边三个键依次为瞬移、漂移、刹车。
- 点顶部划线眼睛隐藏全部界面。左右滑动仍有效，轻点画面即可恢复界面。
- 手机默认使用流畅画质和自适应分辨率，低电量或发热时可以在「设置 → 画质」选择省电。电脑画质设置独立保存。

## 电脑操作

| 按键 | 功能 |
| --- | --- |
| W / S · A / D | 前进、刹车或倒车、转向 |
| 左键拖动 · 滚轮 | 控制方向、调节远近 |
| E / Q | 升高、下降 |
| Enter · Shift · 按住 Caps Lock | 漂移、瞬移、加力 |
| V · C · H | 切换主舰和皮卡、切换机位、主舰回港 |
| F · 按住 B / Z | 观赛、向后看或拉近 |
| J · M | 精简仪表、静音 |

从「设置 → 光影」切换晨曦、晴昼、夕照和星夜，或微调曝光、对比度和海雾。声音会在第一次操作后启用。

## 运行与构建

可从仓库根目录用静态 HTTP 服务器运行，例如 `python -m http.server 8080`，然后打开 `http://localhost:8080/`。GitHub Pages 从 main 分支根目录发布。网页直接加载已构建的 `build/game.js`，无需在线获取第三方模块。

修改 `src/` 代码后，在仓库根目录执行以下命令重新生成网页使用的脚本。

```sh
npx -y esbuild@0.28.1 src/main.js --alias:three=./vendor/three/build/three.module.js --bundle --format=esm --target=es2020 --minify --legal-comments=inline --outfile=build/game.js
```

Three.js 的许可见 [LICENSE](vendor/three/LICENSE)。F-22 模型作者与来源见 [素材说明](assets/CREDITS.txt)。
音效优先加载无损 FLAC，不支持解码的浏览器改用 WAV。两种尺寸的机体分别提供 gzip 压缩的 .pack 和未压缩的 .bin。更新机体数据时需要同步重新压缩对应文件。
