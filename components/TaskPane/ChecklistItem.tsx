'use client';

import { ChecklistStatus } from '@/hooks/useDocumentState';

interface ChecklistItemProps {
  label: string;
  target: string;
  status: ChecklistStatus;
}

export const ChecklistItem: React.FC<ChecklistItemProps> = ({ label, target, status }) => {
  const getIcon = () => {
    switch (status) {
      case 'pending':
        return <div className="w-4 h-4 border-2 border-gray-300 rounded"></div>;
      case 'checking':
        return (
          <div className="w-4 h-4 border-2 border-blue-500 rounded animate-spin">
            <div className="w-1 h-1 bg-blue-500 rounded-full ml-1 mt-1"></div>
          </div>
        );
      case 'pass':
        return (
          <div className="w-4 h-4 bg-green-500 rounded flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        );
      case 'fail':
        return (
          <div className="w-4 h-4 bg-red-500 rounded flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        );
      default:
        return <div className="w-4 h-4 border-2 border-gray-300 rounded"></div>;
    }
  };

  const getTextColor = () => {
    switch (status) {
      case 'pass':
        return 'text-green-700';
      case 'fail':
        return 'text-red-700';
      case 'checking':
        return 'text-blue-700';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <div className="flex items-start space-x-3 py-2">
      <div className="flex-shrink-0 mt-0.5">
        {getIcon()}
      </div>
      <div className="flex-1 min-w-0">
        <div className={`text-sm font-medium ${getTextColor()}`}>
          {label}
        </div>
        <div className="text-xs text-gray-500">
          {target}
        </div>
      </div>
    </div>
  );
};