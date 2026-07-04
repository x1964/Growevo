export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-[#F0FDF4] flex items-center justify-center px-6">
      <div className="text-center max-w-sm">
        <div className="w-20 h-20 rounded-2xl bg-[#16A34A]/10 border border-[#16A34A]/20 flex items-center justify-center mx-auto mb-6">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 6s4-2 11-2 11 2 11 2" /><path d="M1 10s4-2 11-2 11 2 11 2" />
            <line x1="1" y1="1" x2="23" y2="23" /><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
            <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" /><path d="M10.71 5.05A16 16 0 0 1 22.56 9" />
            <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" /><path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
            <line x1="12" y1="20" x2="12.01" y2="20" />
          </svg>
        </div>
        <h1 className="text-2xl font-black text-black mb-2">You&apos;re offline</h1>
        <p className="text-black/50 font-medium mb-8 leading-relaxed">
          No internet connection. Check your connection and try again.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 bg-[#16A34A] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#15803D] transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
