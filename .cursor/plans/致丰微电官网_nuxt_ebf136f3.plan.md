---
name: 致丰微电官网 Nuxt
overview: 在当前空目录下从零搭建「致丰微电器」企业官网：Nuxt 3 前端（含响应式与三语 i18n）+ Nitro API + MongoDB 内容存储与简易后台管理，文案先用 mock，UI 走简洁中式企业风（参考 bears.com.cn 的信息层级与留白）。
todos:
  - id: init-nuxt
    content: 在当前目录初始化 Nuxt 3，接入 Tailwind/UnoCSS、@nuxtjs/i18n、runtimeConfig 与基础布局
    status: completed
  - id: mongo-models
    content: 设计 Mongo 集合与索引，实现 server/utils 连接与 seed/mock 数据脚本
    status: completed
  - id: public-api-pages
    content: 实现 Nitro 公开 API 与 7 个栏目前台页面（列表/详情），接 i18n 与响应式组件
    status: completed
  - id: admin-auth
    content: 实现管理员登录、鉴权中间件与 /admin CRUD 界面
    status: completed
  - id: i18n-qa
    content: 补全三语 JSON、字体与 overflow 策略，自测三语与三断点
    status: completed
isProject: false
---

# 致丰微电器官网（Vue + Nuxt + MongoDB）实施方案

## 目标与约束

- **前台**：7 个一级菜单（首页、解决方案、产品中心、资源中心、新闻资讯、关于我们、联系我们），**响应式**覆盖手机 / 平板 / 桌面。
- **多语言**：**简体中文（zh-CN）**、**哈萨克语（kk，西里尔文）**、**英文（en）**；支持**手动切换**，可选**根据浏览器 `Accept-Language` 或 IP 地区**做首次默认语言（可配置开关）。
- **排版**：三种文字均 **LTR**；哈萨克语与英文可能出现更长单词——通过 `word-break`、弹性布局（`min-width: 0`）、标题/卡片 **行数限制（line-clamp）** 与 **相对单位（clamp）** 避免溢出；全站引入 **Noto Sans / Noto Sans SC** 等字体保证西里尔与汉字同屏可读。
- **后台**：可编辑各菜单对应栏目下的**结构化内容**（列表页 + 详情、关于页块、联系信息等），初期可与 mock 数据结构一致，便于替换。
- **技术栈**：**Nuxt 3**（Vue 3）+ **MongoDB**（官方驱动或 Mongoose）；部署形态可在文档中说明（本地 Docker Compose 跑 Mongo 即可开发）。

> 说明：需求中「哈萨克斯坦」在实现上按 **哈萨克语 kk** 处理（西里尔字母）；若后续需「俄语」可再增 locale。

---

## 整体架构

```mermaid
flowchart LR
  subgraph client [Browser]
    NuxtPages[Nuxt Pages SSR]
    I18n[nuxt-i18n]
  end
  subgraph server [Nuxt Nitro]
    API[REST API routes]
    Admin[Admin UI]
  end
  subgraph data [MongoDB]
    Col[(Collections)]
  end
  NuxtPages --> API
  Admin --> API
  API --> Col
  I18n --> NuxtPages
```



- **前台**：Nuxt 页面按菜单划分路由（如 `/`、`/solutions`、`/products`…），数据来自 **Nitro 服务端 API**（`server/api/`**），避免把数据库直连暴露到浏览器。
- **后台**：同仓库下 `**/admin` 路由**（或子域名部署时再拆），通过 **Cookie Session 或 JWT** 鉴权，调用同一套 API 做增删改查。

---

## 项目初始化（建议落盘到当前目录）

