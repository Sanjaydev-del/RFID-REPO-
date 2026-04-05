import React from 'react';
import { Bell, Search } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  user: any;
}

const roleColors = {
  student: 'bg-blue-500/20 text-blue-400',
  staff: 'bg-green-500/20 text-green-400',
  admin: 'bg-orange-500/20 text-orange-400',
  superadmin: 'bg-red-500/20 text-red-400',
};

export default function Navbar({ user }: NavbarProps) {
  return (
    <header className="h-16 border-b border-white/5 bg-[#0A0F1E]/80 backdrop-blur-md fixed top-0 right-0 left-64 z-30 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 w-96">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-blue-500/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-white/40 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0A0F1E]"></span>
        </button>

        <div className="h-8 w-[1px] bg-white/10"></div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-white text-sm font-medium">{user?.name || 'User'}</p>
            <span className={cn(
              "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full",
              roleColors[user?.role as keyof typeof roleColors] || 'bg-white/10 text-white/60'
            )}>
              {user?.role || 'Role'}
            </span>
          </div>
          <img 
            src={user?.photo_url || `https://i.pravatar.cc/150?u=${user?.id}`} 
            alt="Profile" 
            className="w-10 h-10 rounded-full border border-white/10"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
