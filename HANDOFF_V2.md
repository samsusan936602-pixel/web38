# Voyageer — 交接文档 V2

## 项目概况

| 项 | 值 |
|---|---|
| 品牌名 | Voyageer |
| 品类 | Travel Organization 旅行整理系统 |
| 技术栈 | Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand + lucide-react |
| 工作目录 | `E:\web\web38` |
| 产品数 | 66 个 (含 1 个 $4.99 引流品) |
| 分类数 | 6 个 |
| 页面数 | 94 页 (全部 SSG 静态生成 + 5 API 路由) |
| 图片 | 350 张全部本地化 (`public/images/products/`) |
| 构建 | `npx next build` 通过，0 错误 |

---

## V2 新增/变更内容

### ✅ 已完成

#### 1. 部署准备
- `src/app/layout.tsx` 添加 `metadataBase: new URL("https://voyageer.com")` 消除 warning
- 添加 Open Graph 图片 (`/images/products/p0347.jpg`)
- 添加 Twitter card 图片
- 添加 `robots: { index: true, follow: true }`

#### 2. 后端对接 — 5 个 mock API 路由

| 路由 | 文件 | 请求体 | 返回 |
|---|---|---|---|
| `POST /api/auth/login` | `src/app/api/auth/login/route.ts` | `{ email, password }` | `{ success, user: {id, email, name}, token, expiresIn }` |
| `POST /api/auth/register` | `src/app/api/auth/register/route.ts` | `{ email, password, name }` | `{ success, user, token, expiresIn }` |
| `POST /api/checkout` | `src/app/api/checkout/route.ts` | `{ items[], contact, shippingAddress }` | `{ success, order: {id, status, items, totals, estimatedDelivery} }` |
| `POST /api/contact` | `src/app/api/contact/route.ts` | `{ name, email, subject, message }` | `{ success, message, ticketId }` |
| `POST /api/newsletter` | `src/app/api/newsletter/route.ts` | `{ email }` | `{ success, message }` |

所有 API 路由：
- 使用 `NextRequest` / `NextResponse`
- 包含参数验证 + 错误处理
- 返回标准 JSON 格式
- 标注了 mock 返回位置，后续替换真实后端即可

#### 3. 前端表单对接

所有 5 个前端表单已从 mock toast 升级为真实 fetch 调用：

| 组件 | API | 改动 |
|---|---|---|
| `src/app/auth/login/page.tsx` | `/api/auth/login` | fetch + loading 状态 + error 处理 + localStorage 存 token |
| `src/app/auth/register/page.tsx` | `/api/auth/register` | fetch + loading 状态 + error 处理 + localStorage 存 token |
| `src/app/checkout/page.tsx` | `/api/checkout` | fetch + placingOrder 状态 + error 处理 + 跳转确认页使用 API 返回 orderId |
| `src/components/ui/ContactForm.tsx` | `/api/contact` | fetch + loading 状态 + error 处理 + 显示返回消息 |
| `src/components/ui/NewsletterForm.tsx` | `/api/newsletter` | fetch + loading 状态 + error 处理 + 邮箱验证 |

#### 4. 产品优化 — 删除 2 个弱分类

**删除的分类**: `medicine-organizers` (2产品) 和 `shoe-bags` (2产品)

**删除的产品**:
- vy3 — Sanitizing Spray (medicine-organizers)
- vy47 — Light-T02 Travel Shoe Bag (shoe-bags)
- vy66 — Herschel Heritage™ Shoe Bag (shoe-bags)
- vy70 — Travel First Aid Kit - Compact (medicine-organizers)

**同步更新的文件**:
- `src/config/site.ts` — 移除 2 个分类定义 (8→6)
- `src/lib/data/products.ts` — 移除 4 个产品 (70→66)
- `src/app/page.tsx` — 移除 `Footprints`, `Pill` 图标 import 和 iconMap 条目
- `src/components/ui/ShopClient.tsx` — 同上
- Footer / Header — 自动从 categories 数组渲染，无需手动改

**当前 6 个分类**:
1. packing-cubes (Package) — 15 产品
2. toiletry-organizers (Droplets) — 15 产品
3. document-holders (Wallet) — 12 产品
4. luggage-dividers (LayoutGrid) — 4 产品
5. laundry-bags (Shirt) — 5 产品
6. business-travel (Briefcase) — 15 产品

#### 5. SEO 优化

**JSON-LD Product Schema** (`src/app/product/[slug]/page.tsx`):
- 每个产品页注入 `<script type="application/ld+json">`
- 包含: name, description, image[], sku, brand, category, offers (price, availability, itemCondition)

**Metadata 增强**:
- 产品页 `generateMetadata`: canonical URL + 完整 OG image + Twitter card
- Shop 页: canonical + OG metadata
- 根 layout: OG image + Twitter image + robots 指令

