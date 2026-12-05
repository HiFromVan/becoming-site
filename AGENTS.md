# becoming-site · 协作规则

## 用途
`becoming.vmadethis.com`：研究项目 [becoming](https://github.com/HiFromVan/becoming) 的展示网站。
研究本身在 becoming 仓库里（以后不一定是网页形式）；本仓库只负责把它的初衷、石堆结论和前沿研究展示出来。
2026-12-05 从 becoming 仓库的 `site/` 拆出（保留了提交历史）。

## 约定
- 文档用简体中文。**网站英文为主、带中文版**：英文页在 `public/`（`/`、`/lab/vehicle/`），中文页在 `public/zh/`（`/zh/`、`/zh/lab/vehicle/`），导航有 EN / 中文 切换。改内容时两边一起改（石堆、前沿 FRONTS、书架都各有一份）。共用规则（统计、部署、测试）见本机上层 `../AGENTS.md`。
- 网站文件只放 `public/`，不依赖构建工具；私有文件绝不能放进 `public/`。
- 石堆有新结论时，同步更新 `public/index.html` 的石堆部分，状态如实写（没跑完就写没跑完）。
- 前沿条目在 `public/index.html` 的 `FRONTS` 数组里，每条必须附原始出处；只读过摘要的标"摘要"。
- 小车实验 `public/lab/vehicle/` 直接运行 becoming 的 `crates/selfworld`（编译成 `selfworld.wasm`），页面里不写实验逻辑。研究代码改了就运行 `tools/sync-wasm.sh`：重新编译、复制，并把 becoming 的提交号写进 `version.json`（页面上会显示）。

## 目录
```
becoming-site/
├── tools/sync-wasm.sh      从 ../becoming 编译 WebAssembly 并复制进网站
├── brand/                  Logo（宇宙之眼）素材和生成脚本，说明见 brand/README.md；不部署
├── wrangler.jsonc          Cloudflare 部署配置（Worker：becoming-site）
└── public/
    ├── index.html          英文首页：从宇宙到意识的滚动叙事、初衷、石堆、实验室、前沿、书架
    ├── bg.js               背景粒子动效（按 data-stage 切换形态）
    ├── site.css            共用样式
    ├── favicon.svg、mark.svg、*.png  图标（由 brand/src 生成，别手改）
    ├── zh/                 中文版（index.html、lab/vehicle/index.html；小车页从 /lab/vehicle/ 读 wasm）
    └── lab/vehicle/        石堆 04 小车实验：index.html（画图和按钮）+ selfworld.wasm（研究代码）+ version.json
```

## 命令
- 本地预览：`python3 -m http.server 8767 -d public`
- 部署：推送到 main，Cloudflare Workers Builds 自动上线（推送需用户同意）；应急时 `npx wrangler deploy`。
