import React from 'react';
import { CheckCircle, Users, BarChart3, Clock, UserCheck, AlertTriangle } from 'lucide-react';
import { User } from '../../types/User';
import StatsCard from '../common/StatsCard';
import ApprovalCard from '../faculty/ApprovalCard';

interface FacultyDashboardProps {
  user: User;
  activeTab: string;
}

const FacultyDashboard: React.FC<FacultyDashboardProps> = ({ user, activeTab }) => {
  const mockPendingApprovals = [
    {
      id: '1',
      studentName: 'Arjun Sharma',
      studentId: 'CSE2021001',
      achievementTitle: 'Hackathon Winner - TechFest 2024',
      type: 'competition',
      submissionDate: '2024-01-08',
      documents: ['certificate.pdf', 'participation_proof.jpg']
    },
    {
      id: '2',
      studentName: 'Sneha Patel',
      studentId: 'CSE2021045',
      achievementTitle: 'Google Cloud Certification',
      type: 'certification',
      submissionDate: '2024-01-07',
      documents: ['certificate.pdf']
    }
  ];

  const renderOverview = () => (
    <div className="p-6 space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Faculty Dashboard</h1>
        <p className="opacity-90">Manage and approve student achievements</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Pending Approvals"
          value="8"
          icon={Clock}
          trend="2 urgent"
          color="amber"
        />
        <StatsCard
          title="Students Under Guidance"
          value="24"
          icon={Users}
          trend="Active semester"
          color="blue"
        />
        <StatsCard
          title="Approved This Month"
          value="15"
          icon={CheckCircle}
          trend="+3 from last month"
          color="emerald"
        />
        <StatsCard
          title="Average Response Time"
          value="2.3 days"
          icon={BarChart3}
          trend="Improved by 0.5d"
          color="purple"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <AlertTriangle className="w-6 h-6 mr-2 text-amber-600" />
            Urgent Approvals Required
          </h2>
        </div>
        <div className="p-6 space-y-4">
          {mockPendingApprovals.map((approval) => (
            <ApprovalCard key={approval.id} approval={approval} />
          ))}
        </div>
      </div>
    </div>
  );

  const renderApprovals = () => (
    <div className="p-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Pending Approvals</h2>
        </div>
        <div className="p-6 space-y-4">
          {mockPendingApprovals.map((approval) => (
            <ApprovalCard key={approval.id} approval={approval} showActions />
          ))}
        </div>
      </div>
    </div>
  );

  switch (activeTab) {
    case 'approvals':
      return renderApprovals();
    case 'students':
      return (
        <div className="p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">My Students</h2>
            </div>
            <div className="p-6">
              <div className="text-gray-500 text-center py-8">Students list will be displayed here</div>
            </div>
          </div>
        </div>
      );
    default:
      return renderOverview();
  }
};

export default FacultyDashboard;