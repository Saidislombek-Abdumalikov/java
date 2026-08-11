import React from 'react';
import { 
  Terminal, 
  CheckCircle2, 
  XCircle, 
  AlertOctagon, 
  Clock, 
  ListChecks,
  AlertTriangle
} from 'lucide-react';
import { Tabs, Badge } from '@/components/ui';
import { useWorkspaceStore } from '@/stores/useWorkspaceStore';

export const OutputConsole: React.FC = () => {
  const { executionStatus, executionResult, activeBottomTab, setActiveBottomTab } = useWorkspaceStore();

  const passedTestsCount = executionResult?.testResults?.filter((t) => t.passed).length || 0;
  const totalTestsCount = executionResult?.testResults?.length || 0;

  return (
    <div className="h-full flex flex-col bg-slate-950 border-t border-slate-800 text-slate-200 overflow-hidden">
      {/* Console Tab Header */}
      <div className="px-3 pt-2 pb-1 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <Tabs
          tabs={[
            { id: 'console', label: 'Output Log', icon: <Terminal className="w-3.5 h-3.5 text-cyan-400" /> },
            { 
              id: 'tests', 
              label: 'Test Results', 
              icon: <ListChecks className="w-3.5 h-3.5 text-emerald-400" />,
              badge: totalTestsCount > 0 ? `${passedTestsCount}/${totalTestsCount}` : undefined,
            },
            { 
              id: 'errors', 
              label: 'Diagnostics', 
              icon: <AlertOctagon className="w-3.5 h-3.5 text-rose-400" />,
              badge: executionResult?.status === 'COMPILATION_ERROR' ? '1 Error' : undefined,
            },
          ]}
          activeTab={activeBottomTab}
          onChange={(id) => setActiveBottomTab(id as any)}
        />

        {/* Execution Metadata Status Badge */}
        <div className="flex items-center gap-2">
          {executionStatus === 'RUNNING' && (
            <Badge variant="cyan" size="sm">Compiling & Executing...</Badge>
          )}
          {executionStatus === 'PASSED' && (
            <Badge variant="emerald" size="sm" icon={<CheckCircle2 className="w-3 h-3 text-emerald-400" />}>
              Passed ({executionResult?.executionTimeMs}ms)
            </Badge>
          )}
          {executionStatus === 'FAILED_COMPILE' && (
            <Badge variant="rose" size="sm" icon={<XCircle className="w-3 h-3 text-rose-400" />}>
              Compilation Error
            </Badge>
          )}
          {executionStatus === 'RUNTIME_ERROR' && (
            <Badge variant="amber" size="sm" icon={<AlertTriangle className="w-3 h-3 text-amber-400" />}>
              Runtime Exception
            </Badge>
          )}
          {executionStatus === 'FAILED_TESTS' && (
            <Badge variant="amber" size="sm" icon={<XCircle className="w-3 h-3 text-amber-400" />}>
              Tests Failed
            </Badge>
          )}
          {executionStatus === 'IDLE' && (
            <span className="text-[11px] font-mono text-slate-400">Ready to run code</span>
          )}
        </div>
      </div>

      {/* Output Body */}
      <div className="flex-1 p-4 overflow-y-auto font-mono text-xs leading-relaxed selection:bg-emerald-900 selection:text-white">
        {activeBottomTab === 'console' && (
          <div className="space-y-2">
            {executionStatus === 'IDLE' && (
              <p className="text-slate-400 italic">Click "Run Code" to compile and execute your Java program.</p>
            )}

            {executionStatus === 'RUNNING' && (
              <div className="flex items-center gap-2 text-cyan-400 animate-pulse">
                <Clock className="w-4 h-4" />
                <span>Invoking javac compiler and executing Java bytecode...</span>
              </div>
            )}

            {executionResult?.stdout && (
              <div className="space-y-1">
                <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">Standard Output (STDOUT):</div>
                <pre className="p-3 bg-slate-900/80 rounded-lg border border-slate-800 text-emerald-300 font-mono whitespace-pre-wrap">
                  {executionResult.stdout}
                </pre>
              </div>
            )}

            {executionResult?.stderr && (
              <div className="space-y-1 mt-3">
                <div className="text-rose-400 text-[10px] uppercase font-bold tracking-wider mb-1">Standard Error (STDERR):</div>
                <pre className="p-3 bg-rose-950/40 rounded-lg border border-rose-900/60 text-rose-300 font-mono whitespace-pre-wrap">
                  {executionResult.stderr}
                </pre>
              </div>
            )}
          </div>
        )}

        {activeBottomTab === 'tests' && (
          <div className="space-y-3">
            {!executionResult?.testResults?.length ? (
              <p className="text-slate-400 italic">No test evaluation results available yet. Run code to evaluate.</p>
            ) : (
              <div className="space-y-2">
                {executionResult.testResults.map((test) => (
                  <div
                    key={test.id}
                    className={`p-3 rounded-lg border flex flex-col gap-1.5 transition-all ${
                      test.passed
                        ? 'bg-emerald-950/30 border-emerald-800/50 text-emerald-200'
                        : 'bg-rose-950/30 border-rose-800/50 text-rose-200'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span className="flex items-center gap-2 text-xs">
                        {test.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                        )}
                        {test.name}
                      </span>
                      <Badge variant={test.passed ? 'emerald' : 'rose'} size="sm">
                        {test.passed ? 'PASSED' : 'FAILED'}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono mt-1 pt-2 border-t border-slate-800/60">
                      <div>
                        <span className="text-slate-400 block text-[10px]">EXPECTED:</span>
                        <span className="text-slate-300">{test.expected}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">ACTUAL:</span>
                        <span className={test.passed ? 'text-emerald-300' : 'text-rose-300'}>{test.actual}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeBottomTab === 'errors' && (
          <div>
            {!executionResult?.compilationErrorDetails && !executionResult?.stderr ? (
              <div className="flex items-center gap-2 text-emerald-400 p-3 bg-emerald-950/20 rounded border border-emerald-900/40">
                <CheckCircle2 className="w-4 h-4" />
                <span>No compiler errors detected! Your syntax looks clean.</span>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-3 bg-rose-950/50 border border-rose-800/60 rounded-lg text-rose-200 space-y-2">
                  <div className="font-bold text-xs flex items-center gap-2 text-rose-300">
                    <AlertOctagon className="w-4 h-4 text-rose-400" />
                    Java Compilation Diagnostic Report
                  </div>
                  {executionResult.compilationErrorDetails && (
                    <div className="space-y-1 text-[11px]">
                      <p><span className="text-slate-400">Line {executionResult.compilationErrorDetails.line}:</span> <strong className="text-rose-300">{executionResult.compilationErrorDetails.message}</strong></p>
                      <pre className="p-2 bg-slate-950 rounded border border-rose-900/40 text-rose-300 font-mono">
                        {executionResult.compilationErrorDetails.snippet}
                      </pre>
                    </div>
                  )}
                  {executionResult.stderr && (
                    <pre className="p-2 bg-slate-950 rounded text-rose-300 font-mono text-[11px] whitespace-pre-wrap">
                      {executionResult.stderr}
                    </pre>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
