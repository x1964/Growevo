"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

// ─── Leaf (exact copy from homepage) ─────────────────────────────────────────

const LeafShape = ({ color }: { color: string }) => (
  <svg viewBox="0 0 112 115" width="100%" height="100%" fill="none">
    <path
      d="M93.2931 74.8102C79.2032 54.4729 44.4558 19.7354 18.1857 43.4835C18.2641 57.3888 33.3954 83.1216 93.2931 74.8102Z"
      fill={color}
    />
    <path
      d="M93.5041 72.0563C79.4142 51.719 44.6668 16.9815 18.3966 40.7295C18.4751 54.6349 33.6064 80.3677 93.5041 72.0563Z"
      stroke="#018554"
      strokeWidth="2.74833"
    />
    <path
      d="M19.502 40.5214C34.4384 44.4346 55.343 51.8057 70.7771 64.2983"
      stroke="#018554"
      strokeWidth="2.74833"
    />
  </svg>
);

interface LeafConfig {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  rotateDeg: number;
  sway: number;
  opacity: number;
}

const LEAF_COLORS = ["#CCFF00", "#D4FF33", "#C8DC00", "#BFEB00", "#E0FF66"];

const FallingLeaves = () => {
  const [leaves] = useState<LeafConfig[]>(() => {
    const count = 14;
    return Array.from({ length: count }, (_, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      return {
        id: i,
        left: Math.random() * 100,
        size: 16 + Math.random() * 22,
        duration: 16 + Math.random() * 14,
        delay: Math.random() * 22,
        color: LEAF_COLORS[i % LEAF_COLORS.length],
        rotateDeg: dir * (320 + Math.random() * 120),
        sway: (40 + Math.random() * 60) * dir,
        opacity: 0.5 + Math.random() * 0.4,
      };
    });
  });

  return (
    <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute leaf-fall"
          style={
            {
              left: `${leaf.left}%`,
              top: "-12%",
              width: `${leaf.size}px`,
              height: `${leaf.size}px`,
              opacity: leaf.opacity,
              animationDuration: `${leaf.duration}s`,
              animationDelay: `-${leaf.delay}s`,
              "--leaf-sway": `${leaf.sway}px`,
              "--leaf-rotate": `${leaf.rotateDeg}deg`,
            } as React.CSSProperties
          }
        >
          <LeafShape color={leaf.color} />
        </div>
      ))}
    </div>
  );
};

// ─── Icons ───────────────────────────────────────────────────────────────────

const Eye = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOff = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const Check = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="14"
    height="14"
    viewBox="0 0 16 16"
    fill="none"
  >
    <path
      d="M3.33331 8.00001L6.66665 11.3333L13.3333 4.66667"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowLeft = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
  >
    <path
      d="M12.6667 8H3.33337"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.00004 12.6667L3.33337 8.00001L8.00004 3.33334"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Google = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const Github = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

// ─── Component ───────────────────────────────────────────────────────────────

