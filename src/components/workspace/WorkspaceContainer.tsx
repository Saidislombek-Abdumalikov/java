import React from 'react';
import { WorkspaceHeader } from './WorkspaceHeader';
import { InstructionsPanel } from './InstructionsPanel';
import { JavaEditor } from './JavaEditor';
import { OutputConsole } from './OutputConsole';
import { MockAISidebar } from './MockAISidebar';

interface WorkspaceContainerProps {
  onOpenRoadmap: () => void;
}

export const WorkspaceContainer: React.FC<WorkspaceContainerProps> = ({ onOpenRoadmap }) => {
  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col bg-slate-950 overflow-hidden select-none">
      {/* Top Workspace Bar */}
      <WorkspaceHeader onOpenRoadmap={onOpenRoadmap} />

      {/* Main Resizable / Split Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Column: Instructions & Tasks (4 Cols on Desktop) */}
        <div className="lg:col-span-4 h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-800">
          <InstructionsPanel />
        </div>

        {/* Right Column: Code Editor + Terminal Console (8 Cols on Desktop) */}
        <div className="lg:col-span-8 h-full flex flex-col overflow-hidden">
          {/* Top Half: Monaco Java Editor */}
          <div className="flex-1 min-h-[55%] overflow-hidden">
            <JavaEditor />
          </div>

          {/* Bottom Half: Output Console & Test Results */}
          <div className="h-[42%] min-h-[160px] overflow-hidden">
            <OutputConsole />
          </div>
        </div>
      </div>

      {/* Socratic AI Tutor Side Drawer Modal */}
      <MockAISidebar />
    </div>
  );
};
