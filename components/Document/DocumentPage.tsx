'use client';

import { DocumentSection } from './DocumentSection';
import { documentSections } from '@/utils/documentContent';

interface DocumentPageProps {
  sectionsOptimized: Set<string>;
  currentProcessingSection: string | null;
  onSectionOptimizationComplete: (sectionId: string) => void;
}

export const DocumentPage: React.FC<DocumentPageProps> = ({
  sectionsOptimized,
  currentProcessingSection,
  onSectionOptimizationComplete,
}) => {
  return (
    <div className="word-document-page bg-white shadow-lg mx-auto max-w-4xl min-h-[11in] p-16 relative">
      <div className="document-header mb-12">
        <h1 className="text-2xl font-bold text-center text-blue-900 mb-2">
          BOARD PAPER
        </h1>
        <h2 className="text-xl font-semibold text-center text-gray-700 mb-8">
          Digital Transformation Initiative Proposal
        </h2>
        <div className="border-b-2 border-blue-900 mb-8"></div>
      </div>

      <div className="document-content">
        {documentSections.map((section) => (
          <DocumentSection
            key={section.id}
            section={section}
            isOptimized={sectionsOptimized.has(section.id)}
            isProcessing={currentProcessingSection === section.id}
            onOptimizationComplete={() => onSectionOptimizationComplete(section.id)}
          />
        ))}
      </div>

      <div className="document-footer mt-12 text-center text-sm text-gray-500">
        <div className="border-t border-gray-300 pt-4">
          Page 1 of 1 | Confidential Board Document
        </div>
      </div>
    </div>
  );
};