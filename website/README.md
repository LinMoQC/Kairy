# kairy.app

Kairy 官网的源码，中文在 `/`，英文在 `/en`。用 Next.js 写成，部署在 Vercel。

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000 。`npm run build` 生成生产版本，`npm run lint` 检查代码。

## 结构

| 位置 | 内容 |
|---|---|
| `app/[lang]/` | 页面和页面元数据，`zh` 与 `en` 两种语言都在构建时生成静态页面 |
| `proxy.ts` | 访问 `/` 时按记住的语言或浏览器语言决定显示中文还是跳到 `/en` |
| `lib/i18n.ts` | 页面上所有的中英文文案 |
| `components/` | 各个区块：首屏、演示、Kairy 的一天、能力介绍、状态、设计文档、下载、页脚 |
| `public/assets/` | Kairy 的插画、状态动画和分享图 |

## 设计

整站只有浅色：暖白的纸色背景，Kairy 的插画直接画在纸上（白底用 `mix-blend-mode: multiply` 融进背景），重点用 Kairy 卫衣的粉色标出。界面截图和演示沿用 Kairy 客户端的配色，看起来和应用里一样。

最新版本号和安装包地址由浏览器向 GitHub 读取本仓库的最新 Release；读取不到时，下载按钮指向 Releases 页面。
