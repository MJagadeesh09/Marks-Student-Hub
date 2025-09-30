import React, { useState } from 'react';
import { User } from '../types/User';
import StudentDashboard from './dashboards/StudentDashboard';
import FacultyDashboard from './dashboards/FacultyDashboard';
import AdminDashboard from './dashboards/AdminDashboard';
import Sidebar from './layout/Sidebar';
import Header from './layout/Header';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderDashboard = () => {
    switch (user.role) {
      case 'student':
        return <StudentDashboard user={user} activeTab={activeTab} />;
      case 'faculty':
        return <FacultyDashboard user={user} activeTab={activeTab} />;
      case 'admin':
        return <AdminDashboard user={user} activeTab={activeTab} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar user={user} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} onLogout={onLogout} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          {renderDashboard()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;