'use client';

import { useState } from 'react';

export type ChecklistStatus = 'pending' | 'checking' | 'pass' | 'fail';

export interface DocumentState {
  isTaskPaneOpen: boolean;
  isProcessing: boolean;
  sectionsOptimized: Set<string>;
  checklistStatus: Map<string, ChecklistStatus>;
  currentProcessingSection: string | null;
}

export const useDocumentState = () => {
  const [state, setState] = useState<DocumentState>({
    isTaskPaneOpen: false,
    isProcessing: false,
    sectionsOptimized: new Set(),
    checklistStatus: new Map(),
    currentProcessingSection: null,
  });

  const openTaskPane = () => {
    setState(prev => ({
      ...prev,
      isTaskPaneOpen: true,
    }));
  };

  const closeTaskPane = () => {
    setState(prev => ({
      ...prev,
      isTaskPaneOpen: false,
    }));
  };

  const startProcessing = () => {
    setState(prev => ({
      ...prev,
      isProcessing: true,
    }));
  };

  const stopProcessing = () => {
    setState(prev => ({
      ...prev,
      isProcessing: false,
      currentProcessingSection: null,
    }));
  };

  const setCurrentProcessingSection = (sectionId: string | null) => {
    setState(prev => ({
      ...prev,
      currentProcessingSection: sectionId,
    }));
  };

  const addOptimizedSection = (sectionId: string) => {
    setState(prev => ({
      ...prev,
      sectionsOptimized: new Set([...prev.sectionsOptimized, sectionId]),
    }));
  };

  const updateChecklistStatus = (requirementId: string, status: ChecklistStatus) => {
    setState(prev => ({
      ...prev,
      checklistStatus: new Map([...prev.checklistStatus, [requirementId, status]]),
    }));
  };

  const reset = () => {
    setState({
      isTaskPaneOpen: false,
      isProcessing: false,
      sectionsOptimized: new Set(),
      checklistStatus: new Map(),
      currentProcessingSection: null,
    });
  };

  return {
    state,
    openTaskPane,
    closeTaskPane,
    startProcessing,
    stopProcessing,
    setCurrentProcessingSection,
    addOptimizedSection,
    updateChecklistStatus,
    reset,
  };
};