#### 6. 性能优化

- `ProductCard` 图片: `loading="lazy"`
- `ProductDetailClient` 缩略图: `loading="lazy"`，主图首张 `priority={activeImage === 0}`
- `next.config.ts`: `optimizePackageImports: ["lucide-react", "framer-motion"]` 减少 bundle
- `next.config.ts`: `formats: ["image/avif", "image/webp"]` 图片格式优化

---

## 当前文件结构

```
E:\web\web38\
├── src/
│   ├── app/
│   │   ├── api/                    # ★ 新增 API 路由
│   │   │   ├── auth/login/route.ts
│   │   │   ├── auth/register/route.ts
│   │   │   ├── checkout/route.ts
│   │   │   ├── contact/route.ts
│   │   │   └── newsletter/route.ts
│   │   ├── layout.tsx              # 更新: metadataBase + OG + Twitter + robots
│   │   ├── globals.css
│   │   ├── page.tsx                # 更新: 移除 Footprints/Pill
│   │   ├── sitemap.ts
│   │   ├── shop/page.tsx           # 更新: canonical + OG metadata
│   │   ├── product/[slug]/page.tsx # 更新: JSON-LD + canonical + OG + Twitter
│   │   ├── cart/page.tsx
│   │   ├── checkout/
│   │   │   ├── page.tsx            # 更新: fetch /api/checkout
│   │   │   └── confirmation/page.tsx
│   │   ├── auth/
│   │   │   ├── login/page.tsx      # 更新: fetch /api/auth/login
│   │   │   └── register/page.tsx   # 更新: fetch /api/auth/register
│   │   ├── policies/               # 9 个政策页
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   └── faq/page.tsx
│   ├── components/
│   │   ├── layout/                 # Header / Footer / CookieBanner
│   │   ├── product/                # ProductCard (lazy) / ProductDetailClient (lazy+priority)
│   │   ├── cart/                   # CartDrawer
│   │   ├── payment/                # PaymentIcons
│   │   ├── animations/             # ScrollReveal
│   │   └── ui/                     # ToastContainer / ProductGrid / ShopClient (updated) / NewsletterForm (updated) / ContactForm (updated) / ConfirmationContent
│   ├── config/
│   │   └── site.ts                 # 更新: 6 个分类 (原 8 个)
│   └── lib/
│       ├── types.ts
│       ├── store.ts
│       ├── utils.ts
│       └── data/
│           └── products.ts         # 更新: 66 个产品 (原 70 个)
├── public/
│   ├── images/products/            # 350 张本地图片
│   ├── robots.txt
│   └── icon.svg
├── scripts/
│   └── remove-cats.py              # ★ 分类清理脚本
├── next.config.ts                  # 更新: optimizePackageImports + formats
├── package.json
├── tsconfig.json
├── HANDOFF.md                      # 原始交接文档
└── HANDOFF_V2.md                   # 本文档
```

---

## 仍需后续处理

| # | 项目 | 说明 | 优先级 |
|---|---|---|---|
| 1 | 占位符替换 | `[PHONE_PLACEHOLDER]`, 公司地址, 法律名称等 — 见 HANDOFF.md 占位符清单 | 部署前必做 |
| 2 | 支付网关 | API 路由目前为 mock，需对接 Stripe/PayPal | 部署前必做 |
| 3 | SMTP 配置 | `/api/contact` 目前不发送邮件 | 部署前必做 |
| 4 | 用户认证持久化 | token 存 localStorage，需对接 httpOnly cookie + 中间件 | 部署前必做 |
| 5 | Analytics | Google Analytics / Facebook Pixel ID 未添加 | 部署后 |
| 6 | 替换产品图片 | `travel-first-aid-kit-compact` 已删除，无残留问题；但部分 replacement kit 产品仍在 | 低优先级 |
| 7 | Bundle 分析 | 已添加 `optimizePackageImports`，但未做详细 bundle 分析报告 | 可选 |
| 8 | LCP 测量 | 已优化图片懒加载，但未跑 Lighthouse 实测 | 部署后 |

---

## 常用命令

```bash
# 开发预览
cd E:\web\web38 && npx next dev

# 构建验证
cd E:\web\web38 && npx next build

# Bundle 分析 (如需)
cd E:\web\web38 && npx next build --profile
```

---

## API 路由替换指南

所有 API 路由文件中标注了 `// Mock:` 注释，替换为真实后端时：

1. **Login/Register**: 替换为数据库查询 + bcrypt 密码验证 + JWT 签发
2. **Checkout**: 对接 Stripe Payment Intent + 创建数据库订单记录
3. **Contact**: 对接 SMTP (Resend/SendGrid) 发送邮件
4. **Newsletter**: 对接 Mailchimp/Klaviyo API 订阅
