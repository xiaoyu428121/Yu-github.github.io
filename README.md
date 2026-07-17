# 个人主页2 · 余堂满

面向亲友的同学私人名片站：首页 / 相册 / 留言 三页，清新年轻化、跟随系统深浅色、纯静态、免费托管到 GitHub Pages（`https://xiaoyu428121.github.io/`）。

## 目录结构
```
个人主页2/
├─ index.html          # 首页：头像+简介 / 社交链接 / 关于我 / 生活爱好碎碎念
├─ album.html          # 相册：分类分组，点击放大
├─ guestbook.html      # 留言：Utterances 第三方评论
├─ CNAME               # 绑定域名 xiaoyu428121.github.io
├─ assets/
│  ├─ style.css        # 全局样式（含明暗主题）
│  ├─ main.js          # 滚动渐显 / 灯箱 / 图片淡入
│  └─ img/*.svg        # 占位相册图（替换为真实照片）
└─ README.md
```

## 本地预览
直接双击 `index.html` 即可（需联网加载 Font Awesome 图标与不蒜子统计）。
或起一个本地服务：
```bash
cd 个人主页2
python -m http.server 8080   # 浏览器打开 http://localhost:8080
```

## 部署到 GitHub Pages
1. 在 GitHub 新建仓库 `xiaoyu428121.github.io`（用户名需为 `xiaoyu428121`）。
2. 把本目录全部文件推送到仓库 `main` 分支。
3. 仓库 Settings → Pages → Source 选 `Deploy from a branch` → `main` / `root`。
4. 约 1 分钟后访问 `https://xiaoyu428121.github.io/`。
> `CNAME` 文件已存在，会自动绑定该域名（如用其他用户名请改掉或删除 CNAME）。

## 内容替换清单
- **社交链接**：`index.html` 中 `.hero__social` 里的 GitHub / 微信 / 微博 `href`（目前 GitHub 指向占位、微信微博为 `#`）。
- **关于我 / 碎碎念**：`index.html` 的「关于我」段落与「生活爱好」卡片文字（现为示例，请换成真实内容）。
- **相册照片**：把 `assets/img/` 下的示例 SVG 换成你的真实照片（jpg/png/webp），并改 `album.html` 里对应的 `src` 与 `figcaption`。
- **邮箱**：`index.html` 中 `mailto:3434640232@qq.com`（来自简历，按需修改）。

## 留言系统（Utterances）
- 访客用 GitHub 账号登录留言，数据存在仓库的 Issues 里，无需后端。
- 使用前：进入 https://github.com/apps/utterances 安装到你的仓库，且仓库需为 **public**。
- 仓库名在 `guestbook.html` 的 `repo="xiaoyu428121/xiaoyu428121.github.io"` 中配置（与你的实际仓库一致）。

## 访客统计（不蒜子）
- 页脚显示站点访问量/访客数，由 `busuanzi.pure.mini.js` 提供，免费无后端。
- 不想用就删除各页底部的 `<script async src="//busuanzi...">` 两行及页脚对应 `<span>`。

## 设计规范（依据 SPEC）
- 清新活力浅亮色；跟随操作系统深浅色，无手动切换按钮。
- 仅基础悬浮 / 滚动淡入动画，无粒子、3D、视差等重度特效。
- 全站公开，无访问密码 / 白名单。
- 首屏常规网络 3 秒内加载；图片 `loading="lazy"` 基础懒加载。
- 图标使用 Font Awesome 开源免费资源。
