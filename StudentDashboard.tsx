import React from 'react';
import { Trophy, Upload, TrendingUp, Calendar, Award, BookOpen, Target } from 'lucide-react';
import { User } from '../../types/User';
import StatsCard from '../common/StatsCard';
import AchievementCard from '../common/AchievementCard';
import ActivityUpload from '../student/ActivityUpload';
import Portfolio from '../student/Portfolio';

interface StudentDashboardProps {
  user: User;
  activeTab: string;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, activeTab }) => {
  const mockAchievements = [
    {
      id: '1',
      title: 'Best Paper Award - ICSE 2024',
      type: 'conference' as const,
      description: 'Presented research paper on AI in Software Engineering',
      date: '2024-01-15',
      status: 'approved' as const,
      points: 100,
      approvedBy: 'Dr. Priya Mehta'
    },
    {
      id: '2',
      title: 'AWS Cloud Practitioner Certification',
      type: 'certification' as const,
      description: 'Successfully completed AWS Cloud Practitioner exam',
      date: '2024-01-10',
      status: 'approved' as const,
      points: 75
    },
    {
      id: '3',
      title: 'Hackathon Winner - TechFest 2024',
      type: 'competition' as const,
      description: 'First place in college hackathon',
      date: '2024-01-05',
      status: 'pending' as const,
      points: 150
    }
  ];

  const renderOverview = () => (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, {user.name}!</h1>
        <p className="opacity-90 mb-4">Here's your achievement summary for this semester</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold">325</div>
            <div className="text-sm opacity-80">Total Points</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">12</div>
            <div className="text-sm opacity-80">Achievements</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{user.cgpa}</div>
            <div className="text-sm opacity-80">CGPA</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">Sem {user.semester}</div>
            <div className="text-sm opacity-80">Current</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Achievements"
          value="12"
          icon={Trophy}
          trend="+2 this month"
          color="blue"
        />
        <StatsCard
          title="Pending Approvals"
          value="3"
          icon={Upload}
          trend="2 recent uploads"
          color="amber"
        />
        <StatsCard
          title="Activity Points"
          value="325"
          icon={TrendingUp}
          trend="+45 this month"
          color="emerald"
        />
        <StatsCard
          title="Portfolio Score"
          value="87%"
          icon={Target}
          trend="+5% improvement"
          color="purple"
        />
      </div>

      {/* Recent Achievements */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Award className="w-6 h-6 mr-2 text-blue-600" />
            Recent Achievements
          </h2>
        </div>
        <div className="p-6 space-y-4">
          {mockAchievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Calendar className="w-6 h-6 mr-2 text-emerald-600" />
            Upcoming Opportunities
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
              <BookOpen className="w-5 h-5 text-blue-600 mr-3" />
              <div>
                <h3 className="font-medium text-gray-900">AI/ML Workshop</h3>
                <p className="text-sm text-gray-600">Feb 15, 2024 • 50 points</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-emerald-50 rounded-lg border border-emerald-200">
              <Trophy className="w-5 h-5 text-emerald-600 mr-3" />
              <div>
                <h3 className="font-medium text-gray-900">Code Challenge 2024</h3>
                <p className="text-sm text-gray-600">Feb 20, 2024 • Up to 200 points</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  switch (activeTab) {
    case 'upload':
      return <ActivityUpload />;
    case 'portfolio':
      return <Portfolio user={user} achievements={mockAchievements} />;
    case 'achievements':
      return (
        <div className="p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">All Achievements</h2>
            </div>
            <div className="p-6 space-y-4">
              {mockAchievements.map((achievement) => (
                <AchievementCard key={achievement.id} achievement={achievement} showDetails />
              ))}
            </div>
          </div>
        </div>
      );
    default:
      return renderOverview();
  }
};

export default StudentDashboard;