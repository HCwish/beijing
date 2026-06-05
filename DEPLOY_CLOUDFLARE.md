# Cloudflare Pages 部署说明

这个项目是静态 Next.js 网站，不需要支付接口。`functions/api/contact.js` 是咨询方式提交接口，需要一起上传。用户联系方式会保存到 Cloudflare KV。

## 上传文件

上传或提交这些文件和目录：

- `app`
- `public`
- `functions`
- `package.json`
- `package-lock.json`
- `next.config.mjs`
- `tailwind.config.ts`
- `postcss.config.mjs`
- `tsconfig.json`
- `next-env.d.ts`
- `.nvmrc`
- `.gitignore`
- `README.md`

不要再上传旧的 `components`、`PAYMENT_SETUP.md`、`MANUAL_PAYMENT_SETUP.md` 或旧付款配置文件，当前项目已经不需要它们。

## 咨询提交通知

`/api/contact` 会接收用户填写的称呼和联系方式，并限制同一 IP 每 5 分钟提交一次。

## 用户信息后台

后台地址：

```text
https://vpro.9865398.xyz/admin
```

后台会显示：

- 称呼
- 联系方式
- 提交时间
- 来源页面

Cloudflare Pages 必须配置这两项：

1. KV namespace binding：`CONTACTS`
2. Environment variable：`ADMIN_PASSWORD`

### 创建 KV 并绑定

1. 打开 Cloudflare。
2. 进入 `Workers & Pages`。
3. 找到左侧或页面里的 `KV` / `Workers KV`。
4. 创建一个 namespace，例如 `VPRO_CONTACTS`。
5. 回到你的 Pages 项目。
6. 进入 `Settings` -> `Functions` -> `KV namespace bindings`。
7. 添加绑定：

```text
Variable name = CONTACTS
KV namespace = VPRO_CONTACTS
```

### 设置后台密码

在 Pages 项目里进入 `Settings` -> `Environment variables`，添加：

```text
ADMIN_PASSWORD=你自己设置的后台密码
```

保存后重新部署。以后访问 `/admin` 输入这个密码即可查看用户提交的信息。

提交内容会写入 Cloudflare Pages 的 Functions 日志；你可以在项目的 Functions 日志里查看 `vpro_contact` 记录。

如果要让提交内容自动通知到你，在 Cloudflare Pages 的环境变量里添加其中一个：

```text
CONTACT_NOTIFY_WEBHOOK=你的通知接口地址
```

或：

```text
QQ_NOTIFY_WEBHOOK=你的通知接口地址
```

如果没有配置通知接口，页面会提示用户同时点击 QQ 或邮箱联系你。

### 如何获取通知接口地址

推荐新手用飞书、企业微信或钉钉的“群机器人 Webhook”：

1. 新建一个只给你自己看的群。
2. 在群设置里添加“自定义机器人”或“群机器人”。
3. 复制机器人给你的 Webhook 地址。
4. 回到 Cloudflare Pages 项目，进入 `Settings` -> `Environment variables`。
5. 新增变量 `CONTACT_NOTIFY_WEBHOOK`，值填刚复制的 Webhook 地址。
6. 保存后重新部署一次。

当前接口会自动识别这些地址：

- 飞书：`https://open.feishu.cn/open-apis/bot/v2/hook/...`
- 企业微信：`https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=...`
- 钉钉：`https://oapi.dingtalk.com/robot/send?access_token=...`

## Cloudflare Pages 构建设置

在 Cloudflare Pages 里填写：

| 配置项 | 内容 |
| --- | --- |
| Framework preset | `Next.js (Static HTML Export)` |
| Build command | `npx next build` |
| Build output directory | `out` |
| Root directory | 留空 |
| Node.js version | `20.17.0` |

如果 Cloudflare 没有 Node.js version 输入框，可以在环境变量里添加：

```text
NODE_VERSION=20.17.0
```

## `No deployment available` 处理

这个提示通常不是页面代码错误，而是 Cloudflare Pages 当前项目没有任何成功部署。按这个顺序检查：

1. 打开 Cloudflare Pages 对应项目。
2. 进入 `Deployments`。
3. 如果没有部署记录，点击重新上传或重新连接仓库。
4. 如果有失败记录，点进去看 Build log。
5. 确认 Build command 是 `npx next build`。
6. 确认 Build output directory 是 `out`。
7. 确认上传/仓库根目录里有 `app`、`public`、`functions`、`package.json`、`package-lock.json`、`next.config.mjs`。

本地已经验证 `npm run build` 可以成功生成 `out`。如果 Cloudflare 仍失败，优先复制它的 Build log 里最后 30 行来定位。

这次日志里的实际失败原因是：

```text
Transforming const/async to the configured target environment ("es5") is not supported yet
```

已经把 `tsconfig.json` 的 `target` 从 `es5` 改成 `ES2022`，并本地验证 `wrangler pages functions build` 通过。

## 当前购买流程

1. 用户在首页了解服务，点击“立即开通”进入 `/products`。
2. 用户在商品页选择服务模式和服务器规格。
3. 点击“立即购买”进入 `/pay`。
4. 点击“去付款”打开指定链接：`https://h5.m.goofish.com/item?forceFlush=1&id=1052728878633&ut_sk=1.aPZoNuzLYkEDAOY9u7z86CFq_12431167_1779462515970.Copy.detail.1052728878633.2218546656173`。
5. 点击“已付款”进入 `/card`。
6. 用户留下 QQ 或邮箱，或直接点击 QQ/邮箱联系开通。

## App 下载文件

下载页面是 `/download`：

- Windows 按钮链接：`https://vpro.9865398.xyz/download/latest-windows.zip`
- 安卓按钮链接：`https://vpro.9865398.xyz/download/latest-android.apk`

如果你要让按钮真正下载文件，需要把文件放在：

- `public/download/latest-windows.zip`
- `public/download/latest-android.apk`

当前代码只负责页面和按钮链接；如果这两个文件还没有上传，按钮会打开 404。

## 绑定域名

1. 打开 Cloudflare Pages 项目。
2. 进入 `Custom domains`。
3. 点击 `Set up a custom domain`。
4. 输入你的域名，例如 `vpro.9865398.xyz`。
5. 按页面提示确认 DNS。
6. 等状态变成 `Active`。

## 常见构建失败原因

1. `app/pay/page.tsx` 没有上传。
2. `public/server-hero.png` 没有上传。
3. Build command 不是 `npx next build`。
4. Build output directory 不是 `out`。
5. 没有上传 `functions/api/contact.js` 和 `functions/api/admin/contacts.js`，导致咨询提交或后台读取不可用。
6. 还上传了旧付款配置文件，导致 Cloudflare 误识别旧接口。
7. Cloudflare 显示 `No deployment available` 通常表示项目还没有成功部署记录，先检查最近一次部署日志是否完成了 `npx next build` 并生成 `out`。
8. `tsconfig.json` 仍是 `target: "es5"`，会导致 Pages Functions 构建失败。
