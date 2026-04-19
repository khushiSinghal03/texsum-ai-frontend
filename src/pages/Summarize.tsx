import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Zap, AlertCircle } from 'lucide-react';

type SummaryLength = 'short' | 'medium' | 'long';
type SummaryStyle = 'paragraph' | 'bullets';

// 1. Define the Props to receive the user from App.tsx
interface SummarizeProps {
  user: { _id: string; name: string; email: string } | null;
}

export default function Summarize({ user }: SummarizeProps) {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [summaryLength, setSummaryLength] = useState<SummaryLength>('medium');
  const [summaryStyle, setSummaryStyle] = useState<SummaryStyle>('paragraph');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!inputText.trim() && !file) {
      setError('Please enter some text or upload a file.');
      return;
    }

    try {
      setLoading(true);
      setOutputText('');
      
      const backendUrl = 'https://texsum-backend.onrender.com/api/summarize'; 
      
      // 2. FormData preparation
      const formData = new FormData();
      
      // Append the file if it exists
      if (file) {
        formData.append("file", file);
      }
      
      // Use the correct state variable names
      formData.append("text", inputText);
      formData.append("length", summaryLength);
      formData.append("style", summaryStyle);

      // 3. IMPORTANT: Send the userId if the user is logged in
      if (user?._id) {
        formData.append("userId", user._id);
      }

      const response = await fetch(backendUrl, {
        method: 'POST',
        body: formData,
        // No Content-Type header here - the browser handles the boundary!
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate summary');
      }

      setOutputText(data.summary || '');
    } catch (err: any) {
      console.error('Frontend Error:', err);
      const message = err.message === 'Failed to fetch' 
        ? 'Cannot reach backend. Is the server running on port 8080?' 
        : err.message;
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f9fb] dark:bg-[#0f172a] font-['Inter'] pt-24 pb-14 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <section className="max-w-5xl mx-auto bg-transparent">
        <div className="text-center">
          <div className="w-16 h-16 bg-teal-700 flex items-center justify-center rounded-xl mx-auto text-white text-2xl mb-4 shadow-lg shadow-teal-700/20">
            <FileText size={28} />
          </div>
          <h2 className="text-[32px] sm:text-[36px] font-bold text-[#004d4d] dark:text-slate-100 mt-1 mb-2">
            Text Summarizer
          </h2>
          <p className="text-[1rem] sm:text-[1.05rem] text-[#6b7280] dark:text-slate-400">
            Extract key insights from long texts in seconds with AI
          </p>
        </div>

        {error && (
          <div className="mt-6 max-w-2xl mx-auto bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-lg flex items-center gap-3 text-red-700 dark:text-red-400 animate-in fade-in slide-in-from-top-1">
            <AlertCircle size={20} />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8">
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex flex-col items-start min-w-[230px]">
              <label className="text-[0.95rem] font-semibold mb-2 text-[#555] dark:text-slate-200">
                Summary Length
              </label>
              <select
                value={summaryLength}
                onChange={(e) => setSummaryLength(e.target.value as SummaryLength)}
                className="px-4 py-2.5 rounded-lg border border-[#ddd] dark:border-white/10 min-w-[230px] bg-white dark:bg-[#1e293b] text-gray-900 dark:text-slate-100 focus:ring-2 focus:ring-teal-500 outline-none shadow-sm transition-all"
              >
                <option value="short">Quick Overview</option>
                <option value="medium">Medium-Balanced</option>
                <option value="long">Detailed</option>
              </select>
            </div>

            <div className="flex flex-col items-start min-w-[230px]">
              <label className="text-[0.95rem] font-semibold mb-2 text-[#555] dark:text-slate-200">
                Summary Style
              </label>
              <select 
                value={summaryStyle}
                onChange={(e) => setSummaryStyle(e.target.value as SummaryStyle)}
                className="px-4 py-2.5 rounded-lg border border-[#ddd] dark:border-white/10 min-w-[230px] bg-white dark:bg-[#1e293b] text-gray-900 dark:text-slate-100 focus:ring-2 focus:ring-teal-500 outline-none shadow-sm transition-all"
              >
                <option value="paragraph">Paragraph</option>
                <option value="bullets">Bullet Points</option>
              </select>
            </div>

            <div className="flex flex-col items-start min-w-[230px]">
              <label className="text-[0.95rem] font-semibold mb-2 text-[#555] dark:text-slate-200">
                Upload File
              </label>
              <input
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="px-4 py-2.5 rounded-lg border border-[#ddd] dark:border-white/10 min-w-[230px] bg-white dark:bg-[#1e293b] text-[0.8rem] text-gray-900 dark:text-slate-100 file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:bg-teal-600 file:text-white hover:file:bg-teal-700 transition-all cursor-pointer"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="flex-1 min-w-[280px] max-w-xl text-left">
              <label className="block mb-2 font-semibold text-[1.05rem] text-gray-800 dark:text-slate-100">
                Input Text
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste text here or upload a file..."
                className="w-full h-[240px] p-4 rounded-xl border border-[#ddd] dark:border-white/10 resize-none bg-white dark:bg-[#1e293b] text-gray-900 dark:text-slate-100 focus:ring-2 focus:ring-teal-500 outline-none shadow-sm transition-all"
              />
            </div>

            <div className="flex-1 min-w-[280px] max-w-xl text-left">
              <label className="block mb-2 font-semibold text-[1.05rem] text-gray-800 dark:text-slate-100">
                Summary Result
              </label>
              <div className="w-full h-[240px] p-4 rounded-xl border border-[#ddd] dark:border-white/10 overflow-y-auto bg-white dark:bg-[#1e293b] text-gray-900 dark:text-slate-100 shadow-sm custom-scrollbar">
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-full gap-3 text-teal-600">
                    <Zap size={24} className="animate-bounce" />
                    <span className="text-sm font-medium animate-pulse">Analyzing text...</span>
                  </div>
                ) : outputText ? (
                  <div className="whitespace-pre-wrap leading-relaxed text-sm">
                    {outputText}
                  </div>
                ) : (
                  <span className="text-gray-400 dark:text-slate-500 italic text-sm">Result will appear here...</span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              disabled={loading || (!inputText.trim() && !file)}
              className="bg-teal-700 dark:bg-teal-600 text-white px-12 py-3.5 rounded-full text-[1.05rem] font-semibold shadow-lg hover:shadow-teal-700/40 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
            >
              <Zap size={18} className={loading ? 'animate-spin' : ''} />
              {loading ? 'Processing...' : 'Generate Summary'}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-teal-700 dark:text-teal-400 font-medium hover:underline text-sm transition-all">
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}