# becoming 品牌素材

## Logo：宇宙之眼（2026-12-06 定稿）
眼睛的瞳孔是一个旋涡星系：宇宙通过我们看见自己。配色沿用 vmadethis 主站的青紫。

| 文件 | 用途 |
|---|---|
| `mark.svg` / `mark-2048.png` | 精细版（星尘旋臂），大尺寸 |
| `mark-small.svg` / `mark-small-1024.png` | 简化版（实心旋臂），≤64px：页头、favicon |
| `mark-dark.svg` / `mark-dark-2048.png` | 浅色背景用 |
| `app-icon.svg` / `app-icon-2048.png` | 圆角深色底图标 |
| `avatar.svg` / `avatar-*.png` / `avatar-2048.jpg` | 社交头像（jpg 约 300KB，适合有 1MB 限制的平台） |
| `wordmark-*.png` | Logo + "BECOMING" 横排组合 |

候选方案在 `options/`。

## 重新生成（需要 playwright-core + 本机 Chrome）
```
node brand/src/eye.mjs brand public     # SVG，同时写 public/mark.svg、public/favicon.svg
node brand/src/export-png.mjs brand     # 高清 PNG
node brand/src/icons.mjs public         # 网站 PNG 图标（favicon-32、apple-touch-icon 等）
```
