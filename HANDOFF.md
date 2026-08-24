# Voyageer — 交接文档

## 项目概况

| 项 | 值 |
|---|---|
| 品牌名 | Voyageer |
| 品类 | Travel Organization 旅行整理系统 |
| 技术栈 | Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand + lucide-react |
| 工作目录 | `E:\web\web38` |
| 产品数 | 70 个 (含 1 个 $4.99 引流品) |
| 分类数 | 8 个 |
| 页面数 | 93 页 (全部 SSG 静态生成) |
| 图片 | 350 张全部本地化 (`public/images/products/`) |
| 构建 | `npx next build` 通过，0 错误 |

---

## 当前完成状态

### ✅ 已完成

1. **项目初始化**: Next.js 16 + TypeScript + Tailwind v4 + Framer Motion + Zustand + lucide-react
2. **设计系统**: 深翠绿 #1A3C34 + 暖琥珀 #E8A33D + 暖雾白 #FAF8F3, Familjen Grotesk + Manrope 字体
3. **产品数据**: 70 个真实产品从 Shopify 抓取 (Nomatic/Calpak/Tomtoc/Dagne Dover/Wandrd/Tombihn/Herschel), 标题与分类强匹配 (0 不匹配)
4. **图片本地化**: 350 张图片全部下载到 `public/images/products/`, 0 张远程图
5. **核心组件**: Header (sticky) / Footer / CartDrawer (居中弹窗) / ProductCard / ProductDetailClient / PaymentIcons (纯SVG) / CookieBanner / ToastContainer / ScrollReveal / NewsletterForm / ShopClient / ContactForm / ConfirmationContent
6. **首页**: 8 区段 (Hero→Trust→Categories→Featured→Guide→Stats→Story→Newsletter) + Framer Motion 动画
7. **Shop 页**: 分类筛选 + Suspense 懒加载 + 产品网格
8. **产品详情**: generateStaticParams 预生成 70 页 + 图片画廊 + 变体选择
9. **购物车**: Zustand 状态管理 + 数量增减 + 免运费门槛 + CartDrawer
10. **结账**: 三步表单 (联系→地址→审核) + 订单确认页 + 清空购物车
11. **登录/注册**: 前端表单 + 密码匹配验证 + 后端接口预留
12. **9 个政策页**: Shipping / Returns(7天) / Refund / Privacy(CCPA) / Terms(JAMS) / Warranty(1yr/90day) / Cookie / Prop65 / Accessibility
13. **About / Contact / FAQ** 页
14. **sitemap.ts + robots.txt + icon.svg**
15. **合规审计**: 无 "30-day" / 无 demo 文字 / 无社媒按钮 / 7天退货 / JAMS仲裁 / CCPA / Prop 65

### ⚠️ 需后续处理

1. **metadataBase warning**: 部署后在 `src/app/layout.tsx` 的 metadata 中添加 `metadataBase: new URL("https://voyageer.com")`
2. **占位符替换**: 见下方清单
3. **分类不均**: medicine-organizers (2) 和 shoe-bags (2) 产品偏少, 可考虑补充或删除这两个分类
4. **First Aid Kit 产品**: `travel-first-aid-kit-compact` 是手动添加的, 图片借用自 Sanitizing Spray, 后续应替换为真实产品
5. **部分 replacement kit 产品**: business-travel 中有几个 "Replacement Kit" 产品 (如轮子替换件), 不太适合作为独立产品销售, 后续可替换

---

## 文件结构

```
E:\web\web38\
├── src/
│   ├── app/
│   │   ├── layout.tsx          # 根布局 (字体/Header/Footer/CartDrawer/CookieBanner/Toast)
│   │   ├── globals.css         # 设计系统 (CSS变量/keyframes/工具类)
│   │   ├── page.tsx            # 首页 (8区段)
│   │   ├── sitemap.ts          # 自动 sitemap
│   │   ├── shop/
│   │   │   ├── page.tsx        # Shop 页 (服务端)
│   │   │   └── loading.tsx     # Suspense 骨架屏
│   │   ├── product/[slug]/page.tsx  # 产品详情 (generateStaticParams)
│   │   ├── cart/page.tsx       # 购物车页
│   │   ├── checkout/
│   │   │   ├── page.tsx        # 三步结账
│   │   │   └── confirmation/page.tsx  # 订单确认
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── policies/           # 9 个政策页
│   │   │   ├── shipping/page.tsx
│   │   │   ├── returns/page.tsx
│   │   │   ├── refund/page.tsx
│   │   │   ├── privacy/page.tsx
│   │   │   ├── terms/page.tsx
│   │   │   ├── warranty/page.tsx
│   │   │   ├── cookie/page.tsx
│   │   │   ├── prop65/page.tsx
│   │   │   └── accessibility/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   └── faq/page.tsx
│   ├── components/
│   │   ├── layout/             # Header / Footer / CookieBanner
│   │   ├── product/            # ProductCard / ProductDetailClient
│   │   ├── cart/               # CartDrawer
│   │   ├── payment/            # PaymentIcons (纯SVG)
│   │   ├── animations/         # ScrollReveal
│   │   └── ui/                 # ToastContainer / ProductGrid / ShopClient / NewsletterForm / ContactForm / ConfirmationContent
│   ├── config/
│   │   └── site.ts             # 站点配置 + 分类定义 + navLinks + policyLinks
│   └── lib/
│       ├── types.ts            # TypeScript 接口
│       ├── store.ts            # Zustand (cart + toast)
│       ├── utils.ts            # formatPrice / slugify / 常量
│       └── data/
│           └── products.ts     # 70 个产品 + 查询函数
├── public/
│   ├── images/products/        # 350 张本地图片 (p0000.jpg ~ p0348.jpg)
│   ├── robots.txt
│   └── icon.svg
├── scripts/                    # 数据抓取/处理脚本 (不部署)
│   ├── fetch-products.mjs
│   ├── fetch-more.mjs
│   ├── fix-products.mjs
│   ├── recategorize.mjs
│   ├── process-all.mjs
│   ├── process-final.mjs
│   ├── fix-dups.mjs
│   ├── download-images-v3.mjs
│   └── download-images-fast.mjs
├── next.config.ts              # images.unoptimized: true
├── package.json
├── tsconfig.json
└── AGENTS.md                   # Next.js agent 规则
```

