import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  Wallet, 
  Calendar, 
  BookOpen, 
  Activity, 
  Clock,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../lib/utils';

export default function StudentHome() {
  const [profile, setProfile] = useState<any>(null);
  const [taps, setTaps] = useState<any[]>([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    fetch(`/api/student/${user.id}/profile`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => setProfile(data));

    fetch(`/api/student/${user.id}/attendance`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => setTaps(data.slice(0, 5)));
  }, []);

  if (!profile) return <div className="text-white">Loading...</div>;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
          <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
            <img 
              src={profile.photo_url || `https://i.pravatar.cc/150?u=${profile.id}`} 
              alt={profile.name} 
              className="w-32 h-32 rounded-2xl border-4 border-blue-500/30 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="text-center md:text-left space-y-2">
              <h1 className="text-3xl text-white font-bold">{profile.name}</h1>
              <p className="text-white/60 font-mono">{profile.id}</p>
              <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
                <Badge label={profile.class} />
                <Badge label={`Sem ${profile.semester}`} />
                <Badge label={profile.department} />
              </div>
            </div>
            <div className="md:ml-auto text-center md:text-right">
              <p className="text-white/40 text-sm font-medium mb-1">Wallet Balance</p>
              <h2 className="text-4xl text-white font-bold tracking-tight">
                {formatCurrency(profile.wallet_balance)}
              </h2>
              <button className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-full transition-all">
                Quick Recharge
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] -z-10"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <QuickStat icon={Calendar} label="Attendance" value="92%" color="green" />
          <QuickStat icon={BookOpen} label="Books" value="3" color="blue" />
          <QuickStat icon={Activity} label="Activity" value="12h" color="orange" />
          <QuickStat icon={TrendingUp} label="Rank" value="#14" color="red" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Taps */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl text-white font-bold">Recent Taps</h3>
            <Clock className="text-white/20" />
          </div>
          <div className="space-y-4">
            {taps.map((tap, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <Activity size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">{tap.reader_id}</p>
                    <p className="text-white/40 text-xs">{formatDate(tap.timestamp)}</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase rounded-full">
                  {tap.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts / Notices */}
        <div className="space-y-6">
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-3xl p-8 flex gap-6 items-start">
            <div className="p-3 bg-orange-500/20 rounded-2xl text-orange-400">
              <AlertCircle size={24} />
            </div>
            <div>
              <h4 className="text-orange-400 font-bold mb-2">Low Attendance Warning</h4>
              <p className="text-white/60 text-sm leading-relaxed">
                Your attendance in ECE301 is currently 72%. Please ensure it stays above 75% to avoid being flagged.
              </p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-xl text-white font-bold mb-6">Latest Notice</h3>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
              <h4 className="text-white font-bold mb-2">Semester Exam Schedule</h4>
              <p className="text-white/40 text-sm mb-4">Posted by Admin • 2 hours ago</p>
              <p className="text-white/60 text-sm leading-relaxed">
                The final semester exam schedule for 2024 has been released. Please check the notice board or download the PDF from the reports section.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <span className="px-3 py-1 bg-white/5 border border-white/10 text-white/60 text-xs font-bold rounded-full">
      {label}
    </span>
  );
}

function QuickStat({ icon: Icon, label, value, color }: any) {
  const colors = {
    blue: 'text-blue-400 bg-blue-500/10',
    green: 'text-green-400 bg-green-500/10',
    orange: 'text-orange-400 bg-orange-500/10',
    red: 'text-red-400 bg-red-500/10',
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${colors[color as keyof typeof colors]}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-white/40 text-xs font-medium mb-1">{label}</p>
        <p className="text-xl text-white font-bold">{value}</p>
      </div>
    </div>
  );
}
