import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import DashboardLayout from './components/DashboardLayout';
import StudentHome from './pages/Student/Home';
import AdminHome from './pages/Admin/Home';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login/:role" element={<Login />} />
        
        {/* Student Dashboard */}
        <Route path="/dashboard/student" element={
          <ProtectedRoute allowedRoles={['student']}>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<StudentHome />} />
          <Route path="attendance" element={<Placeholder title="Attendance" />} />
          <Route path="payments" element={<Placeholder title="Payments" />} />
          <Route path="access" element={<Placeholder title="Access Logs" />} />
          <Route path="library" element={<Placeholder title="Library" />} />
          <Route path="activity" element={<Placeholder title="Activity" />} />
          <Route path="notices" element={<Placeholder title="Notices" />} />
          <Route path="leave" element={<Placeholder title="Leave Request" />} />
        </Route>

        {/* Staff Dashboard */}
        <Route path="/dashboard/staff" element={
          <ProtectedRoute allowedRoles={['staff']}>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Placeholder title="Staff Home" />} />
          <Route path="profile" element={<Placeholder title="My Profile" />} />
          <Route path="attendance" element={<Placeholder title="My Attendance" />} />
          <Route path="class-attendance" element={<Placeholder title="Class Attendance" />} />
          <Route path="lookup" element={<Placeholder title="Student Lookup" />} />
          <Route path="library" element={<Placeholder title="Library" />} />
          <Route path="notices" element={<Placeholder title="Notices" />} />
          <Route path="leave" element={<Placeholder title="Leave Request" />} />
        </Route>

        {/* Admin Dashboard */}
        <Route path="/dashboard/admin" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<AdminHome />} />
          <Route path="students" element={<Placeholder title="Students" />} />
          <Route path="staff" element={<Placeholder title="Staff" />} />
          <Route path="attendance" element={<Placeholder title="Attendance" />} />
          <Route path="payments" element={<Placeholder title="Payments" />} />
          <Route path="access" element={<Placeholder title="Access Logs" />} />
          <Route path="library" element={<Placeholder title="Library" />} />
          <Route path="activity" element={<Placeholder title="Activity" />} />
          <Route path="readers" element={<Placeholder title="Readers" />} />
          <Route path="notices" element={<Placeholder title="Notices" />} />
          <Route path="leave" element={<Placeholder title="Leave Requests" />} />
        </Route>

        {/* Super Admin Dashboard */}
        <Route path="/dashboard/superadmin" element={
          <ProtectedRoute allowedRoles={['superadmin']}>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Placeholder title="Super Admin Home" />} />
          <Route path="users" element={<Placeholder title="User Management" />} />
          <Route path="admins" element={<Placeholder title="Admin Accounts" />} />
          <Route path="audit" element={<Placeholder title="Audit Log" />} />
          <Route path="readers" element={<Placeholder title="Reader Control" />} />
          <Route path="settings" element={<Placeholder title="System Settings" />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
      <h2 className="text-3xl text-white font-bold mb-4">{title}</h2>
      <p className="text-white/40">This module is currently under development.</p>
    </div>
  );
}
