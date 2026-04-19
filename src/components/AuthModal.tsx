import { useState } from 'react';
import { Mail, Lock, User, ShieldCheck, X, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: any) => void;
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Confirm Password Check (Only for Signup)
    if (!isLogin && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    setLoading(true);
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';
    
    try {
     const res = await fetch(`https://texsum-backend.onrender.com${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        }),
      });
      
      const data = await res.json();

      if (res.ok) {
        if (isLogin) {
          onAuthSuccess(data.user);
        } else {
          window.location.href = `/verify-otp?email=${formData.email}`;
        }
      } else {
        alert(data.msg || "Error occurred");
      }
    } catch (err) {
      alert("Backend connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#0b1220] p-8 rounded-3xl w-full max-w-md border border-white/10 shadow-2xl relative">
        <button onClick={onClose} className="absolute right-6 top-6 text-slate-400 hover:text-white">
          <X size={20} />
        </button>

        <div className="flex justify-center mb-6">
          <div className="bg-teal-500/20 p-3 rounded-2xl text-teal-400">
            <ShieldCheck size={32} />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white text-center mb-2">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-3 top-3 text-slate-500" size={20} />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white focus:border-teal-500 outline-none"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required={!isLogin}
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-slate-500" size={20} />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white focus:border-teal-500 outline-none"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-500" size={20} />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white focus:border-teal-500 outline-none"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>

          {/* NEW: Confirm Password Field (Signup only) */}
          {!isLogin && (
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-slate-500" size={20} />
              <input
                type="password"
                placeholder="Confirm Password"
                className={`w-full bg-slate-900 border rounded-xl py-3 pl-10 pr-4 text-white outline-none transition-all ${
                  formData.confirmPassword && formData.password !== formData.confirmPassword 
                  ? 'border-red-500' 
                  : 'border-slate-800 focus:border-teal-500'
                }`}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                required={!isLogin}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-teal-500 hover:bg-teal-600 text-[#0b1220] font-bold py-3 rounded-xl flex items-center justify-center gap-2"
          >
            {loading ? "Processing..." : (isLogin ? "Log In" : "Sign Up")}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <p className="mt-6 text-center text-slate-400 text-sm">
          {isLogin ? "New here?" : "Joined already?"}{" "}
          <span 
            className="text-teal-400 cursor-pointer font-semibold"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Create Account" : "Sign In"}
          </span>
        </p>
      </div>
    </div>
  );
}