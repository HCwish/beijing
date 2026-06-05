# VPRO 私人 VPN 网站

这是一个基于 Next.js 和 Tailwind CSS 的静态网站，可部署到 Cloudflare Pages。VPRO 不卖公共节点，而是帮用户搭建只给本人使用的私人 VPN 环境。

当前购买流程很简单：

1. 首页介绍服务，点击“立即开通”进入 `/products`。
2. 商品页选择服务模式和服务器规格。
3. 点击“立即购买”进入 `/pay`。
4. 点击“去付款”打开指定链接。
5. 点击“已付款”进入 `/card`。
6. 用户点击“留下联系方式”，弹出卡片填写称呼和联系方式，网站通过 `/api/contact` 接收提交。

App 下载入口在 `/download`，Windows 按钮指向 `/download/latest-windows.zip`，安卓按钮指向 `/download/latest-android.apk`。

后台查看入口在 `/admin`。需要 Cloudflare Pages 配置：

- KV 绑定：`CONTACTS`
- 环境变量：`ADMIN_PASSWORD`

## 本地运行

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
```

构建完成后会生成 `out` 目录，Cloudflare Pages 的输出目录填写 `out`。

## 主要文件

- `app/page.tsx`：首页介绍
- `app/products/page.tsx`：商品选择页
- `app/pay/page.tsx`：购买确认页
- `app/card/page.tsx`：咨询联系方式页
- `app/download/page.tsx`：App 下载页
- `app/admin/page.tsx`：后台查看用户联系方式
- `functions/api/contact.js`：咨询方式提交接口
- `functions/api/admin/contacts.js`：后台读取用户联系方式接口
- `public/server-hero.png`：首页主视觉图片
- `public/_headers`：Cloudflare Pages 安全响应头