export default function AuthPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [flipping, setFlipping] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ── Auth state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Redirect if already logged in
  useEffect(() => {
    if (status === "authenticated") {
      router.push("/home");
    }
  }, [status, router]);
  const [showConfirm, setShowConfirm] = useState(false);

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [agreed, setAgreed] = useState(false);

  // ── Google OAuth
  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      await signIn("google", { callbackUrl: "/home" });
    } catch {
      setError("حدث خطأ أثناء تسجيل الدخول بـ Google");
      setLoading(false);
    }
  };

  // ── Email Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: loginEmail,
        password: loginPassword,
      });
      if (res?.error) {
        setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      } else {
        router.push("/home");
      }
    } catch {
      setError("حدث خطأ، حاول مرة أخرى");
    } finally {
      setLoading(false);
    }
  };

  // ── Email Register
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    if (regPassword !== regConfirm) {
      setError("كلمتا المرور غير متطابقتين");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: regName, email: regEmail, password: regPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "حدث خطأ أثناء إنشاء الحساب");
      } else {
        setSuccess("تم إنشاء حسابك! جاري تسجيل الدخول...");
        await signIn("credentials", {
          redirect: false,
          email: regEmail,
          password: regPassword,
        });
        router.push("/home");
      }
    } catch {
      setError("حدث خطأ، حاول مرة أخرى");
    } finally {
      setLoading(false);
    }
  };

  const flip = (to: "login" | "register") => {
    if (flipping || mode === to) return;
    setError(null);
    setSuccess(null);
    setFlipping(true);
    setShowPassword(false);
    setShowConfirm(false);
    setTimeout(() => {
      setMode(to);
      setFlipping(false);
    }, 350);
  };

  // Password strength
  const strength = (() => {
    const p = mode === "register" ? regPassword : loginPassword;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f59e0b", "#16A34A", "#15803D"][
    strength
  ];

  return (
    <div className="min-h-screen bg-[#F0FDF4] flex flex-col font-sans antialiased relative overflow-hidden">
      {/* Ambient glow blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `linear-gradient(#16A34A 1px, transparent 1px), linear-gradient(90deg, #16A34A 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[#16A34A]/20 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#22C55E]/15 blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[40%] left-[-8%] w-[300px] h-[300px] rounded-full bg-[#16A34A]/10 blur-[80px] animate-pulse-glow" style={{ animationDelay: "4s" }} />
      </div>

      {/* Falling Leaves */}
      <FallingLeaves />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes flip-out {
          0%   { transform: rotateY(0deg); opacity: 1; }
          100% { transform: rotateY(-90deg); opacity: 0; }
        }
        @keyframes flip-in {
          0%   { transform: rotateY(90deg); opacity: 0; }
          100% { transform: rotateY(0deg); opacity: 1; }
        }
        .flip-out { animation: flip-out 0.35s ease-in forwards; }
        .flip-in  { animation: flip-in  0.35s ease-out forwards; }

        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .slide-up { animation: slide-up 0.55s ease-out forwards; }

        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.9; }
        }
        .animate-pulse-glow { animation: pulse-glow 4s ease-in-out infinite; }

        @keyframes leaf-fall {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(0deg);
          }
          25% {
            transform: translate3d(var(--leaf-sway), 27.5vh, 0) rotate(calc(var(--leaf-rotate) * 0.25));
          }
          50% {
            transform: translate3d(calc(var(--leaf-sway) * -1), 65vh, 0) rotate(calc(var(--leaf-rotate) * 0.5));
          }
          75% {
            transform: translate3d(var(--leaf-sway), 92.5vh, 0) rotate(calc(var(--leaf-rotate) * 0.75));
          }
          100% {
            transform: translate3d(0, 120vh, 0) rotate(var(--leaf-rotate));
          }
        }
        .leaf-fall {
          animation-name: leaf-fall;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        input:focus { outline: none; }
        .input-field {
          width: 100%;
          padding: 11px 14px;
          border: 1.5px solid #e2e8f0;
          border-radius: 10px;
          font-size: 14px;
          color: #0f172a;
          background: #fff;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input-field:focus {
          border-color: #16A34A;
          box-shadow: 0 0 0 3px rgba(22,163,74,0.12);
        }
        .input-field::placeholder { color: #94a3b8; }
        .btn-primary {
          width: 100%;
          padding: 13px;
          background: #16A34A;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 14px rgba(22,163,74,0.25);
        }
        .btn-primary:hover {
          background: #15803D;
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(22,163,74,0.32);
        }
        .btn-primary:active { transform: translateY(0); }
        .btn-social {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 0;
          border: 1.5px solid #e2e8f0;
          border-radius: 10px;
          background: #fff;
          font-size: 13px;
          font-weight: 600;
          color: #334155;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s, transform 0.15s;
        }
        .btn-social:hover {
          border-color: #16A34A;
          background: #F0FDF4;
          transform: translateY(-1px);
        }
      `,
        }}
      />

      {/* ── Top bar ── */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <Link href="/" className="flex items-center gap-2 group">
          <ArrowLeft className="w-4 h-4 text-black/40 group-hover:text-[#16A34A] transition-colors" />
          <span className="text-sm text-black/40 group-hover:text-[#16A34A] font-medium transition-colors">
            Back to home
          </span>
        </Link>
        <div className="relative w-30 h-9">
          <Image
            src="/logo.png"
            alt="Growevo"
            fill
            className="object-contain"
            priority
          />
        </div>
      </header>

      {/* ── Main ── */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-105 slide-up">
          {/* Toggle tabs */}
          <div className="flex bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl p-1 mb-6 shadow-sm">
            <button
              onClick={() => flip("login")}
              className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-300"
              style={{
                background: mode === "login" ? "#16A34A" : "transparent",
                color: mode === "login" ? "#fff" : "#64748b",
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => flip("register")}
              className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-300"
              style={{
                background: mode === "register" ? "#16A34A" : "transparent",
                color: mode === "register" ? "#fff" : "#64748b",
              }}
            >
              Create Account
            </button>
          </div>

          {/* Card */}
          <div
            className={
              flipping ? (mode === "login" ? "flip-out" : "flip-in") : ""
            }
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white/60 shadow-2xl shadow-black/10 p-8" style={{ boxShadow: "0 8px 40px rgba(22,163,74,0.10), 0 2px 8px rgba(0,0,0,0.08)" }}>
              {mode === "login" ? (
                /* ── LOGIN ── */
                <div>
                  <div className="mb-7">
                    <h1 className="text-2xl font-black text-[#0f172a] mb-1">
                      Welcome back
                    </h1>
                    <p className="text-sm text-black/45 font-medium">
                      Sign in to continue your growth journey.
                    </p>
                  </div>

                  {/* Social */}
                  <div className="flex gap-3 mb-6">
                    <button
                      className="btn-social"
                      onClick={handleGoogleSignIn}
                      disabled={loading}
                    >
                      <Google /> Google
                    </button>
                    <button className="btn-social" disabled={loading}>
                      <Github /> GitHub
                    </button>
                  </div>

                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex-1 h-px bg-[#e2e8f0]" />
                    <span className="text-xs text-black/30 font-semibold uppercase tracking-wide">
                      or
                    </span>
                    <div className="flex-1 h-px bg-[#e2e8f0]" />
                  </div>

                  {/* Error message */}
                  {error && mode === "login" && (
                    <div className="mb-4 px-4 py-2.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium">
                      {error}
                    </div>
                  )}

                  {/* Fields */}
                  <form onSubmit={handleLogin}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1.5 uppercase tracking-wide">
                        Email
                      </label>
                      <input
                        type="email"
                        className="input-field"
                        placeholder="you@example.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-bold text-[#334155] uppercase tracking-wide">
                          Password
                        </label>
                        <Link
                          href="/forgot-password"
                          className="text-xs font-semibold text-[#16A34A] hover:text-[#15803D] transition-colors"
                        >
                          Forgot?
                        </Link>
                      </div>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          className="input-field pr-10"
                          placeholder="••••••••"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-[#16A34A] transition-colors"
                        >
                          {showPassword ? <EyeOff /> : <Eye />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary mt-6"
                    disabled={loading}
                    style={{ opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? "Signing in..." : "Sign In"}
                  </button>
                  </form>

                  <p className="text-center text-sm text-black/40 font-medium mt-5">
                    Don&apos;t have an account?{" "}
                    <button
                      onClick={() => flip("register")}
                      className="text-[#16A34A] font-bold hover:text-[#15803D] transition-colors"
                    >
                      Create one
                    </button>
                  </p>
                </div>
              ) : (
                /* ── REGISTER ── */
                <div>
                  <div className="mb-7">
                    <h1 className="text-2xl font-black text-[#0f172a] mb-1">
                      Start your journey
                    </h1>
                    <p className="text-sm text-black/45 font-medium">
                      Create your account — it&apos;s free forever.
                    </p>
                  </div>

                  {/* Social */}
                  <div className="flex gap-3 mb-6">
                    <button
                      className="btn-social"
                      onClick={handleGoogleSignIn}
                      disabled={loading}
                    >
                      <Google /> Google
                    </button>
                    <button className="btn-social" disabled={loading}>
                      <Github /> GitHub
                    </button>
                  </div>

                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex-1 h-px bg-[#e2e8f0]" />
                    <span className="text-xs text-black/30 font-semibold uppercase tracking-wide">
                      or
                    </span>
                    <div className="flex-1 h-px bg-[#e2e8f0]" />
                  </div>

                  {/* Error / Success */}
                  {error && mode === "register" && (
                    <div className="mb-4 px-4 py-2.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium">
                      {error}
                    </div>
                  )}
                  {success && (
                    <div className="mb-4 px-4 py-2.5 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700 font-medium">
                      {success}
                    </div>
                  )}

                  {/* Fields */}
                  <form onSubmit={handleRegister}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1.5 uppercase tracking-wide">
                        Full name
                      </label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="Ahmed Hassan"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1.5 uppercase tracking-wide">
                        Email
                      </label>
                      <input
                        type="email"
                        className="input-field"
                        placeholder="you@example.com"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1.5 uppercase tracking-wide">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          className="input-field pr-10"
                          placeholder="Min. 8 characters"
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-[#16A34A] transition-colors"
                        >
                          {showPassword ? <EyeOff /> : <Eye />}
                        </button>
                      </div>
                      {/* Strength bar */}
                      {regPassword && (
                        <div className="mt-2">
                          <div className="flex gap-1 mb-1">
                            {[1, 2, 3, 4].map((i) => (
                              <div
                                key={i}
                                className="flex-1 h-1 rounded-full transition-all duration-300"
                                style={{
                                  background:
                                    i <= strength ? strengthColor : "#e2e8f0",
                                }}
                              />
                            ))}
                          </div>
                          <span
                            className="text-[11px] font-semibold"
                            style={{ color: strengthColor }}
                          >
                            {strengthLabel}
                          </span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1.5 uppercase tracking-wide">
                        Confirm password
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirm ? "text" : "password"}
                          className="input-field pr-10"
                          placeholder="••••••••"
                          value={regConfirm}
                          onChange={(e) => setRegConfirm(e.target.value)}
                          style={{
                            borderColor:
                              regConfirm && regConfirm !== regPassword
                                ? "#ef4444"
                                : undefined,
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirm(!showConfirm)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-[#16A34A] transition-colors"
                        >
                          {showConfirm ? <EyeOff /> : <Eye />}
                        </button>
                        {regConfirm && regConfirm === regPassword && (
                          <div className="absolute right-9 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#16A34A] flex items-center justify-center">
                            <Check className="text-white" />
                          </div>
                        )}
                      </div>
                      {regConfirm && regConfirm !== regPassword && (
                        <p className="text-[11px] text-red-500 font-semibold mt-1">
                          Passwords don&apos;t match
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Terms */}
                  <label className="flex items-start gap-3 mt-5 cursor-pointer group">
                    <div
                      onClick={() => setAgreed(!agreed)}
                      className="mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all duration-200"
                      style={{
                        borderColor: agreed ? "#16A34A" : "#cbd5e1",
                        background: agreed ? "#16A34A" : "#fff",
                      }}
                    >
                      {agreed && <Check className="text-white" />}
                    </div>
                    <span className="text-xs text-black/50 font-medium leading-relaxed">
                      I agree to the{" "}
                      <Link
                        href="/terms"
                        className="text-[#16A34A] font-bold hover:underline"
                      >
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy"
                        className="text-[#16A34A] font-bold hover:underline"
                      >
                        Privacy Policy
                      </Link>
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="btn-primary mt-5"
                    style={{
                      opacity: agreed && !loading ? 1 : 0.5,
                      cursor: agreed && !loading ? "pointer" : "not-allowed",
                    }}
                    disabled={!agreed || loading}
                  >
                    {loading ? "Creating account..." : "Create Account"}
                  </button>
                  </form>

                  <p className="text-center text-sm text-black/40 font-medium mt-5">
                    Already have an account?{" "}
                    <button
                      onClick={() => flip("login")}
                      className="text-[#16A34A] font-bold hover:text-[#15803D] transition-colors"
                    >
                      Sign in
                    </button>
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
