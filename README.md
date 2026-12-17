# dsh-reasoning-slider

**玻璃模型选择器与天象推理滑块**，内嵌在 DeepSeek Harness 的输入框里：点开模型选择器，选中模型后，下方会按模型能力显示该模型的推理档位。

## 安装

需要 pnpm（`npm i -g pnpm`）与 dsh（`npm i -g @deepseek-ai/dsh`）。

```sh
dsh plugin --profile web add reasoning-slider
```

桌面端可在「插件」里安装或更新。安装后从设置页选择一个 sky 偏好即可使用。

## 功能

- **玻璃弹层**：模型菜单使用原生 Popover 顶层和固定定位，跟随 DSH 当前亮暗主题使用磨砂玻璃表面；弹层右沿始终与触发按钮对齐，从右下角缩放展开而不水平跳动，并适配窄窗口。
- **模型的选中与滚动**：选中项有平滑滑动的胶囊背景和勾选绘制；滚动列表有上下羽化、悬停跟随高光、拖动滚动与松手惯性，拖动后不会误点模型。
- **模型能力**：保留 DSH 原有的加载、失败重试、切换期间锁定，以及模型切换时尽量携带当前推理档位、目标模型不支持时回退的行为。单档位显示锁定轨道，无档位显示“无档位”，未提供推理元数据的模型不显示该区域。
- **天象推理滑块**：
  - 白天：蓝色到暖金的白昼轨道与漂移云层，手柄是柔光太阳。
  - 星空：夜间星空、远近山峦视差与月相；月面亮部随档位变化。
  - 最高档或锁定在单档位时，云层和星点持续漂移并带视差；其他档位停止动画。拖动时暂缓云层与星点的持续漂移、闪烁，松手后自动恢复。
  - 拖动只实时预览标题、轨道和手柄；松手后才提交。支持左右方向键、滚轮和点击轨道跳转。提交期间保持键盘焦点，不会因为短暂禁用而丢焦。
  - 指针事件按显示帧合并，拖动期间直接更新几何与天象绘制，只在档位文字变化时触发 React 渲染；滑块轨道用 `transform` 移动，云层和山峦在独立的 HTML 合成层中漂移。星点只让约四分之一的星星错峰闪烁，其余保持静态亮度，以降低 Electron 的持续合成开销。
  - 强调色取自参考截图的 Harness「樱粉」，并按 Harness 的规则在亮色使用 `82%` 墨色混合、暗色使用 `88%` 白色混合；玻璃、文字与边框仍跟随 DSH 自身主题。
- **外观设置**：在「设置 → 通用 → 模型选择器」选择「自动 / 白天 / 星空」。
  - 自动：跟随 DSH 当前解析出的亮暗主题（亮色对应白天，暗色对应星空）。
  - 白天、星空：只决定弹层装饰和选中/推理轨道的主视觉，不改变应用主题。
  - 偏好保存在当前浏览器的 localStorage 中，重载后恢复。

不包含模型搜索；`/model` 命令与原生菜单仍由 DSH 自己提供。

## 兼容性

`reasoning-slider@0.0.8` 面向 DSH 的 **Web 端**，要求 Node.js `22.13.0` 或更高版本。

2026-12-17 在独立 Web Profile、真实 DSH 页面实测了模型选择、弹层定位、亮暗与手动天空组合、拖拽提交、键盘、滚轮、持久化和列表拖动惯性。逐帧测量确认弹层从第一帧到稳态右沿漂移小于 `0.01px`；高频率指针测试中 696 次移动合并成 153 次绘制；暗色星空的空闲主线程占用在合成层改造后由约 `0.19s/s` 降至约 `0.02s/s`。这些是测试环境的数据，不代表每台机器的绝对帧率。运行中的桌面 Profile（DSH 0.3.0-rc.4）已重新加载插件，并核对模型槽位与设置行注册成功；桌面端最终手感仍需在原生窗口复核。

## 卸载

```sh
dsh plugin --profile web remove reasoning-slider
```

## 开发

```text
reasoning-slider/
├── src/
│   ├── index.ts                         # Node half（纯 UI 插件，apply 为空）
│   └── client/
│       ├── index.tsx                    # 浏览器入口、样式注入、槽位注册
│       ├── ModelPicker.tsx              # 玻璃弹层、列表、模型切换状态
│       ├── EffortSlider.tsx             # 天象滑块、拖拽/键盘/滚轮输入
│       ├── ModelPickerStyleSetting.tsx  # 设置行
│       ├── preferences.ts               # 持久偏好订阅
│       ├── sky.ts                       # 纯函数：天空解析
│       └── styles/model-picker.css
├── test/sky.test.mjs
├── scripts/build.mjs                    # esbuild 打包并包装为 DSH client 模块
├── lib/                                 # 构建产物：index.js、client.js
├── cordis.patch.yml
└── package.json
```

```sh
npm install
npm run check     # 严格类型检查 + Node 单元测试 + 生产构建
npm run build     # 仅重建 lib/
```

`lib/client.js` 是 DSH 的懒加载 CJS 浏览器模块；构建时代码直接内联 CSS 文本并在运行时注入，React 通过 `require("react")` 使用 DSH 运行时提供的那一份。esbuild、TypeScript 和 React 类型声明仅用于开发与构建，不会进入发布包的运行时依赖。

发布包只包含 `lib/`、`cordis.patch.yml`、`README.md`、`LICENSE` 与 `package.json`。

## 许可

MIT
