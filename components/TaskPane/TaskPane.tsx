'use client';

import { ChecklistItem } from './ChecklistItem';
import { REQUIREMENTS } from '@/utils/constants';
import { ChecklistStatus } from '@/hooks/useDocumentState';

interface TaskPaneProps {
  isProcessing: boolean;
  onOptimize: () => void;
  checklistStatus: Map<string, ChecklistStatus>;
}

export const TaskPane: React.FC<TaskPaneProps> = ({ 
  isProcessing, 
  onOptimize, 
  checklistStatus 
}) => {
  const hasAnyProcessing = Array.from(checklistStatus.values()).some(status => status === 'checking');
  const allCompleted = REQUIREMENTS.every(req => {
    const status = checklistStatus.get(req.id);
    return status === 'pass' || status === 'fail';
  });

  return (
    <div className="task-pane bg-white border-l border-gray-300 w-80 h-full flex flex-col shadow-lg">
      <div className="task-pane-header bg-blue-600 text-white p-4">
        <h2 className="text-lg font-semibold">Board Paper Optimizer</h2>
        <p className="text-sm text-blue-100 mt-1">Streamline your documents</p>
      </div>

      <div className="flex-1 p-4">
        <div className="mb-6">
          <button
            onClick={onOptimize}
            disabled={isProcessing || hasAnyProcessing}
            className="w-full px-4 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing || hasAnyProcessing ? 'Optimizing...' : 'Optimize Document'}
          </button>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Requirements Checklist</h3>
          <div className="space-y-1">
            {REQUIREMENTS.map((requirement) => (
              <ChecklistItem
                key={requirement.id}
                label={requirement.label}
                target={requirement.target}
                status={checklistStatus.get(requirement.id) || 'pending'}
              />
            ))}
          </div>
        </div>

        {allCompleted && (
          <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="text-sm font-medium text-blue-800">
              Document Analysis Complete
            </div>
            <div className="text-xs text-blue-600 mt-1">
              Review optimized sections and requirements status above.
            </div>
          </div>
        )}
      </div>

      <div className="task-pane-footer border-t border-gray-200 p-4">
        <div className="text-xs text-gray-500 text-center">
          Powered by AI Document Analysis
        </div>
      </div>
    </div>
  );
};