'use client';

import { Ribbon } from '@/components/Ribbon/Ribbon';
import { DocumentPage } from '@/components/Document/DocumentPage';
import { TaskPane } from '@/components/TaskPane/TaskPane';
import { BusinessRequirements } from '@/components/BusinessRequirements/BusinessRequirements';
import { useDocumentState } from '@/hooks/useDocumentState';
import { documentSections } from '@/utils/documentContent';
import { REQUIREMENTS, CHECKLIST_ANIMATION_DELAY } from '@/utils/constants';

export const WordDocument: React.FC = () => {
  const {
    state,
    openTaskPane,
    closeTaskPane,
    startProcessing,
    stopProcessing,
    setCurrentProcessingSection,
    addOptimizedSection,
    updateChecklistStatus,
    reset,
  } = useDocumentState();

  const handleOpenPlugin = () => {
    openTaskPane();
  };

  const handleReset = () => {
    reset();
    closeTaskPane();
  };

  const handleOptimize = async () => {
    startProcessing();
    
    // Start checklist validation immediately
    const checklistPromise = (async () => {
      for (let i = 0; i < REQUIREMENTS.length; i++) {
        const requirement = REQUIREMENTS[i];
        
        await new Promise(resolve => setTimeout(resolve, CHECKLIST_ANIMATION_DELAY));
        updateChecklistStatus(requirement.id, 'checking');
        
        await new Promise(resolve => setTimeout(resolve, CHECKLIST_ANIMATION_DELAY));
        updateChecklistStatus(requirement.id, requirement.shouldPass ? 'pass' : 'fail');
      }
    })();
    
    // Process each section sequentially
    for (const section of documentSections) {
      setCurrentProcessingSection(section.id);
      
      // Wait for section optimization to complete
      await new Promise<void>((resolve) => {
        const timeout = setTimeout(() => {
          addOptimizedSection(section.id);
          resolve();
        }, section.optimizedContent.join('').length * 30 + 1000); // Approximate time for streaming
        
        // Store resolve function for manual completion
        (window as any).resolveSectionOptimization = resolve;
      });
    }

    setCurrentProcessingSection(null);

    // Wait for checklist to complete
    await checklistPromise;

    stopProcessing();
  };

  const handleSectionOptimizationComplete = (sectionId: string) => {
    addOptimizedSection(sectionId);
    if ((window as any).resolveSectionOptimization) {
      (window as any).resolveSectionOptimization();
      (window as any).resolveSectionOptimization = null;
    }
  };

  return (
    <div className="word-app h-screen flex flex-col bg-gray-100">
      <Ribbon 
        onOpenPlugin={handleOpenPlugin}
        onReset={handleReset}
        isTaskPaneOpen={state.isTaskPaneOpen}
      />
      
      <div className="flex-1 flex">
        <BusinessRequirements />
        
        <div className="flex-1 overflow-auto p-8">
          <DocumentPage
            sectionsOptimized={state.sectionsOptimized}
            currentProcessingSection={state.currentProcessingSection}
            onSectionOptimizationComplete={handleSectionOptimizationComplete}
          />
        </div>

        {state.isTaskPaneOpen && (
          <TaskPane
            isProcessing={state.isProcessing}
            onOptimize={handleOptimize}
            checklistStatus={state.checklistStatus}
          />
        )}
      </div>
    </div>
  );
};