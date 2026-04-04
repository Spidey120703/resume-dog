# 🐕 Resume Dog - 简历狗

一款完全复刻[简历猫](https://jianlimao.com/)的网站，包含前后端的完整功能，技术栈基本复刻原网站。<br>
> 目前暂无预览站点，推荐自行部署，未来会在 Releases 中发布集成 Node.js 环境和 Nginx 服务的压缩包，内置一键启动和关闭脚本，方便部署

### ⚠ 注意

在启动服务之前，务必检查本机的 3000/tcp 和 8000/tcp 端口均未被占用，这两个端口为前后端服务监听的端口。
Releases 中的集成环境一样要注意。<br>
未来我会提供一键关闭端口占用的脚本，执行之前务必做好其他程序的数据备份。

---

## 💻 前端部分 _Front-end_

### 技术栈
全站采用 Next.js 框架用于纯前端构建，使用 TypeScript + React.js 结合 [Ant Design](https://ant.design/) 组件库开发核心界面，
富文本采用过时的 [Braft Editor](https://github.com/margox/braft-editor)。

### 功能

> 包含简历猫目前已有的大部分功能，目前界面暂未适配移动端

- 支持多账号注册和登录，无明文密码存储，鉴权采用 JWT
- 简历编写、保存和导入导出功能，支持导出 PDF 文档
- 支持多简历管理，支持不同风格的简历模板（目前已主动适配了两款）

### 开发和构建

推荐使用 Yarn 进行包管理，因为要适配依赖老版本 React.js 16 的 Braft Editor，通过 Yarn 能巧妙化解大部分的依赖冲突。

```bash
yarn

# 开发
yarn dev

# 构建
yarn build
```

---

## 🖥 后端部分 _Back-end_

### 技术栈
后端采用 TypeScript + Express.js 实现后端完整的 API 功能；<br>
数据库使用 SQLite 方便移动部署和数据备份，采用了 [Prisma](https://www.prisma.io/) 的 ORM 以及其集成的 SQLite 驱动，实现对数据库的数据管理；<br>
简历 PDF 导出功能利用 Chromium 驱动的网页转 PDF 功能，
本站使用 [Puppeteer](https://pptr.dev/) 库集成的驱动 Chrome Headless 功能。

### 开发和构建

```bash
npm i

# 首次运行，务必要下载 Puppeteer 集成的 Chrome Headless
npm run puppeteer:install

# 运行和开发
npm run start

# 构建
npm run build

# 清理构建内容
npm run clean

# 重构建，清理+构建
npm run rebuild
```

> Prisma 相关的脚本暂不赘述，具体可参考 package.json