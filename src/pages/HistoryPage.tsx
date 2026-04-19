import { useState, useEffect } from 'react';
import { Clock, MessageSquare, Languages, ChevronRight } from 'lucide-react';

const HistoryPage = ({ user }: { user: any }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch(`https://texsum-backend.onrender.com/api/history/${user._id || user.id}`);
        const result = await response.json();
        if (result.success) setHistory(result.data);
      } catch (error) {
        console.error("Failed to load history");
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchHistory();
  }, [user]);

  if (loading) return <div className="pt-32 text-center dark:text-white">Loading your history...</div>;

  return (
    <div className="min-h-screen pt-28 pb-12 px-6 bg-slate-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <Clock className="text-teal-500" /> Activity History
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">View your past summarizations and translations.</p>
        </header>

        <div className="space-y-4">
          {history.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-white/5 rounded-3xl border border-dashed border-slate-200 dark:border-white/10">
              <p className="text-slate-400">No history found yet. Start by summarizing a document!</p>
            </div>
          ) : (
            history.map((item: any) => (
              <div key={item._id} className="group bg-white dark:bg-white/5 p-6 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-teal-500/50 transition-all shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-900/20 text-teal-600">
                      {item.type === 'summary' ? <MessageSquare size={20} /> : <Languages size={20} />}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-teal-600 bg-teal-50 dark:bg-teal-900/30 px-2 py-0.5 rounded">
                        {item.type}
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-white mt-1 line-clamp-1">{item.inputContent}</h3>
                      <p className="text-xs text-slate-400 mt-1">{new Date(item.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <ChevronRight className="text-slate-300 group-hover:text-teal-500 transition-colors" />
                </div>
                <div className="mt-4 p-4 bg-slate-50 dark:bg-black/20 rounded-xl text-sm text-slate-600 dark:text-slate-300 line-clamp-2 italic">
                  "{item.outputContent}"
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;