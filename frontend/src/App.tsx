
import Simplifier from './components/Simplifier';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#303044] font-sans">
      {/* Soft pastel header */}
      <header className="sticky top-0 z-50 border-b border-[#E8DFEF] bg-[#F4EFFA]/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#DDD2F3] flex items-center justify-center text-xl">
              📖
            </div>
            <div>
              <span className="text-2xl font-bold tracking-tight text-[#51416F]">
                LexiEase
              </span>
              <p className="text-xs text-[#625C70]">
                Read at your own pace
              </p>
            </div>
          </div>

          <span className="hidden sm:inline-flex text-xs font-medium text-[#51416F] bg-white px-4 py-2 rounded-full border border-[#E3D8F0]">
            Your friendly reading assistant
          </span>
        </div>
      </header>

      {/* Main workspace */}
      <main className="max-w-6xl mx-auto px-5 sm:px-6 py-10 sm:py-14 space-y-9">
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E8E0F6] px-4 py-2 text-sm font-medium text-[#51416F]">
            ✨ A calmer way to understand text
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-[#39334D]">
            Make reading feel easier.
          </h1>

          <p className="text-base sm:text-lg leading-8 text-[#555267] max-w-2xl mx-auto">
            Paste a difficult paragraph, explore a simpler version, and
            compare readability at your own pace.
          </p>
        </section>

        <section className="bg-white rounded-3xl p-4 sm:p-8 border border-[#E8E0ED] shadow-[0_8px_30px_rgba(85,67,110,0.06)]">
          <Simplifier />
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#F0EAF9] border border-[#E5D9F4] p-5">
            <span className="text-2xl" aria-hidden="true">🌷</span>
            <h2 className="font-semibold text-[#493A63] mt-3">
              Take your time
            </h2>
            <p className="text-sm leading-6 text-[#5D566C] mt-1">
              Read at a comfortable pace, without pressure.
            </p>
          </div>

          <div className="rounded-2xl bg-[#EAF4EC] border border-[#D7E9DA] p-5">
            <span className="text-2xl" aria-hidden="true">🌿</span>
            <h2 className="font-semibold text-[#345742] mt-3">
              Clearer language
            </h2>
            <p className="text-sm leading-6 text-[#465E4E] mt-1">
              Explore simpler wording for complex ideas.
            </p>
          </div>

          <div className="rounded-2xl bg-[#EAF1FA] border border-[#D8E4F4] p-5">
            <span className="text-2xl" aria-hidden="true">💙</span>
            <h2 className="font-semibold text-[#354C70] mt-3">
              Track readability
            </h2>
            <p className="text-sm leading-6 text-[#4F5F76] mt-1">
              Compare reading ease and estimated grade level.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E8DFEF] bg-[#F4EFFA] mt-10">
        <div className="max-w-6xl mx-auto px-6 py-6 text-center">
          <p className="text-sm font-medium text-[#51416F]">
            LexiEase · A friendlier reading experience
          </p>
          <p className="text-xs text-[#625C70] mt-2">
            Designed with comfort, clarity, and readability in mind.
          </p>
        </div>
      </footer>
    </div>
  );
}
