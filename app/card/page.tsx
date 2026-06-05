"use client";

import Link from "next/link";
import ContactForm from "../contact-form";

const qqLink = "https://qm.qq.com/q/wZDoyvdaNO";
const mailLink =
  "mailto:hcwishpro@gmail.com?subject=%E5%92%A8%E8%AF%A2%20VPRO%20%E5%BC%80%E9%80%9A&body=%E6%88%91%E6%83%B3%E5%92%A8%E8%AF%A2%20VPRO%20%E5%BC%80%E9%80%9A";

export default function CardPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] px-5 py-6 text-[#1d1d1f] sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-3xl flex-col">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="rounded-full border border-[#d2d2d7] bg-white px-4 py-2 text-sm font-semibold text-[#1d1d1f] transition hover:border-[#0071e3] hover:text-[#0071e3]"
          >
            首页
          </Link>
          <span className="text-sm font-semibold text-[#6e6e73]">VPRO CONTACT</span>
        </header>

        <section className="flex flex-1 items-center py-14">
          <div className="w-full rounded-lg bg-white p-6 shadow-[0_24px_80px_rgba(0,0,0,0.08)] sm:p-9">
            <p className="text-sm font-semibold text-[#0071e3]">咨询我们</p>
            <h1 className="mt-4 text-5xl font-semibold leading-tight tracking-normal sm:text-6xl">
              联系 VPRO
            </h1>
            <p className="mt-5 text-base leading-8 text-[#6e6e73]">
              <span className="block">您可以先通过 QQ 或邮箱直接联系</span>
              <span className="block">也可以留下称呼和联系方式</span>
              <span className="block">我们会主动联系您确认设备网络环境和开通方式</span>
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <a
                href={qqLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-[#d2d2d7] bg-[#f5f5f7] p-5 transition hover:border-[#0071e3] hover:bg-white"
              >
                <p className="text-sm font-semibold text-[#0071e3]">我的 QQ</p>
                <p className="mt-3 break-words text-3xl font-semibold">3914085948</p>
              </a>

              <a
                href={mailLink}
                className="rounded-lg border border-[#d2d2d7] bg-[#f5f5f7] p-5 transition hover:border-[#0071e3] hover:bg-white"
              >
                <p className="text-sm font-semibold text-[#0071e3]">邮箱</p>
                <p className="mt-3 break-words text-xl font-semibold sm:text-2xl">hcwishpro@gmail.com</p>
              </a>
            </div>

            <div className="mt-8 flex justify-center">
              <ContactForm source="card" buttonLabel="或留下您的联系方式" compact />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
