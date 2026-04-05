import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Home, 
  User, 
  Calendar, 
  CreditCard, 
  Lock, 
  BookOpen, 
  Activity, 
  Bell, 
  FileText, 
  Users, 
  Cpu, 
  Settings, 
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  role: 'student' | 'staff' | 'admin' | 'superadmin';
}

const roleConfigs = {
  student: {
    color: 'border-blue-500',
    links: [
      { to: '/dashboard/student', icon: Home, label: 'Home' },
      { to: '/dashboard/student/attendance', icon: Calendar, label: 'Attendance' },
      { to: '/dashboard/student/payments', icon: CreditCard, label: 'Payments' },
      { to: '/dashboard/student/access', icon: Lock, label: 'Access Logs' },
      { to: '/dashboard/student/library', icon: BookOpen, label: 'Library' },
      { to: '/dashboard/student/activity', icon: Activity, label: 'Activity' },
      { to: '/dashboard/student/notices', icon: Bell, label: 'Notices' },
      { to: '/dashboard/student/leave', icon: FileText, label: 'Leave Request' },
    ]
  },
  staff: {
    color: 'border-green-500',
    links: [
      { to: '/dashboard/staff', icon: Home, label: 'Home' },
      { to: '/dashboard/staff/profile', icon: User, label: 'My Profile' },
      { to: '/dashboard/staff/attendance', icon: Calendar, label: 'My Attendance' },
      { to: '/dashboard/staff/class-attendance', icon: Users, label: 'Class Attendance' },
      { to: '/dashboard/staff/lookup', icon: User, label: 'Student Lookup' },
      { to: '/dashboard/staff/library', icon: BookOpen, label: 'Library' },
      { to: '/dashboard/staff/notices', icon: Bell, label: 'Notices' },
      { to: '/dashboard/staff/leave', icon: FileText, label: 'Leave Request' },
    ]
  },
  admin: {
    color: 'border-orange-500',
    links: [
      { to: '/dashboard/admin', icon: Home, label: 'Home' },
      { to: '/dashboard/admin/students', icon: Users, label: 'Students' },
      { to: '/dashboard/admin/staff', icon: User, label: 'Staff' },
      { to: '/dashboard/admin/attendance', icon: Calendar, label: 'Attendance' },
      { to: '/dashboard/admin/payments', icon: CreditCard, label: 'Payments' },
      { to: '/dashboard/admin/access', icon: Lock, label: 'Access Logs' },
      { to: '/dashboard/admin/library', icon: BookOpen, label: 'Library' },
      { to: '/dashboard/admin/activity', icon: Activity, label: 'Activity' },
      { to: '/dashboard/admin/readers', icon: Cpu, label: 'Readers' },
      { to: '/dashboard/admin/notices', icon: Bell, label: 'Notices' },
      { to: '/dashboard/admin/leave', icon: FileText, label: 'Leave Requests' },
    ]
  },
  superadmin: {
    color: 'border-red-500',
    links: [
      { to: '/dashboard/superadmin', icon: Home, label: 'Home' },
      { to: '/dashboard/superadmin/users', icon: Users, label: 'User Management' },
      { to: '/dashboard/superadmin/admins', icon: ShieldCheck, label: 'Admin Accounts' },
      { to: '/dashboard/superadmin/audit', icon: FileText, label: 'Audit Log' },
      { to: '/dashboard/superadmin/readers', icon: Cpu, label: 'Reader Control' },
      { to: '/dashboard/superadmin/settings', icon: Settings, label: 'System Settings' },
    ]
  }
};

export default function Sidebar({ role }: SidebarProps) {
  const navigate = useNavigate();
  const config = roleConfigs[role];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className={cn(
      "w-64 h-screen bg-[#0A0F1E] border-r border-white/5 flex flex-col fixed left-0 top-0 z-40",
      "border-t-4", config.color
    )}>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Cpu className="text-white" size={20} />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">SmartRFID</span>
        </div>

        <nav className="space-y-1">
          {config.links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-white/5 text-white" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              <link.icon size={20} className={cn(
                "transition-colors",
                "group-hover:text-white"
              )} />
              <span className="font-medium">{link.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
