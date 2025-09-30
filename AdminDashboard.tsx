import React from 'react';
import { Users, BarChart3, FileText, TrendingUp, School, Award, UserPlus } from 'lucide-react';
import { User } from '../../types/User';
import StatsCard from '../common/StatsCard';

interface AdminDashboardProps {
  user: User;
  activeTab: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, activeTab }) => {
  const renderOverview = () => (
    <div className="p-6 space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
        <p className="opacity-90">System overview and institutional analytics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Students"
          value="1,248"
          icon={Users}
          trend="+12 new this month"
          color="blue"
        />
        <StatsCard
          title="Active Faculty"
          value="86"
          icon={School}
          trend="98% engagement"
          color="emerald"
        />
        <StatsCard
          title="Total Achievements"
          value="3,567"
          icon={Award}
          trend="+145 this month"
          color="purple"
        />
        <StatsCard
          title="System Usage"
          value="94%"
          icon={TrendingUp}
          trend="+2% from last month"
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Department Overview</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Computer Science</span>
              <span className="font-semibold">456 students</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Electronics</span>
              <span className="font-semibold">342 students</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Mechanical</span>
              <span className="font-semibold">287 students</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Civil</span>
              <span className="font-semibold">163 students</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-start space-x-3">
              <UserPlus className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900">25 new students registered</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Award className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900">145 achievements approved</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <FileText className="w-5 h-5 text-purple-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900">Monthly report generated</p>
                <p className="text-xs text-gray-500">3 days ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  switch (activeTab) {
    case 'users':
      return (
        <div className="p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">User Management</h2>
            </div>
            <div className="p-6">
              <div className="text-gray-500 text-center py-8">User management interface will be displayed here</div>
            </div>
          </div>
        </div>
      );
    case 'reports':
      return (
        <div className="p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">System Reports</h2>
            </div>
            <div className="p-6">
              <div className="text-gray-500 text-center py-8">Reports and analytics will be displayed here</div>
            </div>
          </div>
        </div>
      );
    default:
      return renderOverview();
  }
};

export default AdminDashboard;