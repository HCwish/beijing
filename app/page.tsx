import Link from "next/link";
import type { CSSProperties } from "react";

const downloadLinks = {
  windows: "https://vpro.9865398.xyz/download/latest-windows.zip",
  android: "https://vpro.9865398.xyz/download/latest-android.apk"
};

const siteLinks = [
  { name: "YouTube", domain: "youtube.com", href: "https://www.youtube.com", brand: "youtube" },
  { name: "ChatGPT", domain: "chatgpt.com", href: "https://chatgpt.com", brand: "chatgpt" },
  { name: "Claude", domain: "claude.ai", href: "https://claude.ai", brand: "claude" },
  { name: "Netflix", domain: "netflix.com", href: "https://www.netflix.com", brand: "netflix" },
  { name: "Google", domain: "google.com", href: "https://www.google.com", brand: "google" },
  { name: "Gmail", domain: "gmail.com", href: "https://mail.google.com", brand: "gmail" }
] as const;

const panels = [
  {
    id: "scope",
    tone: "cosmic",
    art: "scope",
    title: "国内访问国外",
    lines: ["仅支持人在国内使用", "不含港澳台", "不支持人在国外访问国内网站", "官方 App 已上线"],
    downloads: true
  },
  {
    id: "private",
    tone: "light",
    art: "private",
    title: "私人环境",
    lines: ["一人一服", "不和陌生人共享资源", "边界更清楚"]
  },
  {
    id: "devices",
    tone: "blue",
    art: "devices",
    title: "设备支持",
    lines: ["Windows 和安卓可使用官方 App", "苹果 iOS 仅支持 Shadowrocket", "付款前建议先确认设备和网络环境"]
  },
  {
    id: "flow",
    tone: "light",
    art: "flow",
    title: "开通流程",
    lines: ["选择配置", "确认付款", "留下联系方式", "我们主动联系你"]
  }
] as const;

const reviews = [
  ["135*****", "开通速度很快", "说明清楚", "按步骤就能用"],
  ["188*****", "新手也能看懂", "远程讲得细", "服务很稳"],
  ["156*****", "懒人模式省心", "交付后直接照着用", "体验不错"],
  ["177*****", "换设备时也有说明", "回复及时", "边界清楚"],
  ["139*****", "比共享资源稳定", "长期使用更安心", "配置讲得明白"],
  ["182*****", "先确认设备再开通", "流程简单", "适合长期用"]
];

const faqs = [
  {
    question: "付款前需要确认什么",
    answer: ["建议先确认设备和网络环境", "Windows 和安卓可使用官方 App", "苹果系统仅支持 Shadowrocket"]
  },
  {
    question: "支持人在国外访问国内网站吗",
    answer: ["不支持", "仅支持人在国内访问国外网站", "不含港澳台"]
  },
  {
    question: "不满意可以退款吗",
    answer: [
      "未开始配置前可申请退款",
      "一旦服务器购买环境配置或远程服务开始",
      "将产生实际成本",
      "原则上不支持无理由退款",
      "若因我们配置错误导致无法使用",
      "会协助排查处理"
    ]
  }
];

