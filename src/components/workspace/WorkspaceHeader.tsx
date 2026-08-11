import React from 'react';
import { 
  Play, 
  RotateCcw, 
  Sparkles, 
  Lightbulb, 
  Bug,
  Code,
  Save,
  Check,
  ChevronLeft,
  ChevronRight,
  Boxes
} from 'lucide-react';
import { Button, Badge } from '@/components/ui';
import { useWorkspaceStore } from '@/stores/useWorkspaceStore';
import { useUserStore } from '@/stores/useUserStore';
import { mockExecutionService } from '@/services/execution/mockExecutionService';
import { mockExercises } from '@/services/mockData';
import { translations } from '@/services/translations';

interface WorkspaceHeaderProps {
  onOpenRoadmap: () => void;
}

export const WorkspaceHeader: React.FC<WorkspaceHeaderProps> = ({ onOpenRoadmap }) => {
  const { 
    files, 
    executionStatus, 
    simulateErrorMode,
    saveCodeLocally,
    setSimulateErrorMode,
    setExecutionStatus, 
    setExecutionResult,
    resetCode,
    toggleAiSidebar,
    toggleHints,
    isHintsOpen,
    isAiSidebarOpen,
    activeItemType,
    currentExerciseIndex,
    currentExercise,
    currentProject,
    selectExerciseIndex,
    nextExercise,
    prevExercise
  } = useWorkspaceStore();

  const { language } = useUserStore();
  const t = translations[language];
  const [justSaved, setJustSaved] = React.useState(false);

  const handleRunCode = async () => {
    saveCodeLocally();
    setExecutionStatus('RUNNING');
    const result = await mockExecutionService.executeCode({
      files,
      lessonId: currentExercise?.lessonId || 'lesson_hello_java',
      exerciseId: currentExercise?.id || 'ex_vars_01',
      simulateErrorMode,
    });
    setExecutionStatus(result.status);
    setExecutionResult(result);
  };

  const handleManualSave = () => {
    saveCodeLocally();
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  const handleReset = () => {
    const starterCode = activeItemType === 'PROJECT' && currentProject
      ? currentProject.starterCode
      : currentExercise.starterCode;
    resetCode(starterCode);
  };

  return (
    <div className="bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center justify-between gap-3 h-12 shrink-0 overflow-hidden">
      {/* Lesson Selector & Breadcrumb Navigation */}
      <div className="flex items-center gap-2 shrink-0">
        <button 
          onClick={onOpenRoadmap}
          className="text-xs font-mono text-slate-400 hover:text-emerald-400 flex items-center gap-1 cursor-pointer transition-colors shrink-0"
          title="Return to Roadmap"
        >
          <Code className="w-3.5 h-3.5 text-emerald-400" />
          <span>Roadmap</span>
        </button>

        <div className="h-4 w-px bg-slate-800 shrink-0" />

        {/* Previous / Next Lesson Quick Switcher */}
        {activeItemType === 'LESSON' && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={prevExercise}
              disabled={currentExerciseIndex === 0}
              className="p-1 rounded bg-slate-950 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-800 text-slate-300 cursor-pointer shrink-0"
              title="Previous Lesson"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            {/* Lesson Dropdown Selector */}
            <select
              value={currentExerciseIndex}
              onChange={(e) => selectExerciseIndex(Number(e.target.value))}
              className="bg-slate-950 text-xs font-semibold text-slate-100 border border-slate-800 rounded px-2 py-0.5 focus:outline-none focus:border-emerald-500 cursor-pointer max-w-[200px] truncate"
            >
              {mockExercises.map((ex, idx) => (
                <option key={ex.id} value={idx}>
                  {ex.title[language] || ex.title.en}
                </option>
              ))}
            </select>

            <button
              onClick={nextExercise}
              disabled={currentExerciseIndex === mockExercises.length - 1}
              className="p-1 rounded bg-slate-950 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-800 text-slate-300 cursor-pointer shrink-0"
              title="Next Lesson"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {activeItemType === 'PROJECT' && currentProject && (
          <div className="flex items-center gap-2 shrink-0">
            <Badge variant="indigo" size="sm" icon={<Boxes className="w-3 h-3 text-indigo-400" />}>
              Project: {currentProject.title}
            </Badge>
          </div>
        )}
      </div>

      {/* Simulator Error Mode Toggle */}
      <div className="hidden xl:flex items-center gap-2 bg-slate-950 px-2 py-0.5 rounded-lg border border-slate-800 shrink-0">
        <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1 shrink-0">
          <Bug className="w-3 h-3 text-amber-400" /> {t.mockMode}:
        </span>
        <select
          value={simulateErrorMode}
          onChange={(e) => setSimulateErrorMode(e.target.value as any)}
          className="bg-slate-900 text-xs font-mono text-slate-200 border border-slate-700/80 rounded px-1.5 py-0.5 focus:outline-none focus:border-emerald-500 cursor-pointer"
        >
          <option value="NONE">{t.successExecution}</option>
          <option value="COMPILATION_ERROR">{t.simulateCompileError}</option>
          <option value="RUNTIME_ERROR">{t.simulateRuntimeError}</option>
        </select>
      </div>

      {/* Fixed Dimension Action Controls */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* Save Button */}
        <Button
          variant={justSaved ? 'primary' : 'outline'}
          size="sm"
          onClick={handleManualSave}
          className="min-w-[75px] justify-center text-xs whitespace-nowrap"
          icon={justSaved ? <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" /> : <Save className="w-3.5 h-3.5 shrink-0" />}
        >
          {justSaved ? (language === 'uz' ? 'Saqlandi' : 'Saved') : (language === 'uz' ? 'Saqlash' : 'Save')}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => toggleHints()}
          className="min-w-[70px] justify-center text-xs whitespace-nowrap"
          icon={<Lightbulb className={`w-3.5 h-3.5 shrink-0 ${isHintsOpen ? 'text-amber-400 fill-amber-400/20' : ''}`} />}
        >
          {t.hint}
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => toggleAiSidebar()}
          className="min-w-[85px] justify-center text-xs whitespace-nowrap"
          icon={<Sparkles className={`w-3.5 h-3.5 shrink-0 ${isAiSidebarOpen ? 'text-indigo-400' : ''}`} />}
        >
          {t.askAi}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="px-2"
          icon={<RotateCcw className="w-3.5 h-3.5 shrink-0" />}
          title="Reset starter code"
        >
          {t.resetCode}
        </Button>

        <div className="h-4 w-px bg-slate-800 shrink-0" />

        <Button
          variant="primary"
          size="sm"
          onClick={handleRunCode}
          disabled={executionStatus === 'RUNNING'}
          className="min-w-[100px] justify-center text-xs whitespace-nowrap font-semibold"
          icon={executionStatus === 'RUNNING' ? (
            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current shrink-0" />
          )}
        >
          {executionStatus === 'RUNNING' ? t.compiling : t.runCode}
        </Button>
      </div>
    </div>
  );
};
