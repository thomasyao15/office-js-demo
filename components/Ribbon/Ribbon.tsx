'use client';

interface RibbonProps {
  onOpenPlugin: () => void;
  onReset: () => void;
  isTaskPaneOpen: boolean;
}

export const Ribbon: React.FC<RibbonProps> = ({ onOpenPlugin, onReset, isTaskPaneOpen }) => {
  return (
    <div className="word-ribbon bg-gradient-to-b from-blue-50 to-blue-100 border-b border-gray-300 px-4 py-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">W</span>
            </div>
            <span className="font-semibold text-gray-700">Microsoft Word</span>
          </div>
          
          <div className="flex space-x-2">
            <div className="w-16 h-8 bg-gray-200 rounded opacity-50"></div>
            <div className="w-12 h-8 bg-gray-200 rounded opacity-50"></div>
            <div className="w-20 h-8 bg-gray-200 rounded opacity-50"></div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex space-x-2">
            <div className="w-16 h-8 bg-gray-200 rounded opacity-50"></div>
            <div className="w-12 h-8 bg-gray-200 rounded opacity-50"></div>
            
            <button
              onClick={onOpenPlugin}
              disabled={isTaskPaneOpen}
              className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              Open Plugin
            </button>
          </div>

          <div className="flex space-x-2">
            <div className="w-12 h-8 bg-gray-200 rounded opacity-50"></div>
            <button
              onClick={onReset}
              className="px-3 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700 font-medium"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </div>

      <div className="mt-2 flex space-x-6 border-t border-gray-200 pt-2">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-600 border-b-2 border-blue-600 pb-1">Home</span>
          <span className="text-sm text-gray-500">Insert</span>
          <span className="text-sm text-gray-500">Design</span>
          <span className="text-sm text-gray-500">Layout</span>
          <span className="text-sm text-gray-500">References</span>
        </div>
      </div>

      <div className="mt-2 flex space-x-4 pb-2">
        <div className="flex space-x-1">
          <div className="w-8 h-8 bg-gray-200 rounded opacity-50"></div>
          <div className="w-8 h-8 bg-gray-200 rounded opacity-50"></div>
          <div className="w-8 h-8 bg-gray-200 rounded opacity-50"></div>
        </div>
        <div className="border-l border-gray-300"></div>
        <div className="flex space-x-1">
          <div className="w-12 h-8 bg-gray-200 rounded opacity-50"></div>
          <div className="w-12 h-8 bg-gray-200 rounded opacity-50"></div>
        </div>
      </div>
    </div>
  );
};