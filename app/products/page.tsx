"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const serviceModes = [
  {
    name: "全教程模式",
    fee: 298,
    badge: "推荐",
    text: "远程协助，从 0 开始带你完成配置。"
  },
  {
    name: "懒人模式",
    fee: 98,
    badge: "省心",
    text: "配置完成后直接交付使用。"
  }
];

const serverPlans = [
  { name: "入门型", cpu: "1vCPU", memory: "1GB RAM", storage: "20GB SSD", traffic: "3000GB/月", serverFee: 160 },
  { name: "轻量型", cpu: "2vCPU", memory: "2GB RAM", storage: "35GB SSD", traffic: "5000GB/月", serverFee: 255 }
];

export default function ProductsPage() {
  const [modeIndex, setModeIndex] = useState(0);
  const [planIndex, setPlanIndex] = useState(0);
  const selectedMode = serviceModes[modeIndex];
  const selectedPlan = serverPlans[planIndex];
  const totalPrice = selectedMode.fee + selectedPlan.serverFee;

  const buyHref = useMemo(
    () => `/pay?mode=${modeIndex}&plan=${planIndex}`,
    [modeIndex, planIndex]
  );

  return (
    <main className="min-h-screen bg-[#020b18] px-5 py-6 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-bold text-white">
            返回首页
          </Link>
          <span className="text-sm font-bold text-cyan-100">VPRO PRODUCTS</span>
        </header>

        <section className="py-12">
          <div className="text-center">
            <p className="text-sm font-semibold text-cyan-100">选择商品</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-normal sm:text-6xl">
              先选模式，再选服务器
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300">
              最终价格=服务模式价格+服务器年费。默认是全教程模式和入门型服务器。
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="space-y-6">
              <div>
                <p className="mb-3 text-sm font-semibold text-cyan-100">服务模式</p>
                <div className="grid gap-3 md:grid-cols-2">
                  {serviceModes.map((mode, index) => {
                    const isSelected = modeIndex === index;
                    return (
                      <button
                        key={mode.name}
                        type="button"
                        onClick={() => setModeIndex(index)}
                        className={`rounded-lg border p-5 text-left transition focus:outline-none focus:ring-2 focus:ring-cyan-100 ${
                          isSelected ? "border-cyan-100 bg-cyan-200 text-slate-950" : "border-white/10 bg-white/[0.055] text-white hover:bg-white/[0.08]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xl font-black">{mode.name}</p>
                            <p className={`mt-3 text-sm leading-6 ${isSelected ? "text-slate-800" : "text-slate-300"}`}>{mode.text}</p>
                          </div>
                          <span className={`rounded-full px-3 py-1 text-xs font-black ${isSelected ? "bg-slate-950 text-cyan-100" : "bg-white/10 text-cyan-100"}`}>
                            {mode.badge}
                          </span>
                        </div>
                        <p className="mt-5 text-3xl font-black">{mode.fee}元</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold text-cyan-100">服务器规格</p>
                <div className="grid gap-3">
                  {serverPlans.map((plan, index) => {
                    const isSelected = planIndex === index;
                    return (
                      <button
                        key={plan.name}
                        type="button"
                        onClick={() => setPlanIndex(index)}
                        className={`rounded-lg border p-5 text-left transition focus:outline-none focus:ring-2 focus:ring-cyan-100 ${
                          isSelected ? "border-cyan-100 bg-cyan-200 text-slate-950" : "border-white/10 bg-white/[0.055] text-white hover:bg-white/[0.08]"
                        }`}
                      >
                        <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr] md:items-center">
                          <div>
                            <p className="text-sm font-bold">{plan.name}</p>
                            <p className="mt-2 text-2xl font-black">{plan.cpu}</p>
                          </div>
                          <div className={`grid gap-2 text-sm md:grid-cols-2 ${isSelected ? "text-slate-800" : "text-slate-300"}`}>
                            <span>{plan.storage}</span>
                            <span>{plan.memory}</span>
                            <span>{plan.traffic}</span>
                            <span>每年 {plan.serverFee} 元</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-8">
              <div className="rounded-lg border border-cyan-100/[0.22] bg-[#081f38] p-6 shadow-[0_0_90px_rgba(56,189,248,0.16)]">
                <div className="border-b border-white/10 pb-5">
                  <p className="text-sm text-slate-400">当前最终价格</p>
                  <p className="mt-3 text-5xl font-black text-cyan-100">{totalPrice}元</p>
                </div>
                <div className="space-y-4 py-6">
                  <PriceLine label="服务模式" value={selectedMode.name} />
                  <PriceLine label="服务价格" value={`${selectedMode.fee}元`} />
                  <PriceLine label="服务器规格" value={selectedPlan.name} />
                  <PriceLine label="服务器年费" value={`${selectedPlan.serverFee}元`} />
                </div>
                <p className="mb-5 rounded-lg border border-amber-200/20 bg-amber-200/10 px-4 py-3 text-sm leading-6 text-amber-100">
                  付款前建议先确认设备和网络环境。
                </p>
                <Link href={buyHref} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-cyan-200 px-7 text-base font-bold text-slate-950 transition hover:bg-white">
                  立即购买
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}

function PriceLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 text-sm">
      <span className="text-slate-400">{label}</span>
      <span className="font-bold text-white">{value}</span>
    </div>
  );
}
