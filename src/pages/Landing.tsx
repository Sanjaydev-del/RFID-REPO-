import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Cpu, Activity, User, Users, Shield, Lock, ArrowRight, Zap, CreditCard, BookOpen } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#030712] text-white p-4 md:p-8 flex flex-col justify-center items-center relative overflow-hidden selection:bg-blue-500/30">
      {/* Ambient Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-4 relative z-10">
        
        {/* Hero Bento */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-4 lg:col-span-3 bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-md flex flex-col justify-center relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
            <Cpu size={240} />
          </div>
          <div className="w-16 h-16 bg-blue-500/20 border border-blue-500/30 rounded-2xl flex items-center justify-center mb-8">
            <Cpu className="text-blue-400 w-8 h-8" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            SmartRFID <span className="text-white/30">Campus</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-xl leading-relaxed">
            One card. One tap. Infinite clarity. A unified interface for attendance, payments, access control, and library management.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-8">
            <FeaturePill icon={Zap} label="< 50ms Response" />
            <FeaturePill icon={CreditCard} label="Digital Wallet" />
            <FeaturePill icon={BookOpen} label="Library Sync" />
          </div>
        </motion.div>

        {/* Status Bento */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-4 lg:col-span-1 bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-md flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-[50px]" />
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </div>
              <span className="text-green-400 font-mono text-sm font-bold tracking-wider uppercase">System Online</span>
            </div>
            <p className="text-white/40 text-sm">All endpoints active</p>
          </div>
          
          <div className="mt-12">
            <Activity className="text-white/20 w-12 h-12 mb-4" />
            <div className="text-4xl font-bold font-mono text-white">100%</div>
            <div className="text-white/40 text-sm mt-1">Accuracy Rate</div>
          </div>
        </motion.div>

        {/* Login Cards */}
        <LoginCard role="student" title="Student" desc="View attendance, wallet & library" icon={User} color="blue" delay={0.2} />
        <LoginCard role="staff" title="Staff" desc="Manage classes & student lookups" icon={Users} color="green" delay={0.3} />
        <LoginCard role="admin" title="Admin" desc="Campus overview & reader management" icon={Shield} color="orange" delay={0.4} />
        <LoginCard role="superadmin" title="Super Admin" desc="System settings & audit logs" icon={Lock} color="red" delay={0.5} />

      </div>
    </div>
  );
}

function FeaturePill({ icon: Icon, label }: { icon: any, label: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium">
      <Icon size={16} className="text-white/40" />
      {label}
    </div>
  );
}

function LoginCard({ role, title, desc, icon: Icon, color, delay }: any) {
  const colorStyles = {
    blue: 'hover:bg-blue-500/10 hover:border-blue-500/30 text-blue-400',
    green: 'hover:bg-green-500/10 hover:border-green-500/30 text-green-400',
    orange: 'hover:bg-orange-500/10 hover:border-orange-500/30 text-orange-400',
    red: 'hover:bg-red-500/10 hover:border-red-500/30 text-red-400',
  };

  const bgStyles = {
    blue: 'bg-blue-500/10',
    green: 'bg-green-500/10',
    orange: 'bg-orange-500/10',
    red: 'bg-red-500/10',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="col-span-1"
    >
      <Link 
        to={`/login/${role}`}
        className={cn(
          "block h-full bg-white/[0.03] border border-white/10 rounded-3xl p-6 transition-all duration-300 group",
          colorStyles[color as keyof typeof colorStyles]
        )}
      >
        <div className="flex flex-col h-full justify-between">
          <div className="flex justify-between items-start mb-8">
            <div className={cn("p-3 rounded-2xl transition-colors", bgStyles[color as keyof typeof bgStyles])}>
              <Icon size={24} />
            </div>
            <ArrowRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-current transition-colors">{title}</h3>
            <p className="text-sm text-white/40 leading-relaxed">{desc}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