export default function Home() {
  return (
    <main className="vpro-home min-h-screen">
      <header className="site-header fixed left-0 right-0 top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="#" className="brand-lockup text-white" aria-label="VPRO 首页">
            <VproMark id="header" className="brand-mark" />
            <span>VPRO</span>
          </a>
          <nav className="flex items-center gap-2">
            <a href="https://ip.net.coffee" target="_blank" rel="noreferrer" className="nav-pill nav-pill-ghost">
              IP 检测
            </a>
            <Link href="/card" className="nav-pill nav-pill-solid">
              咨询我们
            </Link>
          </nav>
        </div>
      </header>

      <section className="hero-minimal relative min-h-[100svh] overflow-hidden text-white">
        <div className="hero-stars" aria-hidden="true" />
        <div className="hero-lines" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-5 pb-20 pt-28 text-center sm:px-8 lg:px-10">
          <div className="hero-symbol-shell" aria-hidden="true">
            <VproMark id="hero" className="hero-symbol" />
          </div>
          <h1 className="hero-title hero-title-shrink mt-10 font-semibold leading-none">
            搭建私人VPN
          </h1>
          <p className="mt-8 text-xl font-medium leading-9 text-[#f7e1b3] sm:text-2xl">
            <LineText lines={["VPRO 不卖公共节点", "帮你搭建只给本人使用的私人 VPN 环境"]} />
          </p>
          <p className="mt-6 text-base leading-8 text-[rgba(255,255,255,0.68)] sm:text-lg">
            <LineText lines={["适合人在国内访问国外网站", "不支持人在国外访问国内网站", "官方 App 已上线"]} />
          </p>
          <div className="scroll-cue mt-12" aria-label="向上滑动浏览详情">
            <span>向上滑动浏览详情</span>
            <i />
          </div>
        </div>
      </section>

      <section className="feature-gallery px-4 py-4 sm:px-5">
        <div className="grid gap-4 lg:grid-cols-2">
          {panels.map((panel) => (
            <FeaturePanel key={panel.id} panel={panel} />
          ))}
        </div>
      </section>

      <section id="sites" className="site-band px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="常用国际网站" lines={["开启后可用于访问常见国际网站", "点击图标可前往官网"]} />
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {siteLinks.map(({ name, domain, href, brand }, index) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="site-link scroll-reveal"
                style={{ "--delay": `${index * 0.05}s` } as CSSProperties}
              >
                <span className="site-icon">
                  <BrandIcon brand={brand} name={name} />
                </span>
                <span>
                  <strong>{name}</strong>
                  <small>{domain}</small>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="reviews-band overflow-hidden px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="用户反馈" lines={["来自已开通用户的正向评价", "头像已做模糊处理"]} />
          <div className="mt-12 flex overflow-hidden">
            <div className="review-marquee flex min-w-max gap-4">
              {[...reviews, ...reviews].map(([name, ...lines], index) => (
                <article key={`${name}-${index}`} className="review-card">
                  <div className="flex items-center gap-3">
                    <div className="review-avatar">
                      <span className={`avatar-gradient avatar-${index % 4}`} />
                    </div>
                    <p className="font-semibold text-[#1d1d1f]">{name}</p>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-[#515154]">
                    <LineText lines={lines} />
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="faq-band px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <SectionHeading title="问答环节" lines={["开通前把关键问题说清楚", "请按合法合规用途使用"]} />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {faqs.map((faq) => (
              <article key={faq.question} className="faq-card scroll-reveal">
                <h3>{faq.question}</h3>
                <p>
                  <LineText lines={faq.answer} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-white px-5 py-10 text-center text-xs leading-6 text-[#6e6e73] sm:px-8">
        <p>
          <LineText
            lines={[
              "本服务仅限合法合规的个人学习办公资料查询和日常网络访问使用",
              "禁止用于诈骗攻击盗号垃圾注册传播违法内容侵犯他人权益或其他非法用途",
              "因个人违规使用产生的责任由使用者自行承担"
            ]}
          />
        </p>
        <p className="mt-5">© 2026 VPRO.</p>
      </footer>
    </main>
  );
}

function FeaturePanel({ panel }: { panel: (typeof panels)[number] }) {
  const isDark = panel.tone === "cosmic";

  return (
    <section id={panel.id} className={`feature-panel scroll-reveal feature-panel-${panel.tone}`}>
      <div className="panel-scan" aria-hidden="true" />
      <div className="relative z-10 flex h-full flex-col items-center px-6 py-14 text-center sm:px-10">
        <h2 className={`feature-title ${isDark ? "text-[#f7e1b3]" : "text-[#1d1d1f]"}`}>{panel.title}</h2>
        <p className={`mt-4 text-lg leading-8 ${isDark ? "text-[rgba(255,255,255,0.72)]" : "text-[#515154]"}`}>
          <LineText lines={panel.lines} />
        </p>
        {"downloads" in panel && panel.downloads ? (
          <div className="download-inline mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={downloadLinks.windows} className="download-button">
              Windows
            </a>
            <a href={downloadLinks.android} className="download-button">
              安卓
            </a>
          </div>
        ) : null}
        <div className="mt-auto w-full pt-12">
          <PanelArt type={panel.art} />
        </div>
      </div>
    </section>
  );
}

function PanelArt({ type }: { type: string }) {
  if (type === "scope") {
    return (
      <div className="panel-art scope-art">
        <span className="earth" />
        <span className="path path-one" />
        <span className="path path-two" />
        <span className="scope-node scope-node-one" />
        <span className="scope-node scope-node-two" />
        <span className="scope-label">CN</span>
        <span className="scope-label scope-label-two">GLOBAL</span>
      </div>
    );
  }

  if (type === "private") {
    return (
      <div className="panel-art private-art">
        <span className="server-core" />
        <span className="orbit orbit-one" />
        <span className="orbit orbit-two" />
        <span className="node node-one" />
        <span className="node node-two" />
        <span className="node node-three" />
      </div>
    );
  }

  if (type === "devices") {
    return (
      <div className="panel-art devices-art">
        <span className="device desktop" />
        <span className="device phone" />
        <span className="device tablet" />
        <span className="ios-note">iOS Shadowrocket</span>
      </div>
    );
  }

  return (
    <div className="panel-art flow-art">
      {["选择配置", "确认付款", "留下联系方式", "开通"].map((step, index) => (
        <span key={step} className="flow-chip" style={{ "--delay": `${index * 0.38}s` } as CSSProperties}>
          {step}
        </span>
      ))}
    </div>
  );
}

function SectionHeading({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="mx-auto max-w-3xl text-center scroll-reveal">
      <h2 className="section-heading">{title}</h2>
      <p className="mt-5 text-lg leading-8 text-[#515154]">
        <LineText lines={lines} />
      </p>
    </div>
  );
}

function VproMark({ id, className }: { id: string; className: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="VPRO 图形标识">
      <defs>
        <linearGradient id={`gold-${id}`} x1="18" y1="12" x2="102" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff4cb" />
          <stop offset="0.34" stopColor="#d6a85a" />
          <stop offset="0.68" stopColor="#fff0bd" />
          <stop offset="1" stopColor="#9c6b2e" />
        </linearGradient>
        <linearGradient id={`edge-${id}`} x1="20" y1="16" x2="108" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff7d6" />
          <stop offset="0.5" stopColor="#f0b86a" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <path
        d="M17 24h33c8 0 13 8 9 15L36 78 13 38c-4-7 1-14 4-14z"
        fill={`url(#gold-${id})`}
        opacity="0.96"
      />
      <path
        d="M58 24h45c8 0 12 8 8 15L75 99c-4 7-14 7-18 0L37 64c-4-7 1-15 9-15h18L50 72c-3 6 1 12 8 12h6l34-60H58z"
        fill={`url(#gold-${id})`}
      />
      <path
        d="M58 24h45c8 0 12 8 8 15L75 99c-4 7-14 7-18 0L37 64c-4-7 1-15 9-15h18"
        fill="none"
        stroke={`url(#edge-${id})`}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        opacity="0.82"
      />
    </svg>
  );
}

function BrandIcon({ brand, name }: { brand: (typeof siteLinks)[number]["brand"]; name: string }) {
  if (brand === "youtube") {
    return (
      <svg viewBox="0 0 64 64" role="img" aria-label={`${name} 图标`} className="brand-svg">
        <rect x="6" y="15" width="52" height="34" rx="8" fill="#ff0000" />
        <path d="M27 24l15 8-15 8z" fill="#ffffff" />
      </svg>
    );
  }

  if (brand === "chatgpt") {
    return (
      <svg viewBox="0 0 64 64" role="img" aria-label={`${name} 图标`} className="brand-svg">
        <circle cx="32" cy="32" r="25" fill="#111827" />
        <path
          d="M32 14c5 0 8 3 9 7 4 1 7 4 7 9 0 4-2 7-5 9 0 5-4 9-9 9-4 0-7-2-9-5-5 0-9-4-9-9 0-4 2-7 5-9 0-6 5-11 11-11z"
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
        />
        <path
          d="M24 26l8-5 8 5v10l-8 5-8-5z"
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
        />
      </svg>
    );
  }

  if (brand === "claude") {
    return (
      <svg viewBox="0 0 64 64" role="img" aria-label={`${name} 图标`} className="brand-svg">
        <rect x="8" y="8" width="48" height="48" rx="12" fill="#d97757" />
        <path d="M32 15l5 13 13 4-13 4-5 13-5-13-13-4 13-4z" fill="#fff7ed" />
      </svg>
    );
  }

  if (brand === "netflix") {
    return (
      <svg viewBox="0 0 64 64" role="img" aria-label={`${name} 图标`} className="brand-svg">
        <rect x="11" y="8" width="42" height="48" rx="8" fill="#111111" />
        <path d="M18 13h9v38h-9z" fill="#e50914" />
        <path d="M37 13h9v38h-9z" fill="#e50914" />
        <path d="M26 13h9l11 38h-9z" fill="#b20710" />
      </svg>
    );
  }

  if (brand === "google") {
    return (
      <svg viewBox="0 0 64 64" role="img" aria-label={`${name} 图标`} className="brand-svg">
        <path d="M52 33c0-2-.2-4-.6-5.8H32v11h11.1c-.8 4-3.4 7.2-7.1 9.1v7.3h9.2C50.6 49.6 52 42.2 52 33z" fill="#4285f4" />
        <path d="M32 54c7.3 0 13.4-2.4 17.9-6.5l-9.2-7.3c-2.5 1.7-5.6 2.7-8.7 2.7-6.7 0-12.4-4.5-14.4-10.6H8v7.5C12.4 48.2 21.5 54 32 54z" fill="#34a853" />
        <path d="M17.6 32.3c-.5-1.6-.8-3.2-.8-4.9s.3-3.4.8-4.9V15H8c-2 3.8-3.1 8-3.1 12.4S6 36 8 39.8z" fill="#fbbc05" />
        <path d="M32 12c4 0 7.6 1.4 10.4 4.1l7.8-7.8C45.4 3.8 39.3 1.3 32 1.3 21.5 1.3 12.4 7.1 8 15l9.6 7.5C19.6 16.4 25.3 12 32 12z" fill="#ea4335" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" role="img" aria-label={`${name} 图标`} className="brand-svg">
      <rect x="8" y="14" width="48" height="36" rx="6" fill="#ffffff" stroke="#d93025" strokeWidth="4" />
      <path d="M12 18l20 16 20-16" fill="none" stroke="#d93025" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
      <path d="M12 48V23l20 16 20-16v25" fill="none" stroke="#fbbc04" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
    </svg>
  );
}

function LineText({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </>
  );
}
