import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  UserCheck, 
  Wallet, 
  Activity, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { formatCurrency } from '../../lib/utils';
import socket from '../../socket';

const data = [
  { name: 'Mon', attendance: 85, spend: 450 },
  { name: 'Tue', attendance: 92, spend: 320 },
  { name: 'Wed', attendance: 88, spend: 580 },
  { name: 'Thu', attendance: 95, spend: 210 },
  { name: 'Fri', attendance: 82, spend: 490 },
];

export default function AdminHome() {
  const [stats, setStats] = useState<any>(null);
  const [readers, setReaders] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/admin/stats', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => setStats(data));

    fetch('/api/admin/readers', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => setReaders(data));

    socket.on('reader_status', (updatedReaders) => {
      setReaders(updatedReaders);
    });

    return () => {
      socket.off('reader_status');
    };
  }, []);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Students" 
          value={stats?.totalStudents || 0} 
          icon={Users} 
          trend="+12%" 
          positive={true} 
          color="blue"
        />
        <StatCard 
          title="Total Staff" 
          value={stats?.totalStaff || 0} 
          icon={UserCheck} 
          trend="+2%" 
          positive={true} 
          color="green"
        />
        <StatCard 
          title="System Wallet" 
          value={formatCurrency(stats?.totalWallet || 0)} 
          icon={Wallet} 
          trend="-5%" 
          positive={false} 
          color="orange"
        />
        <StatCard 
          title="Live Taps" 
          value="1,284" 
          icon={Activity} 
          trend="+18%" 
          positive={true} 
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-6">Institution Activity</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAttend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3A86FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3A86FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1F2E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="attendance" stroke="#3A86FF" fillOpacity={1} fill="url(#colorAttend)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-6">Reader Status</h3>
          <div className="space-y-4">
            {readers.map((reader) => (
              <div key={reader.reader_id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${reader.status === 'online' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                  <div>
                    <p className="text-white text-sm font-medium">{reader.location}</p>
                    <p className="text-white/40 text-[10px] uppercase font-bold">{reader.reader_type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white/60 text-[10px] font-mono">{reader.reader_id}</p>
                  <p className="text-white/20 text-[10px]">{reader.status === 'online' ? 'Active' : 'Offline'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, trend, positive, color }: any) {
  const colors = {
    blue: 'text-blue-400 bg-blue-500/10',
    green: 'text-green-400 bg-green-500/10',
    orange: 'text-orange-400 bg-orange-500/10',
    red: 'text-red-400 bg-red-500/10',
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${colors[color as keyof typeof colors]}`}>
          <Icon size={24} />
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold ${positive ? 'text-green-400' : 'text-red-400'}`}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {trend}
        </div>
      </div>
      <div>
        <p className="text-white/40 text-sm font-medium mb-1">{title}</p>
        <h2 className="text-2xl text-white font-bold tracking-tight">{value}</h2>
      </div>
      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon size={120} />
      </div>
    </motion.div>
  );
}
