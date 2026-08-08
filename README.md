# 研课官 · 公开展厅（方案 A）

静态展示站：假聊天演示 + 能力 / 规范 / 边界 + 样例文档。  
**不连接** Hermes / 飞书 / 模型 API，访客无法真实调用你的 Agent。

## 本地预览

在 `showcase` 目录执行：

```powershell
cd "D:\赚钱\虚拟笔记工具\我的Agent\研课官\showcase"
npx --yes serve -l 4173
```

浏览器打开：http://localhost:4173

或用 Python：

```powershell
cd "D:\赚钱\虚拟笔记工具\我的Agent\研课官\showcase"
python -m http.server 4173
```

## 部署为公开链接（推荐 Vercel）

1. 将本仓库推送到 GitHub（或只把 `showcase` 目录建为独立仓库）。
2. 打开 [https://vercel.com](https://vercel.com) → Import Project。
3. **Root Directory** 设为：`我的Agent/研课官/showcase`（若整个仓库导入）。
4. Framework Preset：Other；无需 Build Command；Output 即该目录静态文件。
5. Deploy 后得到 `https://xxx.vercel.app`，可绑定自定义域名。

### Cloudflare Pages

- 构建命令留空  
- 输出目录：`我的Agent/研课官/showcase`（或仓库根若仅含 showcase）

### GitHub Pages

把 `showcase` 内容放到 `gh-pages` 分支根目录，或使用 Actions 发布该文件夹。

## 目录

```text
showcase/
  index.html          # 展厅首页
  css/styles.css
  js/demo.js          # 剧本假聊天
  demo/sample-doc.html
  README.md
```

## 安全清单

- 无 `.env`、无 App Secret、无真实文档 token  
- 聊天为本地剧本；「文档链接」指向静态样例页  
- 页脚与徽章已标明「展示页 · 不可真实调用」
