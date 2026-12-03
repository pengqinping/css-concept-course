# CSS 技术教程

从规则到像素：一份把 CSS 行为变成**可推演模型**的中文教程。30 篇正文 + 5 份附录，每篇配一张概念图、一个可交互 demo 和带可核对预期结果的练习。

**在线阅读**：<https://pengqinping.github.io/css-concept-course/>

**实验台索引**：<https://pengqinping.github.io/css-concept-course/examples/index.html> —— 按主题分组的多控件实验台，线上直接打开。

## 从这里开始

- [教程总览与完整目录](docs/README.md) —— 六大主题、阅读入口与维护方式。
- [30 篇正文目录](docs/course/README.md) —— 按「能预测 → 能构建 → 能维护」三阶段组织。
- [写作规范](docs/course/STYLE.md) —— 六段结构、图示与 demo 的要求。
- [示例画廊](examples/index.html) —— 30 个多控件实验台，直接用浏览器打开。

## 内容地图

| 部分 | 篇数 | 解决什么 |
| --- | --- | --- |
| 核心机制 | 01–08 | 规则如何变成像素、选择器、层叠、继承、盒模型、包含块、BFC、层叠上下文 |
| 视觉表现 | 09–14 | 排版、颜色、背景边框、display/overflow、transform、动画 |
| 布局 | 15–19 | Flex、Grid、容器查询、单位、响应式 |
| 内容与组件 | 20–22 | 表单、表格与计数、原生弹层 |
| 工程与平台 | 23–28 | 架构令牌、无障碍兼容、渲染性能、嵌套/@scope/:has、锚点与滚动视图过渡、打印 |
| 专题补充 | 29–30 | 多列形状混合、交互状态与组件边界 |

附录 A–E 分别是属性速查表、布局配方、练习与答案、常见问题速查和术语表。

## 仓库结构

```text
docs/
  index.md                 VitePress 首页
  course/                  30 篇正文 + 5 份附录 + STYLE.md
  course/figures/          30 张概念图（SVG）
  .vitepress/config.mts    站点导航、侧栏与 demo 链接重写
examples/
  index.html               示例画廊
  minimal/                 30 个单概念 demo（单文件、无依赖、可单独打开）
  foundations|visual|layout|responsive|motion|forms|modern|engineering/
                           30 个多控件实验台
scripts/copy-demos.mjs     构建前把 minimal demo 复制进站点并改写章节链接
.github/workflows/deploy.yml  GitHub Pages 自动部署
```

`examples/minimal/` 的 demo 被教程以 iframe 内嵌；检测到 iframe 或 URL 带 `?embed=` 时会自动隐藏返回链接与页脚。单独打开时功能完整。

## 本地运行

需要 Node.js 与 npm：

```bash
npm install
npm run docs:dev       # 本地预览
npm run docs:build     # 构建静态站点（含 demo 复制与链接改写）
npm run docs:preview   # 预览构建结果
```

构建脚本挂在 `predocs:dev` / `predocs:build` 上，会自动把 `examples/minimal/` 同步到 `docs/public/examples/minimal/`，无需手动复制。

## 写作与发布

- Markdown 是唯一源文件；图示与 demo 都用标准 Markdown 语法引用，GitHub 仓库页与站点都能正确显示。
- 改动正文或 demo 后运行 `npm run docs:build` 验证站点能否正常构建。
- 推送到 `main` 后，GitHub Actions 自动构建并发布到 GitHub Pages（站点 base 为 `/css-concept-course/`）。
