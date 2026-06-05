import Image from "next/image";
import Link from "next/link";

const windowsUrl = "https://vpro.9865398.xyz/download/latest-windows.zip";
const androidUrl = "https://vpro.9865398.xyz/download/latest-android.apk";

export const metadata = {
  title: "App 下载"
};

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-[#020b18] px-5 py-6 text-white sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-4xl flex-col">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-bold text-white transition hover:bg-white/[0.1]"
          >
            返回首页
          </Link>
          <span className="text-sm font-bold text-cyan-100">VPRO DOWNLOAD</span>
        </header>

        <section className="flex flex-1 items-center py-14">
          <div className="w-full rounded-lg border border-cyan-100/20 bg-[#081f38] p-6 text-center shadow-[0_0_90px_rgba(56,189,248,0.14)] sm:p-8">
            <div className="mx-auto grid h-20 w-20 place-items-center overflow-hidden rounded-full border border-cyan-100/25 bg-white">
              <Image src="/vpro.png" alt="VPRO" width={80} height={80} className="h-full w-full object-cover" />
            </div>
            <p className="mt-8 text-sm font-semibold text-cyan-100">App 下载</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-normal sm:text-5xl">
              选择你的设备版本
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300">
              Windows 用户下载压缩包，安卓用户下载 APK。下载后如需安装和配置协助，可回到咨询页面联系开通。
            </p>

            <div className="mx-auto mt-9 grid max-w-xl gap-4 sm:grid-cols-2">
              <a
                href={windowsUrl}
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-cyan-200 px-7 text-base font-black text-slate-950 transition hover:bg-white"
              >
                Windows 下载
              </a>
              <a
                href={androidUrl}
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-white px-7 text-base font-black text-slate-950 transition hover:bg-cyan-100"
              >
                安卓下载
              </a>
            </div>

            <p className="mt-7 text-sm leading-7 text-slate-300">苹果系统仅支持shadowrocket。</p>
          </div>
        </section>
      </div>
    </main>
  );
}
