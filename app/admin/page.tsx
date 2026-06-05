"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

type ContactRecord = {
  key: string;
  displayName: string;
  contactValue: string;
  submittedAt: string;
  page?: string;
  ip?: string;
};

type LoadState = "idle" | "loading" | "success" | "error";

const passwordKey = "vpro-admin-password";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [loadState, setLoadState] = useState<LoadState>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedPassword = window.sessionStorage.getItem(passwordKey);
    if (savedPassword) {
      setPassword(savedPassword);
      void loadContacts(savedPassword);
    }
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await loadContacts(password);
  }

  async function loadContacts(rawPassword = password) {
    const value = rawPassword.trim();
    if (!value) {
      setLoadState("error");
      setMessage("请先输入后台密码。");
      return;
    }

    setLoadState("loading");
    setMessage("正在读取...");

    try {
      const response = await fetch("/api/admin/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ password: value })
      });
      const data = (await response.json().catch(() => ({}))) as {
        contacts?: ContactRecord[];
        message?: string;
      };

      if (!response.ok) {
        throw new Error(data.message || "读取失败。");
      }

      window.sessionStorage.setItem(passwordKey, value);
      setContacts(data.contacts || []);
      setLoadState("success");
      setMessage("读取成功。");
    } catch (error) {
      setContacts([]);
      setLoadState("error");
      setMessage(error instanceof Error ? error.message : "读取失败。");
    }
  }

  function logout() {
    window.sessionStorage.removeItem(passwordKey);
    setPassword("");
    setContacts([]);
    setLoadState("idle");
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-[#020b18] px-5 py-6 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-bold text-white transition hover:bg-white/[0.1]"
          >
            返回首页
          </Link>
          <span className="text-sm font-bold text-cyan-100">VPRO ADMIN</span>
        </header>

        <section className="py-12">
          <div className="rounded-lg border border-cyan-100/20 bg-[#081f38] p-6 shadow-[0_0_90px_rgba(56,189,248,0.14)] sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-semibold text-cyan-100">后台管理</p>
                <h1 className="mt-3 text-4xl font-semibold tracking-normal">用户联系方式</h1>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  登录后可查看用户留下的称呼、联系方式和提交时间。
                </p>
              </div>

              <form onSubmit={handleLogin} className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  placeholder="输入后台密码"
                  className="min-h-12 rounded-lg border border-white/10 bg-slate-950/50 px-4 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-100"
                />
                <button
                  type="submit"
                  disabled={loadState === "loading"}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-cyan-200 px-6 text-sm font-bold text-slate-950 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loadState === "loading" ? "读取中" : "登录查看"}
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] px-6 text-sm font-bold text-white transition hover:bg-white/[0.1]"
                >
                  退出
                </button>
              </form>
            </div>

            {message ? (
              <p className={`mt-5 text-sm ${loadState === "error" ? "text-amber-100" : "text-cyan-100"}`}>
                {message}
              </p>
            ) : null}

            <div className="mt-8 overflow-hidden rounded-lg border border-white/10">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                  <thead className="bg-white/[0.06] text-cyan-100">
                    <tr>
                      <th className="px-4 py-3 font-semibold">称呼</th>
                      <th className="px-4 py-3 font-semibold">联系方式</th>
                      <th className="px-4 py-3 font-semibold">提交时间</th>
                      <th className="px-4 py-3 font-semibold">来源</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.length ? (
                      contacts.map((contact) => (
                        <tr key={contact.key} className="border-t border-white/10">
                          <td className="px-4 py-4 font-semibold text-white">{contact.displayName}</td>
                          <td className="px-4 py-4 text-slate-200">{contact.contactValue}</td>
                          <td className="px-4 py-4 text-slate-300">{formatDate(contact.submittedAt)}</td>
                          <td className="px-4 py-4 text-slate-400">{contact.page || "-"}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td className="px-4 py-8 text-center text-slate-400" colSpan={4}>
                          暂无记录。
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function formatDate(value: string) {
  if (!value) {
    return "-";
  }

  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(new Date(value));
}