1. 使用 `nuxi init` 在当前目录创建 **Nuxt 3** 项目（`app/` 或默认结构以官方模板为准）。
2. 集成 **[@nuxtjs/i18n](https://i18n.nuxtjs.org/)**：`strategy: 'prefix_except_default'`（默认语言无前缀，其余带 `/en`、`/kk`），`detectBrowserLanguage` 开启以支持「首次自适应」；**语言切换器**写入 `layouts/default` 或独立 `AppHeader`。
3. 样式：**[@nuxtjs/tailwindcss](https://tailwindcss.nuxtjs.org/)** 或 **UnoCSS**（二选一即可），便于栅格与断点统一；全局 CSS 变量定义**中式企业风**：白/浅灰底、深色字、少量品牌色点缀（红/蓝选一作为主色，与小熊站类似的**大留白 + 清晰分区**）。
4. **MongoDB**：`server/utils/mongo.ts` 单例连接；`.env` 中 `MONGODB_URI`；开发可用 **Docker Compose** 一条命令起 `mongo`（计划内可附示例 `compose.yml`，不强制提交若你不需要）。

---

## 数据模型（MongoDB Collections，与菜单对齐）

采用「**每语种一条文档**」或「**单文档内嵌 translations**」两种之一；推荐 **单集合 + `locale` 字段**（查询简单、后台表单清晰）：


| 集合              | 用途                                      |
| --------------- | --------------------------------------- |
| `site_settings` | 站点名、Logo URL、页脚、联系方式、社交链接（多语言字段）        |
| `solutions`     | 解决方案列表项：标题、摘要、封面、正文、排序                  |
| `products`      | 产品：分类、名称、规格要点、图集、详情                     |
| `resources`     | 资源：下载项（PDF 链接 mock）、标题、类型               |
| `news`          | 新闻：标题、日期、摘要、正文、封面                       |
| `pages`         | 关于我们等**静态块**（block JSON：如 timeline、价值观） |


每条文档包含 `locale: 'zh-CN' \| 'en' \| 'kk'` 与 `updatedAt`。前台 API 按 `locale` 查询；**seed 脚本**写入与前端 mock 一致的数据，便于演示「无后台也能看全站」。

---

## API 设计（Nitro `server/api`）

- **公开只读**：`GET /api/public/home`、`/solutions`、`/products`、`/resources`、`/news`、`/about`、`/contact`（或合并为带 query 的通用列表接口），均带 `locale`（从 cookie / header / query 与 i18n 同步）。
- **管理端**：`POST/PUT/DELETE` 需鉴权；`POST /api/auth/login` 等；管理端对上述集合 CRUD。

鉴权 MVP：**单管理员**账号（`ADMIN_USER` / `ADMIN_PASS_HASH` 存环境变量或 Mongo `users`），密码 **bcrypt**；生产环境务必换强密码与 HTTPS。

---

## 页面与组件结构（与 UI 方向）

参考 [小熊电器官网](https://www.bears.com.cn/) 的**信息架构**（首屏主视觉、产品入口矩阵、新闻列表、页脚服务信息），致丰站可做简化版：

- **布局**：顶栏 Logo + 7 项导航 + 语言切换；移动端 **汉堡菜单**。
- **首页**：Hero（slogan mock）、简要数据条（工厂/销售网络一句话）、解决方案/产品入口卡片、最新新闻 3～6 条。
- **解决方案 / 产品中心 / 资源中心 / 新闻资讯**：列表 + 分页或「加载更多」；详情页动态路由 `[slug]` 或 `[id]`。
- **关于我们**：多段图文块（mock）、时间线可选。
- **联系我们**：表单（可先前端校验 + mock 提交成功提示；真实发邮件可二期接 SMTP）。

所有文案 **i18n JSON**（导航、按钮、通用标签）与 **Mongo 动态内容** 分离：静态 UI 走 `locales/*.json`，业务正文走 API。

---

## 多语言与排版要点（实现清单）

- `html[lang]` 与 `locale` 同步；哈萨克语页面 `lang="kk"`。
- 全局 `font-family`：**Noto Sans** + **Noto Sans SC**（简体），`font-feature-settings` 按需。
- 容器：`max-w-`* + 横向 padding；卡片标题 `line-clamp-2`，正文 `break-words` / `overflow-wrap:anywhere`（英文长 URL 场景）。
- 导航项：平板以下可缩短为图标或折叠，避免哈萨克语过长顶破布局。

---

## 后台管理（MVP）

- 路由：`/admin/login`、`/admin/dashboard`，侧边栏按「解决方案 / 产品 / 资源 / 新闻 / 站点设置 / 关于 / 联系」分模块。
- 列表 + 编辑表单（**按当前编辑语言**切换 locale 下拉或 Tab），保存即写 Mongo。
- 富文本：首版可用 **Markdown textarea** 或轻量编辑器，减少依赖；图片先用 URL 字段 mock。

---

## 目录与关键文件（落地后大致形态）

- `[nuxt.config.ts](nuxt.config.ts)`：`i18n`、`runtimeConfig`（`mongoUri`、admin 相关仅服务端）。
- `[server/utils/mongo.ts](server/utils/mongo.ts)`：连接复用。
- `[server/api/public/*.ts](server/api/public/)`：公开读接口。
- `[server/api/admin/*.ts](server/api/admin/)`：鉴权 + 写接口。
- `[layouts/default.vue](layouts/default.vue)`、`[components/AppHeader.vue](components/AppHeader.vue)`、`[components/AppFooter.vue](components/AppFooter.vue)`
- `[pages/index.vue](pages/index.vue)` … 各栏目页。
- `[locales/zh-CN.json](locales/zh-CN.json)`、`[locales/en.json](locales/en.json)`、`[locales/kk.json](locales/kk.json)`
- `[scripts/seed.mts](scripts/seed.mts)`（可选）：灌入 mock。

---

## 风险与后续扩展

- **地区自适应 IP**：需第三方 GeoIP 或边缘函数，MVP 用 **浏览器语言** 即可；若要坚持 IP，可二期接入。
- **SEO**：Nuxt SSR + 每语种 `hreflang` 可在 `useHead` 中补全。
- **媒体**：大图上 CDN；当前 mock 用占位图即可。

---

## 验收对照


| 需求                | 验收方式                                      |
| ----------------- | ----------------------------------------- |
| 7 项菜单             | 全路由可访问，移动端导航可用                            |
| 后台改内容             | 登录后改一条新闻/产品，前台三语站点刷新可见（按 locale 存）        |
| 三语 + 切换 + 可选自动    | 切换器 + 首次 `Accept-Language`；哈萨克文无乱码、无大面积溢出 |
| 响应式               | 375 / 768 / 1280 宽度下布局正常                  |
| Mock 文案 + 中式简洁 UI | 与设计参考一致的信息层级，无杂乱动效                        |


