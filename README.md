<div align="center">

<img src="assets/kairy-icon.png" width="112" alt="Kairy 应用图标" />

<h1>Kairy</h1>

<p><strong>一个有自己电脑的个人工作伙伴</strong></p>

<p>记得你，替你把事情做完，也会主动来找你</p>

<p>
<a href="https://github.com/LinMoQC/Kairy/releases"><img src="https://img.shields.io/github/v/release/LinMoQC/Kairy?label=%E6%9C%80%E6%96%B0%E7%89%88%E6%9C%AC&color=3d70b2" alt="最新版本" /></a>
<img src="https://img.shields.io/badge/macOS-Apple%20Silicon-111111?logo=apple&logoColor=white" alt="macOS · Apple Silicon" />
</p>

<p>
<a href="https://kairy.app"><b>官网</b></a> ·
<a href="#下载与安装"><b>下载</b></a> ·
<a href="docs/design-principles.md"><b>设计思路</b></a> ·
<a href="docs/ui-design.md"><b>界面设计</b></a> ·
<a href="docs/copy.md"><b>文案规范</b></a> ·
<a href="https://github.com/LinMoQC/Kairy/issues"><b>反馈</b></a>
</p>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.webp" />
  <img src="assets/hero-light.webp" width="600" alt="Kairy 的状态胶囊依次显示：思考中、读取资料中、浏览网页中、运行命令中、等待确认、回复中、已完成" />
</picture>

</div>

<br />

## Kairy 是什么

Kairy 不是一个问一句、答一句的聊天窗口，而是一位持续为你工作的伙伴。你把事情交给 Kairy，Kairy 在自己的电脑里查资料、动手做、遇到要拍板的事来问你，做完了带着成果回来。

<table>
<tr>
<td width="33%" valign="top">

### 一条持续的对话

交办、讨论、纠正都在一个地方。切换话题、开一段旁聊，都不会打断 Kairy 手上的事。

</td>
<td width="33%" valign="top">

### 自己的电脑

一台独立的 Linux 电脑，有浏览器、文件和命令行。你能实时看到 Kairy 在做什么，也能随时接管。

</td>
<td width="33%" valign="top">

### 记得你

关于你的记忆写成你能直接看、能改的文档，每一条都能追溯来源，纠正和遗忘都由你决定。

</td>
</tr>
<tr>
<td width="33%" valign="top">

### 主动，但有分寸

围绕长期目标持续推进，等外部有了变化再继续；只在值得打扰你的时候开口。

</td>
<td width="33%" valign="top">

### 先问再做

运行命令、写文件、发请求、装技能之前，都会先征得你的同意，风险写在明处。

</td>
<td width="33%" valign="top">

### 可以回到过去

更新前自动备份；恢复备份不会覆盖原来的历史，而是从那一刻开出新的一份。

</td>
</tr>
</table>

## 下载与安装

到 [**Releases**](https://github.com/LinMoQC/Kairy/releases) 下载最新版本。

| 文件 | 说明 |
|---|---|
| `Kairy-<版本>-arm64.dmg` | macOS 桌面客户端，Apple Silicon |
| `kairy-core-<版本>-linux-<架构>.tar.gz` | 服务器上的后台服务，arm64 或 x86_64 |

1. 打开 DMG，把 Kairy 拖到旁边的 Applications 文件夹。
2. 安装包还没有经过 Apple 公证，第一次打开会被系统拦下：先双击一次，再到「系统设置」→「隐私与安全性」，拉到底部点「仍要打开」。
3. 跟着初始化选择 Kairy 在哪里运行、用什么模型、怎么称呼你，以及哪些操作要先问你。

<details>
<summary>校验下载的文件</summary>

<br />

每个 Linux 压缩包都附有同名的 `.sha256` 文件：

```bash
shasum -a 256 -c kairy-core-<版本>-linux-aarch64.tar.gz.sha256   # macOS
sha256sum -c kairy-core-<版本>-linux-aarch64.tar.gz.sha256      # Linux
```

</details>

每个版本的更新内容和已知限制写在对应的 Release 里。

## 主要能力

<table>
<tr>
<td width="132"><b>对话</b></td>
<td>持续的主对话，可随时开关旁聊和专题；数据、日程、对比和音乐用交互卡片展示；能读 PDF、Word、Excel、PowerPoint、网页和图片；每个任务的每一步都看得见</td>
</tr>
<tr>
<td width="132"><b>Kairy 的电脑</b></td>
<td>独立的浏览器、文件和命令行，可以实时观看和接管；可以在本地运行，也可以放在你的服务器上，Mac 关机后照常工作</td>
</tr>
<tr>
<td width="132"><b>记忆</b></td>
<td>可读可改的记忆文档，带来源和历史；纠正与遗忘是明确的操作；夜间整理会核对记忆，撤回互相矛盾的说法</td>
</tr>
<tr>
<td width="132"><b>主动性</b></td>
<td>长期目标、定时任务、跟进提醒和检查脚本；等外部有了变化再推进</td>
</tr>
<tr>
<td width="132"><b>资源库与技能</b></td>
<td>统一管理文档、图片、视频、技能和回收站；PDF、Office 文件可以预览，改动有版本历史；可从 GitHub 或压缩包导入技能</td>
</tr>
<tr>
<td width="132"><b>连接与模型</b></td>
<td>GitHub、Spotify、Apple Music、远程 MCP，凭据加密保存；可用 ChatGPT 账号登录，或接入任意 OpenAI 兼容接口</td>
</tr>
</table>

## 设计

<img src="assets/kairy-avatar.png" width="150" align="right" alt="Kairy 的半身头像" />

Kairy 的界面围绕一件事设计：你在和一位伙伴说话，而不是在操作一个控制台。

- **个人对话优先**：主对话不展开执行步骤，Kairy 在做什么由头像和一行状态表达
- **首页不堆东西**：目标、记忆和工作记录按需打开
- **真实的状态**：每一种工作都有对应的动画，状态只表达实际发生的事
- **克制的颜色**：中性灰与石墨色，浅粉只留给 Kairy 自己

继续阅读：[设计思路](docs/design-principles.md) · [界面设计](docs/ui-design.md) · [文案规范](docs/copy.md)

## 路线图

- [x] **0.1.0**：第一个版本，macOS 客户端与服务器上的后台服务
- [ ] 应用内检查和安装更新
- [ ] 在本地运行 Kairy 的电脑，不需要另备服务器

## 这个仓库

Kairy 的客户端和后台服务目前不公开源码。这里公开的是：

| 内容 | 说明 |
|---|---|
| [Releases](https://github.com/LinMoQC/Kairy/releases) | 每个版本的安装包、校验文件和更新内容 |
| [设计思路](docs/design-principles.md) | Kairy 为什么这样设计：伙伴、电脑、记忆、主动性和授权 |
| [界面设计](docs/ui-design.md) | 布局、颜色、字体、图标、动效，以及 Kairy 的形象和状态动画 |
| [文案规范](docs/copy.md) | 界面上的话怎么说：语气、标点和统一术语 |
| [官网](https://kairy.app) | [kairy.app](https://kairy.app) 的源码，在 [`website/`](website) 里，用 Next.js 写成，部署在 Vercel |
| [`assets/`](assets) | 应用图标、Kairy 的头像和状态动画画面 |

## 反馈

遇到问题或有想法，欢迎在 [Issues](https://github.com/LinMoQC/Kairy/issues) 里告诉我们。

<br />

<div align="center">
<sub>Kairy · 记得你，替你把事情做完，也会主动来找你</sub>
</div>
