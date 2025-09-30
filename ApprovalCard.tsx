import React from 'react';
import { Calendar, FileText, CheckCircle, X, Eye } from 'lucide-react';

interface ApprovalCardProps {
  approval: {
    id: string;
    studentName: string;
    studentId: string;
    achievementTitle: string;
    type: string;
    submissionDate: string;
    documents: string[];
  };
  showActions?: boolean;
}

const ApprovalCard: React.FC<ApprovalCardProps> = ({ approval, showActions = false }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="font-semibold text-gray-900">{approval.achievementTitle}</h3>
            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
              {approval.type}
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Submitted by: {approval.studentName} ({approval.studentId})
          </p>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {new Date(approval.submissionDate).toLocaleDateString()}
            </div>
            <div className="flex items-center">
              <FileText className="w-4 h-4 mr-1" />
              {approval.documents.length} document(s)
            </div>
          </div>
        </div>
        {showActions && (
          <div className="flex space-x-2">
            <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              <Eye className="w-4 h-4" />
            </button>
            <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
              <CheckCircle className="w-4 h-4" />
            </button>
            <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApprovalCard;