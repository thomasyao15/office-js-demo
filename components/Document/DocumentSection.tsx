'use client';

import { StreamingText } from '@/components/StreamingText/StreamingText';
import { DocumentSection as DocumentSectionType } from '@/utils/documentContent';

interface DocumentSectionProps {
  section: DocumentSectionType;
  isOptimized: boolean;
  isProcessing: boolean;
  onOptimizationComplete: () => void;
}

export const DocumentSection: React.FC<DocumentSectionProps> = ({
  section,
  isOptimized,
  isProcessing,
  onOptimizationComplete,
}) => {
  const renderContent = (content: string[], isOptimized: boolean) => {
    return content.map((item, index) => (
      <div key={index} className="mb-3">
        {section.type === 'numbered' && (
          <div className="font-normal text-gray-800">
            {isOptimized ? (
              <StreamingText text={item} onComplete={index === content.length - 1 ? onOptimizationComplete : undefined} />
            ) : (
              item
            )}
          </div>
        )}
        {section.type === 'bulleted' && (
          <div className="font-normal text-gray-800">
            {isOptimized ? (
              <StreamingText text={item} onComplete={index === content.length - 1 ? onOptimizationComplete : undefined} />
            ) : (
              item
            )}
          </div>
        )}
        {section.type === 'paragraph' && (
          <p className="text-justify leading-relaxed text-gray-800">
            {isOptimized ? (
              <StreamingText text={item} onComplete={index === content.length - 1 ? onOptimizationComplete : undefined} />
            ) : (
              item
            )}
          </p>
        )}
      </div>
    ));
  };

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-4 text-blue-900">
        {section.number} {section.title}
      </h2>
      
      <div className="mb-4">
        {renderContent(section.content, false)}
      </div>

      {isProcessing && (
        <div className="border-l-4 border-green-500 pl-4 bg-green-50 py-2 mb-4">
          <div className="text-sm text-green-700 font-medium mb-2">Optimized version:</div>
          {renderContent(section.optimizedContent, true)}
        </div>
      )}
      
      {isOptimized && !isProcessing && (
        <div className="border-l-4 border-green-500 pl-4 bg-green-50 py-2">
          <div className="text-sm text-green-700 font-medium mb-2">Optimized version:</div>
          <div className="text-green-600">
            {renderContent(section.optimizedContent, false)}
          </div>
        </div>
      )}
    </div>
  );
};