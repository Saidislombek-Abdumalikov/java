import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ExecutionResponse } from '@/services/execution/types';
import { SubmissionStatus, Project } from '@/types/domain';
import { mockExercises, mockProjects, LocalizedExercise } from '@/services/mockData';

interface WorkspaceState {
  files: Record<string, string>;
  activeFile: string;
  executionStatus: SubmissionStatus;
  executionResult: ExecutionResponse | null;
  activeBottomTab: 'console' | 'tests' | 'errors';
  isAiSidebarOpen: boolean;
  isHintsOpen: boolean;
  activeHintIndex: number;
  simulateErrorMode: 'NONE' | 'COMPILATION_ERROR' | 'RUNTIME_ERROR';
  lastSavedAt: string | null;

  // Active Lesson / Project Tracking
  activeItemType: 'LESSON' | 'PROJECT';
  currentExerciseIndex: number;
  currentExercise: LocalizedExercise;
  currentProject: Project | null;

  // Actions
  setFileCode: (filename: string, code: string) => void;
  setActiveFile: (filename: string) => void;
  saveCodeLocally: () => void;
  resetCode: (starterCode: Record<string, string>) => void;
  setExecutionStatus: (status: SubmissionStatus) => void;
  setExecutionResult: (result: ExecutionResponse | null) => void;
  setActiveBottomTab: (tab: 'console' | 'tests' | 'errors') => void;
  toggleAiSidebar: (open?: boolean) => void;
  toggleHints: (open?: boolean) => void;
  nextHint: (maxHints: number) => void;
  setSimulateErrorMode: (mode: 'NONE' | 'COMPILATION_ERROR' | 'RUNTIME_ERROR') => void;

  // Navigation Actions
  selectExerciseIndex: (index: number) => void;
  nextExercise: () => void;
  prevExercise: () => void;
  loadProject: (project: Project) => void;
}

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set, get) => ({
      files: mockExercises[0].starterCode,
      activeFile: Object.keys(mockExercises[0].starterCode)[0] || 'Main.java',
      executionStatus: 'IDLE',
      executionResult: null,
      activeBottomTab: 'console',
      isAiSidebarOpen: false,
      isHintsOpen: false,
      activeHintIndex: 0,
      simulateErrorMode: 'NONE',
      lastSavedAt: null,

      activeItemType: 'LESSON',
      currentExerciseIndex: 0,
      currentExercise: mockExercises[0],
      currentProject: null,

      setFileCode: (filename, code) => {
        set((state) => ({
          files: { ...state.files, [filename]: code },
          lastSavedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        }));
      },

      setActiveFile: (filename) => set({ activeFile: filename }),

      saveCodeLocally: () => {
        set({
          lastSavedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        });
      },

      resetCode: (starterCode) =>
        set({
          files: { ...starterCode },
          activeFile: Object.keys(starterCode)[0] || 'Main.java',
          executionStatus: 'IDLE',
          executionResult: null,
          activeHintIndex: 0,
          lastSavedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        }),

      setExecutionStatus: (status) => set({ executionStatus: status }),

      setExecutionResult: (result) =>
        set({
          executionResult: result,
          activeBottomTab:
            result?.status === 'COMPILATION_ERROR'
              ? 'errors'
              : result?.testResults?.length
              ? 'tests'
              : 'console',
        }),

      setActiveBottomTab: (tab) => set({ activeBottomTab: tab }),

      toggleAiSidebar: (open) =>
        set((state) => ({
          isAiSidebarOpen: open !== undefined ? open : !state.isAiSidebarOpen,
        })),

      toggleHints: (open) =>
        set((state) => ({
          isHintsOpen: open !== undefined ? open : !state.isHintsOpen,
        })),

      nextHint: (maxHints) =>
        set((state) => ({
          activeHintIndex: Math.min(state.activeHintIndex + 1, maxHints - 1),
        })),

      setSimulateErrorMode: (mode) => set({ simulateErrorMode: mode }),

      selectExerciseIndex: (index) => {
        const safeIndex = Math.max(0, Math.min(index, mockExercises.length - 1));
        const ex = mockExercises[safeIndex];
        set({
          activeItemType: 'LESSON',
          currentExerciseIndex: safeIndex,
          currentExercise: ex,
          currentProject: null,
          files: { ...ex.starterCode },
          activeFile: Object.keys(ex.starterCode)[0] || 'Main.java',
          executionStatus: 'IDLE',
          executionResult: null,
          activeHintIndex: 0,
          isHintsOpen: false,
          isAiSidebarOpen: false,
        });
      },

      nextExercise: () => {
        const { currentExerciseIndex } = get();
        if (currentExerciseIndex < mockExercises.length - 1) {
          get().selectExerciseIndex(currentExerciseIndex + 1);
        }
      },

      prevExercise: () => {
        const { currentExerciseIndex } = get();
        if (currentExerciseIndex > 0) {
          get().selectExerciseIndex(currentExerciseIndex - 1);
        }
      },

      loadProject: (project) => {
        set({
          activeItemType: 'PROJECT',
          currentProject: project,
          files: { ...project.starterCode },
          activeFile: Object.keys(project.starterCode)[0] || Object.keys(project.starterCode)[0] || 'Main.java',
          executionStatus: 'IDLE',
          executionResult: null,
          activeHintIndex: 0,
          isHintsOpen: false,
          isAiSidebarOpen: false,
        });
      },
    }),
    {
      name: 'javapulse_workspace_storage_v2',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        files: state.files,
        activeFile: state.activeFile,
        currentExerciseIndex: state.currentExerciseIndex,
        activeItemType: state.activeItemType,
        lastSavedAt: state.lastSavedAt,
      }),
    }
  )
);
