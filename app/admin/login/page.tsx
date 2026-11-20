"use client";

import { useState, type FormEvent, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/Lib/Supabase";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError("Email atau password salah.");
        return;
      }
      router.push("/admin/feedback");
    } catch {
      setError("Terjadi kesalahan. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-5 py-12 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(75,10,15,0.12),transparent_65%),linear-gradient(135deg,#080808,#110c0d_50%,#080808)]" />

      {/* Visible cursor-following red spotlight */}
      <div
        className="pointer-events-none absolute z-[1] hidden h-[620px] w-[620px] rounded-full blur-[55px] transition-[left,top] duration-150 ease-out md:block"
        style={{
          left: cursor.x,
          top: cursor.y,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(139,16,24,0.24) 0%, rgba(139,16,24,0.14) 24%, rgba(90,10,16,0.07) 48%, transparent 72%)",
        }}
      />
      {/* Brighter center of the cursor light */}
      <div
        className="pointer-events-none absolute z-[1] hidden h-[210px] w-[210px] rounded-full blur-[38px] transition-[left,top] duration-100 ease-out md:block"
        style={{
          left: cursor.x,
          top: cursor.y,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(166,24,35,0.22) 0%, rgba(139,16,24,0.12) 42%, transparent 75%)",
        }}
      />

      {/* Soft floating red glows */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] animate-pulse rounded-full bg-red-950/35 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-48 -right-32 h-[550px] w-[550px] animate-pulse rounded-full bg-red-950/25 blur-[150px] [animation-delay:1.5s]" />
      <div className="pointer-events-none absolute bottom-1/4 left-1/4 h-64 w-64 animate-pulse rounded-full bg-red-900/10 blur-[120px] [animation-delay:2s]" />

      {/* Subtle liquid waves */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="deepRedWave" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B1018" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#5A0A10" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#8B1018" stopOpacity="0.02" />
            </linearGradient>
            <filter id="deepRedGlow"><feGaussianBlur stdDeviation="8" /></filter>
          </defs>
          <path d="M-150 0 H420 C370 170 260 215 120 290 L-150 460 Z" fill="url(#deepRedWave)" opacity="0.35" />
          <path d="M-100 370 C100 210 290 220 420 -80" stroke="#8B1018" strokeWidth="2" opacity="0.45" filter="url(#deepRedGlow)" />
          <path d="M-100 370 C100 210 290 220 420 -80" stroke="#8B1018" strokeWidth="1.5" opacity="0.4" />
          <path d="M1450 220 C1230 260 1240 420 1050 470 C1190 425 1320 330 1500 330" fill="url(#deepRedWave)" opacity="0.3" />
          <path d="M1500 240 C1280 270 1240 440 1030 490" stroke="#8B1018" strokeWidth="2" opacity="0.4" filter="url(#deepRedGlow)" />
          <path d="M-100 780 C100 620 220 590 380 680 C470 730 540 740 650 680" stroke="#8B1018" strokeWidth="3" opacity="0.35" filter="url(#deepRedGlow)" />
          <path d="M-100 780 C100 620 220 590 380 680 C470 730 540 740 650 680" stroke="#8B1018" strokeWidth="1.5" opacity="0.4" />
          <path d="M1450 650 C1280 680 1240 790 1160 1050 H1500 Z" fill="url(#deepRedWave)" opacity="0.3" />
          <path d="M1480 640 C1280 680 1230 830 1160 1050" stroke="#8B1018" strokeWidth="2" opacity="0.45" filter="url(#deepRedGlow)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[470px]">
        {/* Original FUN2 logo */}
        <div className="mb-7 text-center">
          <div className="mb-3 flex justify-center">
            <img
              src="/images/logo.webp"
              alt="FUN2 Steamboat & Grill"
              className="h-28 w-auto max-w-[270px] object-contain drop-shadow-[0_0_20px_rgba(139,16,24,0.12)] sm:h-32"
            />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Admin <span className="text-[#A51D28]">Login</span>
          </h1>
          <p className="mt-2 text-sm text-white/60 sm:text-base">Sign in to your administration portal</p>
        </div>

        {/* Deep red liquid glass card */}
        <div className="group relative rounded-[30px] p-[1px] shadow-[0_0_25px_rgba(120,20,30,0.10),0_25px_90px_rgba(0,0,0,0.65)] transition duration-500 hover:shadow-[0_0_32px_rgba(120,20,30,0.16),0_25px_90px_rgba(0,0,0,0.65)]">
          <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-[#6f1820] via-[#351014]/50 to-[#1a090b]" />
          <div className="relative overflow-hidden rounded-[29px] border border-white/[0.10] bg-[#171112]/90 px-7 py-9 backdrop-blur-2xl sm:px-9 sm:py-10">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-red-950/20 blur-[85px]" />

            <div className="relative">
              <div className="mb-8">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-7 w-1.5 rounded-full bg-[#8B1018] shadow-[0_0_10px_rgba(139,16,24,0.35)]" />
                  <span className="text-xs font-bold uppercase tracking-[0.24em] text-white/80">Administrator Access</span>
                </div>
                <h2 className="text-xl font-bold text-white">Welcome Back</h2>
                <p className="mt-1 text-sm text-white/50">Enter your credentials to continue.</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label htmlFor="admin-email" className="mb-2 block text-sm font-medium text-white/80">Email Address</label>
                  <div className="group/input relative">
                    <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-white/45 transition group-focus-within/input:text-[#C62832]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
                      </svg>
                    </div>
                    <input
                      id="admin-email"
                      type="email"
                      required
                      autoComplete="username"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-white/10 bg-black/25 py-4 pl-12 pr-4 text-sm text-white outline-none transition duration-300 placeholder:text-white/30 hover:border-[#8B1018]/50 focus:border-[#8B1018] focus:bg-black/35 focus:shadow-[0_0_20px_rgba(139,16,24,0.10)]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="admin-password" className="mb-2 block text-sm font-medium text-white/80">Password</label>
                  <div className="group/input relative">
                    <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-white/45 transition group-focus-within/input:text-[#C62832]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><path d="M12 14v3" />
                      </svg>
                    </div>
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-white/10 bg-black/25 py-4 pl-12 pr-16 text-sm text-white outline-none transition duration-300 placeholder:text-white/30 hover:border-[#8B1018]/50 focus:border-[#8B1018] focus:bg-black/35 focus:shadow-[0_0_20px_rgba(139,16,24,0.10)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute inset-y-0 right-4 text-xs font-semibold tracking-wide text-white/45 transition hover:text-[#C62832]"
                    >
                      {showPassword ? "HIDE" : "SHOW"}
                    </button>
                  </div>
                </div>

                {error && (
                  <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-900/50 bg-red-950/30 px-4 py-3 text-sm text-red-300">
                    <span className="font-bold">!</span><p>{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group/button relative mt-3 w-full overflow-hidden rounded-xl border border-[#7f2730]/60 bg-gradient-to-r from-[#68151d] via-[#851923] to-[#651018] py-4 text-sm font-bold tracking-wide text-white shadow-[0_8px_25px_rgba(100,15,25,0.18)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(120,20,30,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover/button:translate-x-full" />
                  <span className="relative flex items-center justify-center gap-3">
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Signing in...
                      </>
                    ) : (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10 17l5-5-5-5" /><path d="M15 12H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
                        </svg>
                        Sign In to Dashboard
                      </>
                    )}
                  </span>
                </button>
              </form>

              <div className="mt-7 flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-xs text-white/40">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
                Protected administrator access
              </div>
            </div>
          </div>
        </div>

        {/* Back to main website */}
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="group flex items-center gap-3 rounded-full border border-[#6f1820]/70 bg-black/30 px-7 py-3.5 text-sm font-semibold text-white/80 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-[#8B1018] hover:bg-[#351014]/40 hover:text-white"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            Back to Main Website
          </button>
        </div>

        <p className="mt-8 text-center text-xs tracking-wide text-white/35">
          © {new Date().getFullYear()} FUN2 Steamboat & Grill
          <span className="mx-2 text-white/20">|</span>
          Admin Portal
        </p>
      </div>
    </main>
  );
}
