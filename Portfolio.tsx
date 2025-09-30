import React from 'react';
import { Download, Share2, Eye, Trophy, Calendar, Award, ExternalLink } from 'lucide-react';
import { User } from '../../types/User';
import { Achievement } from '../../types/Achievement';

interface PortfolioProps {
  user: User;
  achievements: Achievement[];
}

const Portfolio: React.FC<PortfolioProps> = ({ user, achievements }) => {
  const approvedAchievements = achievements.filter(a => a.status === 'approved');
  const totalPoints = approvedAchievements.reduce((sum, a) => sum + a.points, 0);

  return (
    <div className="p-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <Trophy className="w-6 h-6 mr-2 text-blue-600" />
                Digital Portfolio
              </h2>
              <p className="text-gray-600 mt-1">Your verified achievement portfolio</p>
            </div>
            <div className="flex space-x-3">
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </button>
              <button className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </button>
              <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Portfolio Header */}
          <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl p-6 text-white mb-6">
            <div className="flex items-center space-x-4">
              <img
                src={user.avatar || 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'}
                alt={user.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-white"
              />
              <div>
                <h3 className="text-2xl font-bold">{user.name}</h3>
                <p className="opacity-90">{user.department}</p>
                <p className="opacity-75 text-sm">Student ID: {user.studentId}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{totalPoints}</div>
                <div className="text-sm opacity-80">Total Points</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{approvedAchievements.length}</div>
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

          {/* Achievement Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">Certifications</h4>
              <div className="text-2xl font-bold text-blue-700">
                {approvedAchievements.filter(a => a.type === 'certification').length}
              </div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
              <h4 className="font-semibold text-emerald-900 mb-2">Competitions</h4>
              <div className="text-2xl font-bold text-emerald-700">
                {approvedAchievements.filter(a => a.type === 'competition').length}
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <h4 className="font-semibold text-purple-900 mb-2">Conferences</h4>
              <div className="text-2xl font-bold text-purple-700">
                {approvedAchievements.filter(a => a.type === 'conference').length}
              </div>
            </div>
            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
              <h4 className="font-semibold text-amber-900 mb-2">Internships</h4>
              <div className="text-2xl font-bold text-amber-700">
                {approvedAchievements.filter(a => a.type === 'internship').length}
              </div>
            </div>
          </div>

          {/* Achievement List */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Verified Achievements
            </h4>
            <div className="space-y-3">
              {approvedAchievements.map((achievement) => (
                <div key={achievement.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center text-white font-semibold">
                      {achievement.type.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900">{achievement.title}</h5>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(achievement.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <Award className="w-4 h-4 mr-1" />
                          {achievement.points} points
                        </div>
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio Link */}
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Shareable Portfolio Link</h4>
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={`https://studenthub.edu/portfolio/${user.id}`}
                readOnly
                className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Copy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;