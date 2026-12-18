# 李象军个人网站

一个纯静态的四页面个人网站，页面结构和内容按“首页 / 个人介绍 / 项目作品 / 联系方式”搭建。四页组织方式参考了[模板站点](https://hjl0529871.github.io/Hjl0529.github.io/gallery.html)，但视觉与布局已重新设计：浅色蓝粉渐变背景、桌面端左侧固定导航、首页左右分栏；模板里的个人信息和照片没有复制。

- 在线地址：<https://elysia-creat.github.io/personal-website/>
- GitHub 仓库：<https://github.com/Elysia-creat/personal-website>

- 姓名：李象军
- 年级专业：2026级电子信息工程
- 班级：电子262班
- 学号：202610414213
- 家乡：云南芒市
- 手机：15108644408
- QQ 邮箱：3479257039@qq.com
- 爱好：游戏（《崩坏：星穹铁道》《无畏契约》《三角洲行动》等）、书法（篆书练习）、游戏王
- 游戏王：独立展示在“小众的爱好：游戏王”栏目，欢迎隐藏的牌佬来 Duel。

## 视觉与布局

- 背景：从浅蓝过渡到浅粉的渐变；8 张 Q 版人物贴纸以低透明度散布在背景中，桌面端全部显示，窄屏保留少量。
- 背景贴纸：由用户提供的截图去掉白底并加上白色描边后生成透明 WebP，固定在页面内容后方，不会影响文字点击和阅读。
- 桌面端：左侧固定竖排导航，右侧为页面内容。
- 窄屏：导航自动变成顶部横向导航，内容改为单列。
- 首页：左侧为自我介绍和按钮，右侧为个人信息卡；页面标题和区块标题均改为左对齐。
- 内页：页头采用左侧大标题、右侧说明文字的分栏布局。
- 主色：蓝色 `#2e7cf6` → 紫色 `#7c6cf7` → 粉色 `#f05a9f`。

## 页面

| 页面 | 文件 | 页面标题 |
| --- | --- | --- |
| 首页 | `index.html` | 首页 · 李象军 |
| 个人介绍 | `about.html` | 个人介绍 · 李象军 |
| 项目作品 | `projects.html` | 项目作品 · 李象军 |
| 联系方式 | `contact.html` | 联系方式 · 李象军 |

## 当前项目作品

项目作品页当前展示三个项目：

1. **瑞萨开发板**（电子小制作）：用两张实物照片记录面包板、瑞萨开发板和 LCD 屏幕的搭建过程。
2. **个人网站（本站）**：四个页面、统一导航、蓝粉渐变背景和响应式布局。
3. **Python 基础速查 · PyAtlas**（个人网站，已上线）：  
   <https://elysia-creat.github.io/python-reference/>  
   包含 63 条速查、9 个分类、搜索/分类筛选/随机浏览，以及带语法高亮的代码示例；项目页附有 2 张界面图和功能说明。

## 四页面导航检查

每个页面都有同一套导航（桌面端为左侧栏，窄屏为顶部导航）和页脚导航，当前页面带有 `active` 样式和 `aria-current="page"`。

| 从哪一页出发 | 能到首页 | 能到个人介绍 | 能到项目作品 | 能到联系方式 |
| --- | --- | --- | --- | --- |
| 首页 | ✓（当前页） | ✓ | ✓ | ✓ |
| 个人介绍 | ✓ | ✓（当前页） | ✓ | ✓ |
| 项目作品 | ✓ | ✓ | ✓（当前页） | ✓ |
| 联系方式 | ✓ | ✓ | ✓ | ✓（当前页） |

已同时检查：

- 四页样式使用同一份 `style.css`
- 每页图片路径和 `alt` 描述都有
- 每页 `<title>` 各不相同
- 导航（左侧栏 / 移动端顶栏）和页脚包含全部四个页面
- 当前页导航状态正确
- 桌面端和手机端布局均有响应式规则

## 本地预览

直接双击 `index.html` 即可打开。也可以在项目目录运行：

```powershell
python -m http.server 8000
```

然后访问 `http://localhost:8000/`。

站点不依赖外部库、外部字体或 CDN，离线也能完整显示。

## 目录结构

```text
个人网站_李象军_202610414213/
├─ index.html          首页
├─ about.html          个人介绍
├─ projects.html       项目作品
├─ contact.html        联系方式
├─ style.css           全站共用样式
├─ script.js           根据当前页面同步导航高亮
├─ README.md
└─ images/
   ├─ favicon.svg
   ├─ avatar.svg
   ├─ circuit-board.svg
   ├─ project-website.svg
   ├─ renesas-board-1.jpg
   ├─ renesas-board-2.jpg
   ├─ mangshi-rice.jpg
   ├─ mangshi-forest.jpg
   ├─ mangshi-river.jpg
   ├─ calligraphy.jpg
   ├─ yugioh-cards.jpg
   ├─ chibi-01.webp
   ├─ chibi-02.webp
   ├─ chibi-03.webp
   ├─ chibi-04.webp
   ├─ chibi-05.webp
   ├─ chibi-06.webp
   ├─ chibi-07.webp
   ├─ chibi-08.webp
   ├─ pyatlas-home.svg
   └─ pyatlas-entry.svg
```

## 后续补充

### 联系方式

`contact.html` 已公开手机号码 `15108644408` 和 QQ 邮箱 `3479257039@qq.com`：

- 手机卡片使用 `tel:+8615108644408`，点击可直接拨号；
- QQ 邮箱卡片使用 `mailto:3479257039@qq.com`，点击可直接写邮件；
- 另外还展示班级和学号信息。

如需增加其他联系方式，可按同样格式新增 `contact-card`。

### 补充项目作品

打开 `projects.html`：

- 瑞萨开发板和个人网站卡片是 `article.card.project-card`；
- Python 基础速查的全宽展示是 `article.card.project-feature`，包含功能列表、外站按钮和 2 张界面图；
- 替换瑞萨开发板照片：`images/renesas-board-1.jpg` 和 `images/renesas-board-2.jpg`；
- 修改 PyAtlas 时，需要同时更新按钮和图片链接里的网址；
- 状态类：`status-progress` 用于“制作中 / 进行中”，`status-live` 用于“已上线”；
- 需要项目详情页时，再新增 HTML 文件，并同步更新四个页面的导航和页脚导航。

### 补充个人经历

打开 `about.html`，当前包含：

- 基本信息与家乡：云南芒市；
- 三张芒市风景照：稻田、林间、河岸；
- 游戏与书法：游戏爱好、书法练习照片；
- 小众的爱好：游戏王（独立栏目，附卡牌照片和“牌佬”召集文案）；
- “我的三条线”和时间线。

直接修改对应文字或图片即可。

### 替换图片

所有图片都在 `images/` 目录。

- 瑞萨开发板照片由李象军提供：`renesas-board-1.jpg`（1440 × 1080）、`renesas-board-2.jpg`（1244 × 708）。
- 个人介绍页新增的 4 张照片已统一压缩为 `1200 × 900`：`mangshi-rice.jpg`、`mangshi-forest.jpg`、`mangshi-river.jpg`、`calligraphy.jpg`。
- 游戏王卡牌照片为 `yugioh-cards.jpg`，已压缩为 `1200 × 1600`。
- 8 张背景贴纸为 `chibi-01.webp` 到 `chibi-08.webp`，均为透明背景；在 `style.css` 里调整 `.bg-stickers`、`.bg-chibi` 和 `.chibi-*` 可以修改位置、大小和透明度。删除四个页面里的 `.bg-stickers` 区块即可关闭背景贴纸。
- PyAtlas 的两张界面图为 `1200 × 760` 的 SVG 示意图，可直接换成网站的真实截图。
- 项目封面当前比例为 `900 × 520`，首页大图为 `1200 × 760`，头像为 `760 × 760`。

换成自己的照片或截图时，保持相近比例会更整齐；同时记得修改图片的 `alt` 文字。

## 在线发布

网站已发布到 GitHub Pages：

- 在线地址：<https://elysia-creat.github.io/personal-website/>
- GitHub 仓库：<https://github.com/Elysia-creat/personal-website>
- 部署方式：仓库 `main` 分支根目录通过 GitHub Pages 发布，根目录的 `.nojekyll` 用于关闭 Jekyll 处理。

以后更新时，把修改后的站点文件更新到仓库 `main` 分支，GitHub Pages 会自动重新构建。

后续如果补充 GitHub 或其他联系方式，可以回到 `contact.html` 新增对应的 `contact-card`。