---

## 关键配置

### 站点配置 (`src/config/site.ts`)
- 公司名: Voyageer Inc.
- 地址: 123 Market Street, Suite 400, San Francisco, CA 94103
- 邮箱: support@voyageer.com
- 电话: [PHONE_PLACEHOLDER]
- 免运费门槛: $75
- 税率: 8%

### 分类定义 (8个)
1. packing-cubes (Package) — 15 产品
2. shoe-bags (Footprints) — 2 产品
3. toiletry-organizers (Droplets) — 15 产品
4. document-holders (Wallet) — 12 产品
5. luggage-dividers (LayoutGrid) — 4 产品
6. laundry-bags (Shirt) — 5 产品
7. medicine-organizers (Pill) — 2 产品
8. business-travel (Briefcase) — 15 产品

### 引流品
- Slug: `voyageer-luggage-tag-set`
- 价格: $4.99 (compareAtPrice: $12.99)
- 分类: document-holders
- 图片: 使用 Nomatic Luggage Tag 真实图片 (本地 p0018.png, p0019.png)

---

## 占位符清单 (部署前替换)

| 占位符 | 位置 | 说明 |
|---|---|---|
| `[PHONE_PLACEHOLDER]` | `config/site.ts` | 客服电话 |
| `support@voyageer.com` | `config/site.ts` | 邮箱 (可保留或替换) |
| `123 Market Street, Suite 400, San Francisco, CA 94103` | `config/site.ts` | 公司地址 |
| `Voyageer Inc.` | `config/site.ts` | 公司法律名称 |
| `https://voyageer.com` | `config/site.ts` | 域名 |
| 无支付网关密钥 | 需添加 | Stripe/PayPal API keys |
| 无 SMTP 配置 | 需添加 | 邮件服务 |
| 无 Analytics ID | 需添加 | Google Analytics |
| 无 Pixel ID | 需添加 | Facebook Pixel |

---

## 后端接口预留

以下页面已预留后端接口，部署后对接即可：

| 功能 | 当前状态 | 预期 API |
|---|---|---|
| 登录 | 前端表单 + Toast | `POST /api/auth/login` |
| 注册 | 前端表单 + 密码验证 | `POST /api/auth/register` |
| 结账 | 三步表单 + 确认页 | `POST /api/checkout` |
| 联系表单 | 前端表单 + Toast | `POST /api/contact` |
| 订阅 | 前端表单 + Toast | `POST /api/newsletter` |
| 购物车 | Zustand (localStorage) | 可保持前端状态或对接 `POST /api/cart` |

---

## 常用命令

```bash
# 开发预览
cd E:\web\web38 && npx next dev

# 构建验证
cd E:\web\web38 && npx next build

# 重新抓取产品 (如需)
cd E:\web\web38 && node scripts/process-final.mjs

# 下载图片 (如需)
cd E:\web\web38 && node scripts/download-images-v3.mjs
```

---

## Codex 新对话提示词

复制以下提示词到 Codex 新对话中继续工作：

---

我在 `E:\web\web38` 有一个已完成的 Next.js 16 电商网站项目 (Voyageer — 旅行整理系统)。项目已完成前端搭建，70个产品数据，9个政策页，图片全部本地化，构建通过。请阅读 `HANDOFF.md` 了解完整交接信息。

现在我需要你帮我做以下后续工作：

1. **部署准备**: 
   - 在 `src/app/layout.tsx` 添加 `metadataBase: new URL("https://voyageer.com")` 消除 warning
   - 检查所有占位符并准备替换清单

2. **后端对接**:
   - 创建 `src/app/api/` 目录结构
   - 实现以下 API 路由 (先做 mock 返回):
     - `POST /api/auth/login` — 返回 mock user token
     - `POST /api/auth/register` — 返回 mock user token
     - `POST /api/checkout` — 返回 mock order confirmation
     - `POST /api/contact` — 返回 success
     - `POST /api/newsletter` — 返回 success

3. **产品优化**:
   - medicine-organizers 只有2个产品，shoe-bags 只有2个产品
   - 考虑从更多 Shopify 店铺抓取补充，或删除这两个分类并全站清理
   - 如果删除分类，需同步更新: config/site.ts, lib/data/products.ts, 首页分类瓷砖, Footer, Shop页

4. **SEO优化**:
   - 为每个产品页添加 structured data (JSON-LD Product schema)
   - 添加 Open Graph 图片
   - 优化 metadata

5. **性能优化**:
   - 图片懒加载
   - Bundle 分析
   - LCP 优化

请先阅读 `HANDOFF.md` 和 `AGENTS.md`，然后开始工作。每一步都先确认再执行。
