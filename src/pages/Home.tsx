// src/pages/Home.tsx
import { Link } from 'react-router-dom';
import { FileText, Globe, Zap } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen font-['Inter'] text-white overflow-x-hidden bg-white dark:bg-[#0f172a] transition-colors duration-300">
      {/* HERO – match screenshot style, light-only gradient kept exactly */}
      <section
        className="flex items-center justify-center text-center"
        style={{
          height: '75vh', // not full screen, similar to screenshot
          background:
            'linear-gradient(135deg, #00a1a1 0%, #007a8a 40%, #006699 100%)',
        }}
      >
        <div className="max-w-4xl mx-auto px-4">
          {/* pill badge */}
          <div className="inline-flex items-center justify-center px-6 py-2 mb-6 rounded-full text-sm bg-white/10 border border-white/25">
            <span>AI Based Text Processing</span>
          </div>

          {/* big bold heading */}
          <h1 className="font-extrabold leading-tight mb-4 text-[2.8rem] sm:text-[3.4rem] md:text-[3.8rem]">
            Transform Your Text <br />
            <span style={{ color: '#fff5a0' }}>With AI</span>
          </h1>

          {/* centered description */}
          <p
            className="text-[1.05rem] sm:text-[1.15rem] leading-relaxed max-w-[720px] mx-auto mb-8"
            style={{ color: 'rgba(255,255,255,0.9)' }}
          >
            Professional-grade summarization and translation powered by
            cutting-edge AI. Save time, boost productivity, and unlock global
            communication.
          </p>

          {/* buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/summarize"
              className="bg-white text-[#004d4d] px-10 py-3.5 rounded-full text-[1.05rem] font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition"
            >
              Get Started Free
              <Zap size={18} />
            </Link>
            {/* <Link
              to="/pricing"
              className="border border-white/40 text-white px-10 py-3.5 rounded-full text-[1.05rem] font-semibold flex items-center justify-center hover:bg-white/10 transition"
            >
              View Pricing
            </Link> */}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative bg-white dark:bg-[#0f172a] pb-14 transition-colors duration-300">
        {/* small curve touching hero */}
        <div className="absolute -top-[30px] left-0 w-full h-[50px] bg-white dark:bg-[#0f172a] [clip-path:ellipse(70%_60%_at_50%_100%)] transition-colors duration-300" />

        <div className="relative z-10 text-center px-4 pt-10 pb-6 text-[#0f172a] dark:text-slate-100 transition-colors duration-300">
          <div className="text-[1.5rem] font-semibold tracking-wide uppercase mb-1 text-teal-700">
            Features
          </div>
          <h2 className="text-[2.1rem] sm:text-[2.4rem] font-extrabold mb-2">
            Everything You Need
          </h2>
          <p className="text-[1.05rem] text-gray-600 dark:text-slate-400 transition-colors duration-300">
            Powerful features designed for professionals who demand excellence
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap justify-center gap-6 max-w-[1050px] mx-auto px-4">
          {/* Card 1 */}
          <div className="p-8 border border-[#f1f5f9] dark:border-white/10 rounded-[24px] flex-1 min-w-[270px] max-w-[340px] bg-white dark:bg-[#1e293b]/50 shadow-[0_6px_10px_-1px_rgba(0,0,0,0.06)] hover:-translate-y-2 hover:shadow-[0_18px_32px_rgba(0,0,0,0.1)] transition-colors duration-300">
            <div
              className="w-[50px] h-[50px] rounded-[14px] flex items-center justify-center mb-4 text-[1.3rem]"
              style={{ background: '#fff7ed', color: '#f97316' }}
            >
              <FileText size={22} />
            </div>
            <h3 className="mb-2 text-[1.15rem] font-bold text-[#0f172a] dark:text-slate-100 transition-colors duration-300">
              AI Summarizer
            </h3>
            <p className="text-[0.98rem] text-[#64748b] dark:text-slate-300 leading-relaxed transition-colors duration-300">
              Condense long documents into key bullet points instantly with our
              neural networks.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 border border-[#f1f5f9] dark:border-white/10 rounded-[24px] flex-1 min-w-[270px] max-w-[340px] bg-white dark:bg-[#1e293b]/50 shadow-[0_6px_10px_-1px_rgba(0,0,0,0.06)] hover:-translate-y-2 hover:shadow-[0_18px_32px_rgba(0,0,0,0.1)] transition-colors duration-300">
            <div
              className="w-[50px] h-[50px] rounded-[14px] flex items-center justify-center mb-4 text-[1.3rem]"
              style={{ background: '#eff6ff', color: '#3b82f6' }}
            >
              <Globe size={22} />
            </div>
            <h3 className="mb-2 text-[1.15rem] font-bold text-[#0f172a] dark:text-slate-100 transition-colors duration-300">
              Smart Translator
            </h3>
            <p className="text-[0.98rem] text-[#64748b] dark:text-slate-300 leading-relaxed transition-colors duration-300">
              Break language barriers with context-aware translations in over
              100 languages.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 border border-[#f1f5f9] dark:border-white/10 rounded-[24px] flex-1 min-w-[270px] max-w-[340px] bg-white dark:bg-[#1e293b]/50 shadow-[0_6px_10px_-1px_rgba(0,0,0,0.06)] hover:-translate-y-2 hover:shadow-[0_18px_32px_rgba(0,0,0,0.1)] transition-colors duration-300">
            <div
              className="w-[50px] h-[50px] rounded-[14px] flex items-center justify-center mb-4 text-[1.3rem]"
              style={{ background: '#f0fdfa', color: '#14b8a6' }}
            >
              <Zap size={22} />
            </div>
            <h3 className="mb-2 text-[1.15rem] font-bold text-[#0f172a] dark:text-slate-100 transition-colors duration-300">
              Real-time Flow
            </h3>
            <p className="text-[0.98rem] text-[#64748b] dark:text-slate-300 leading-relaxed transition-colors duration-300">
              Experience lightning fast processing speeds designed for heavy
              workflows.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}