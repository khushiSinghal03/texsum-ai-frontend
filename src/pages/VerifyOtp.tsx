import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ShieldCheck, Loader2 } from 'lucide-react';

export default function VerifyOtp({ setUser }: { setUser: (u: any) => void }) {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = searchParams.get('email');

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('https://texsum-backend.onrender.com/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();
      if (res.ok) {
        setUser(data.user); // Logs the user in
        navigate('/');      // Redirects to home
      } else {
        alert(data.msg || "Invalid OTP");
      }
    } catch (err) {
      alert("Verification failed. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] px-4">
      <div className="bg-[#0b1220] p-8 rounded-3xl border border-white/10 w-full max-w-sm text-center">
        <div className="inline-block p-3 bg-teal-500/20 rounded-2xl text-teal-400 mb-6">
          <ShieldCheck size={32} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Check your email</h2>
        <p className="text-slate-400 text-sm mb-8">We sent a code to <br/><span className="text-white font-medium">{email}</span></p>
        
        <form onSubmit={handleVerify} className="space-y-4">
          <input 
            type="text" 
            maxLength={6}
            placeholder="000000"
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-4 text-center text-2xl tracking-[10px] text-white focus:border-teal-500 outline-none"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <button 
            type="submit" 
            disabled={loading || otp.length < 6}
            className="w-full bg-teal-500 hover:bg-teal-600 text-[#0b1220] font-bold py-3 rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 size={18} className="animate-spin" />}
            Verify Account
          </button>
        </form>
      </div>
    </div>
  );
}