import React from 'react';
import { Calendar, Award, CheckCircle, Clock, X } from 'lucide-react';
import { Achievement } from '../../types/Achievement';

interface AchievementCardProps {
  achievement: Achievement;
  showDetails?: boolean;
}

const AchievementCard: React.FC<AchievementCardProps> = ({ achievement, showDetails = false }) => {
  const getStatusIcon = () => {
    switch (achievement.status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-amber-500" />;
      case 'rejected':
        return <X className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusColor = () => {
    switch (achievement.status) {
      case 'approved':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'pending':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
    }
  };

  const getTypeIcon = () => {
    switch (achievement.type) {
      case 'conference':
        return '📊';
      case 'certification':
        return '📜';
      case 'competition':
        return '🏆';
      case 'internship':
        return '💼';
      case 'volunteer':
        return '🤝';
      case 'workshop':
        return '🛠️';
      case 'leadership':
        return '👑';
      default:
        return '📋';
    }
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <div className="text-2xl">{getTypeIcon()}</div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
            <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
            {showDetails && (
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(achievement.date).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Award className="w-4 h-4 mr-1" />
                  {achievement.points} points
                </div>
                {achievement.approvedBy && (
                  <div>Approved by: {achievement.approvedBy}</div>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col items-end space-y-2">
          {getStatusIcon()}
          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor()}`}>
            {achievement.status}
          </span>
          <span className="text-sm font-medium text-blue-600">{achievement.points} pts</span>
        </div>
      </div>
    </div>
  );
};

export default AchievementCard;