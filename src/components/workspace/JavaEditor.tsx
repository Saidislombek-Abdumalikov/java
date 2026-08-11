'use client';

import React from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { FileCode, Check, Copy, Save } from 'lucide-react';
import { useWorkspaceStore } from '@/stores/useWorkspaceStore';

export const JavaEditor: React.FC = () => {
  const { files, activeFile, setFileCode, setActiveFile, saveCodeLocally, lastSavedAt } = useWorkspaceStore();
  const [copied, setCopied] = React.useState(false);
  const [savedToast, setSavedToast] = React.useState(false);

  const fileNames = Object.keys(files);
  const currentCode = files[activeFile] || '';

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      setFileCode(activeFile, value);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEditorMount: OnMount = (editor, monaco) => {
    // Register Ctrl+S / Cmd+S save command
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      saveCodeLocally();
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2000);
    });

    // Configure Java language defaults
    monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
    });
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-200 overflow-hidden">
      {/* Multi-File Tab Header */}
      <div className="bg-slate-900 border-b border-slate-800 flex items-center justify-between px-2 pt-1.5 pb-0">
        <div className="flex items-center gap-1 overflow-x-auto">
          {fileNames.map((filename) => {
            const isActive = activeFile === filename;
            return (
              <button
                key={filename}
                onClick={() => setActiveFile(filename)}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-mono rounded-t-lg transition-all cursor-pointer border-t border-x ${
                  isActive
                    ? 'bg-slate-950 text-emerald-400 border-slate-800 border-t-emerald-500 font-semibold'
                    : 'bg-slate-900/60 text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <FileCode className="w-3.5 h-3.5 text-emerald-500" />
                <span>{filename}</span>
              </button>
            );
          })}
        </div>

        {/* Copy Code & Auto-Save Indicator Action */}
        <div className="flex items-center gap-3 pb-1.5 pr-2">
          {savedToast && (
            <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/60 animate-fade-in">
              <Check className="w-3 h-3 text-emerald-400" /> Saved! (Ctrl+S)
            </span>
          )}

          <button
            onClick={handleCopyCode}
            className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 px-2 py-1 rounded bg-slate-800/60 hover:bg-slate-800 transition-colors cursor-pointer"
            title="Copy code"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span className="text-[11px] font-mono">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Monaco Code Editor Instance */}
      <div className="flex-1 w-full relative min-h-[220px]">
        <Editor
          height="100%"
          defaultLanguage="java"
          language="java"
          theme="vs-dark"
          value={currentCode}
          onChange={handleEditorChange}
          onMount={handleEditorMount}
          options={{
            fontSize: 13,
            fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Consolas, monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            insertSpaces: true,
            lineNumbers: 'on',
            renderLineHighlight: 'all',
            padding: { top: 12, bottom: 12 },
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            bracketPairColorization: { enabled: true },
          }}
          loading={
            <div className="flex items-center justify-center h-full bg-slate-950 text-slate-400 text-xs font-mono gap-2">
              <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
              <span>Loading Monaco Java Engine...</span>
            </div>
          }
        />
      </div>

      {/* Editor Status Bar */}
      <div className="bg-slate-900/90 border-t border-slate-800/80 px-3 py-1 flex items-center justify-between text-[11px] font-mono text-slate-400 select-none">
        <div className="flex items-center gap-3">
          <span className="text-emerald-400 font-semibold">Java 17 (OpenJDK)</span>
          <span>utf-8</span>
          {lastSavedAt && (
            <span className="text-slate-400 flex items-center gap-1">
              <Save className="w-3 h-3 text-emerald-400" /> Auto-saved: {lastSavedAt}
            </span>
          )}
        </div>
        <div>
          <span>Tab Size: 4 • Press Ctrl+S to save</span>
        </div>
      </div>
    </div>
  );
};
