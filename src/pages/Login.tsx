import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Cpu, ArrowLeft, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

const roleConfigs = {
  student: { title: 'Student', color: 'blue', accent: 'bg-blue-600 hover:bg-blue-500', text: 'text-blue-400' },
  staff: { title: 'Staff', color: 'green', accent: 'bg-green-600 hover:bg-green-500', text: 'text-green-400' },
  admin: { title: 'Admin', color: 'orange', accent: 'bg-orange-600 hover:bg-orange-500', text: 'text-orange-400' },
  superadmin: { title: 'Super Admin', color: 'red', accent: 'bg-red-600 hover:bg-red-500', text: 'text-red-400' },
};

export default function Login() {
  const { role } = useParams<{ role: string }>();
  const navigate = useNavigate();
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const config = roleConfigs[role as keyof typeof roleConfigs] || roleConfigs.student;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, password, role }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate(`/dashboard/${role}`);
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2 text-white/40 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={18} />
          <span>Back to Home</span>
        </Link>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col items-center mb-8">
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4", config.accent)}>
              <Cpu className="text-white" size={24} />
            </div>
            <h2 className="text-2xl text-white font-bold tracking-tight">SmartRFID Campus</h2>
            <p className={cn("text-sm font-bold uppercase tracking-widest mt-1", config.text)}>
              {config.title} Login
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-white/40 text-xs font-bold uppercase tracking-wider mb-2">Institution ID</label>
              <input 
                type="text" 
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="e.g. KCE-2024-0847"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-white/20 transition-all font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-white/40 text-xs font-bold uppercase tracking-wider mb-2">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-white/20 transition-all"
                required
              />
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
                {error}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className={cn(
                "w-full py-3 rounded-xl text-white font-bold transition-all flex items-center justify-center gap-2",
                config.accent,
                loading && "opacity-50 cursor-not-allowed"
              )}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
