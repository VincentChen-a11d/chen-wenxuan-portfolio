# 陈文轩个人网站

一个使用 Next.js、React、TypeScript、Tailwind CSS、Framer Motion 和 Lucide Icons 开发的中英双语个人作品集。

## 功能

- Apple 风格米色视觉系统与响应式布局
- 中英文切换
- 浅色 / 深色模式
- 克制的滚动与入场动画
- 真实头像、邮箱与 X 账号
- AI 提示词、LumaFusion、高中学习资料和 X 爆款文章 PDF
- SEO、Open Graph、Web App Manifest 和无障碍基础支持
- 纯静态导出，可部署到 Cloudflare Pages

## 项目结构

```text
app/
  globals.css              全站样式、响应式和深浅模式
  layout.tsx               SEO、社交分享和主题初始化
  page.tsx                 首页入口
  sitemap.ts               搜索引擎站点地图
components/
  portfolio-site.tsx       页面结构、交互和动效
data/
  site-content.ts          全部中英文内容、技能、作品和时间线
public/
  images/                  头像
  resources/               网站中的 PDF 作品
  og-cover.png             社交分享图片
  favicon.svg              网站图标
next.config.ts             Next.js 静态导出设置
package.json               依赖与运行命令
```

## 本地运行

建议安装 Node.js 22。

```bash
npm install
npm run dev
```

打开终端显示的 `http://localhost:3000`。

发布前执行完整检查：

```bash
npm run check
```

构建成功后，静态网站位于 `out/`。

## 最常修改的位置

- 修改中英文介绍、技能、作品与经历：`data/site-content.ts`
- 修改邮箱或 X 地址：搜索 `honorapple418@gmail.com` 或 `x.com/che58712`
- 更换头像：用新的 WebP 图片覆盖 `public/images/wenxuan-portrait.webp`
- 添加 PDF：放入 `public/resources/`，再在 `data/site-content.ts` 的对应项目中添加资源
- 修改颜色：编辑 `app/globals.css` 顶部的 `:root` 和 `:root[data-theme="dark"]`

## 上传 GitHub

在 GitHub 创建仓库 `chen-wenxuan-portfolio`，上传本项目根目录中的全部文件。不要上传 `node_modules`、`.next` 或 `out`；它们已经在 `.gitignore` 中排除。

## 部署到 Cloudflare Pages

1. 打开 Cloudflare 控制台的 **Workers & Pages**。
2. 选择 **Create application → Pages → Connect to Git**。
3. 授权并选择 GitHub 仓库 `chen-wenxuan-portfolio`。
4. Framework preset 选择 **Next.js (Static HTML Export)**；如果没有该选项，选择 **None**。
5. Build command 填写 `npm run build`。
6. Build output directory 填写 `out`。
7. 环境变量可添加：`NEXT_PUBLIC_SITE_URL=https://chenwenxuan.indevs.in`。
8. 点击部署。以后每次向 GitHub 提交修改，Cloudflare Pages 都会自动重新部署。

## 内容说明

时间线中的 2024 和 2025 经历仍标记为示例内容，请在公开宣传前替换为真实经历。网站中的 PDF 会随公开网站一起对外提供访问，请确保你拥有发布权限。
