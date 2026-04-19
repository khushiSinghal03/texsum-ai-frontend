import { useState } from 'react';
import { Languages, ArrowRightLeft, Loader2 } from 'lucide-react';

const LANGUAGE_OPTIONS = [
  'English', 'Hindi', 'Spanish', 'French', 'German',
  'Chinese', 'Japanese', 'Arabic', 'Russian', 'Portuguese',
];

// 1. Define Props to accept user from App.tsx
interface TranslatorProps {
  user: { _id: string; name: string; email: string } | null;
}

const Translator = ({ user }: TranslatorProps) => { // 2. Receive user prop
  const [sourceLang, setSourceLang] = useState('English');
  const [targetLang, setTargetLang] = useState('Hindi');
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [loading, setLoading] = useState(false);

  const maxChars = 2000;
  const charCount = sourceText.length;

  const handleTranslate = async () => {
    if (!sourceText.trim()) {
      setTranslatedText('');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('https://texsum-backend.onrender.com/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: sourceText,
          targetLanguage: targetLang,
          // 3. Pass the userId so the backend saves it to history
          userId: user?._id 
        }),
      });

      const data = await response.json();

      if (response.ok && data.translatedText) {
        setTranslatedText(data.translatedText);
      } else {
        setTranslatedText("Error: " + (data.error || "Failed to translate"));
      }
    } catch (error) {
      console.error("Translation Error:", error);
      setTranslatedText("Error: Could not reach the translation server.");
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const selectClass =
    'w-full rounded-xl border bg-white dark:bg-[#1e293b] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 outline-none transition-colors duration-300 border-slate-200 dark:border-white/10 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30';

  const textAreaBase =
    'w-full resize-none rounded-xl border bg-white dark:bg-[#1e293b] px-3 py-3 text-sm text-slate-900 dark:text-slate-100 outline-none transition-colors duration-300 border-slate-200 dark:border-white/10 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] pt-24 pb-10 px-4 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#008080] to-[#00cccc] text-white shadow-lg">
            <Languages size={26} />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100 transition-colors duration-300">
            AI Translator
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto transition-colors duration-300">
            Instantly translate your text between multiple languages using AI.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#1e293b]/50 shadow-xl border border-slate-100/60 dark:border-white/10 px-4 py-5 md:px-6 md:py-6 backdrop-blur-sm transition-colors duration-300">
          <div className="flex items-center gap-3 md:gap-4 mb-5 md:mb-6">
            <div className="flex-1">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">From</label>
              <select value={sourceLang} onChange={(e) => setSourceLang(e.target.value)} className={selectClass}>
                {LANGUAGE_OPTIONS.map((lang) => (<option key={lang} value={lang}>{lang}</option>))}
              </select>
            </div>

            <button type="button" onClick={handleSwap} className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1e293b] text-slate-600 shadow-sm hover:bg-slate-100 transition-colors">
              <ArrowRightLeft size={18} />
            </button>

            <div className="flex-1">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">To</label>
              <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)} className={selectClass}>
                {LANGUAGE_OPTIONS.map((lang) => (<option key={lang} value={lang}>{lang}</option>))}
              </select>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 md:gap-5">
            <div className="md:flex-1 flex flex-col">
              <textarea
                rows={8}
                maxLength={maxChars}
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Type or paste text..."
                className={textAreaBase}
              />
              <div className="mt-1 text-[0.7rem] text-slate-400">{charCount} / {maxChars}</div>
            </div>

            <div className="md:flex-1 flex flex-col">
              <div className={`relative ${textAreaBase} bg-slate-50 dark:bg-[#0b1220] min-h-[168px] overflow-y-auto`}>
                 {loading ? (
                    <div className="flex flex-col items-center justify-center h-full text-teal-600 py-10">
                        <Loader2 size={24} className="animate-spin mb-2" />
                        <span className="text-xs font-medium">Translating...</span>
                    </div>
                 ) : (
                    <div className="whitespace-pre-wrap">
                        {translatedText || <span className="text-slate-400 italic">Translation will appear here...</span>}
                    </div>
                 )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={handleTranslate}
              disabled={loading || !sourceText.trim()}
              className="bg-[#008080] hover:bg-[#006666] text-white px-8 py-2.5 rounded-xl font-medium shadow-md transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : null}
              {loading ? 'Translating...' : 'Translate'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Translator;