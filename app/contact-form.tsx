"use client";

import { FormEvent, useState } from "react";

type SubmitState = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  source: string;
  buttonLabel?: string;
  compact?: boolean;
};

const cooldownMs = 5 * 60 * 1000;
const storageKey = "vpro-contact-last-submit";

export default function ContactForm({
  source,
  buttonLabel = "留下联系方式",
  compact = false
}: ContactFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [contactValue, setContactValue] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = displayName.trim();
    const contact = contactValue.trim();
    if (!name || !contact) {
      setSubmitState("error");
      setMessage("请填写称呼和联系方式");
      return;
    }

    const lastSubmit = Number(window.localStorage.getItem(storageKey) || 0);
    const elapsed = Date.now() - lastSubmit;
    if (lastSubmit && elapsed < cooldownMs) {
      const remain = Math.ceil((cooldownMs - elapsed) / 60000);
      setSubmitState("error");
      setMessage(`提交太频繁，请约 ${remain} 分钟后再试`);
      return;
    }

    setSubmitState("submitting");
    setMessage("正在提交");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          displayName: name,
          contactValue: contact,
          page: source
        })
      });
      const data = (await response.json().catch(() => ({}))) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "提交失败，请稍后再试");
      }

      window.localStorage.setItem(storageKey, String(Date.now()));
      setDisplayName("");
      setContactValue("");
      setSubmitState("success");
      setMessage(data.message || "已收到你的联系方式，我们会主动联系你");
    } catch (error) {
      setSubmitState("error");
      setMessage(error instanceof Error ? error.message : "提交失败，请稍后再试");
    }
  }

  function openModal() {
    setIsOpen(true);
    setSubmitState("idle");
    setMessage("");
  }

  function closeModal() {
    if (submitState !== "submitting") {
      setIsOpen(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className={
          compact
            ? "inline-flex min-h-10 items-center justify-center rounded-full border border-[#d2d2d7] bg-white px-5 text-sm font-semibold text-[#1d1d1f] transition hover:border-[#0071e3] hover:text-[#0071e3]"
            : "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#0071e3] px-7 text-base font-semibold text-white transition hover:bg-[#147ce5]"
        }
      >
        {buttonLabel}
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/64 px-5 py-8 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-lg border border-white/10 bg-white p-5 text-[#1d1d1f] shadow-[0_24px_90px_rgba(0,0,0,0.22)] sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#0071e3]">留下您的联系方式</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-normal">我们会主动联系您</h2>
                <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                  <span className="block">请填写称呼和联系方式</span>
                  <span className="block">我们会确认设备网络环境和开通方式</span>
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#d2d2d7] bg-white text-lg font-semibold text-[#1d1d1f] transition hover:border-[#0071e3] hover:text-[#0071e3]"
                aria-label="关闭"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5">
              <label htmlFor={`displayName-${source}`} className="block text-sm font-semibold text-[#1d1d1f]">
                称呼
              </label>
              <input
                id={`displayName-${source}`}
                name="displayName"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                maxLength={40}
                placeholder="例如张先生"
                className="mt-3 min-h-12 w-full rounded-lg border border-[#d2d2d7] bg-white px-4 text-base text-[#1d1d1f] outline-none transition placeholder:text-[#86868b] focus:border-[#0071e3]"
              />

              <label htmlFor={`contactValue-${source}`} className="mt-5 block text-sm font-semibold text-[#1d1d1f]">
                联系方式
              </label>
              <input
                id={`contactValue-${source}`}
                name="contactValue"
                value={contactValue}
                onChange={(event) => setContactValue(event.target.value)}
                maxLength={120}
                placeholder="QQ 邮箱或其他可联系到您的方式"
                className="mt-3 min-h-12 w-full rounded-lg border border-[#d2d2d7] bg-white px-4 text-base text-[#1d1d1f] outline-none transition placeholder:text-[#86868b] focus:border-[#0071e3]"
              />

              <button
                type="submit"
                disabled={submitState === "submitting"}
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#0071e3] px-7 text-base font-semibold text-white transition hover:bg-[#147ce5] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitState === "submitting" ? "提交中" : "提交"}
              </button>

              {message ? (
                <p className={`mt-4 text-sm leading-6 ${submitState === "success" ? "text-[#0a7a3d]" : "text-[#b45f06]"}`}>
                  {message}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
