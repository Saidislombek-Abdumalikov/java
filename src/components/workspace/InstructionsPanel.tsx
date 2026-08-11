import React from 'react';
import { 
  BookOpen, 
  CheckSquare, 
  Lightbulb, 
  Info,
  Sparkles,
  Boxes,
  CheckCircle2,
  HelpCircle,
  AlertTriangle,
  Code2,
  Terminal,
  ChevronDown,
  ChevronUp,
  Cpu
} from 'lucide-react';
import { Badge, Button, Tabs, Card } from '@/components/ui';
import { useWorkspaceStore } from '@/stores/useWorkspaceStore';
import { useUserStore } from '@/stores/useUserStore';
import { translations } from '@/services/translations';

export const InstructionsPanel: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<'instructions' | 'why' | 'examples' | 'debug'>('instructions');
  const [showInterviewAnswer, setShowInterviewAnswer] = React.useState(false);

  const { 
    isHintsOpen, 
    activeHintIndex, 
    nextHint, 
    activeItemType, 
    currentExercise, 
    currentProject,
    setFileCode
  } = useWorkspaceStore();

  const { language } = useUserStore();
  const t = translations[language];

  if (activeItemType === 'PROJECT' && currentProject) {
    return (
      <div className="h-full flex flex-col bg-slate-900/90 border-r border-slate-800 text-slate-200 overflow-hidden p-5 space-y-6">
        <div className="space-y-2">
          <Badge variant="indigo" size="sm" icon={<Boxes className="w-3.5 h-3.5" />}>
            {currentProject.tier.replace('_', ' ')} Project
          </Badge>
          <h3 className="text-lg font-bold text-slate-100">{currentProject.title}</h3>
          <p className="text-xs text-slate-400 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800">
            {currentProject.description}
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <CheckSquare className="w-3.5 h-3.5 text-emerald-400" /> Project Deliverables
          </h4>
          <ul className="space-y-2">
            {currentProject.requirements.map((req, idx) => (
              <li 
                key={idx}
                className="flex items-start gap-2 text-xs bg-slate-950/40 p-2.5 rounded-md border border-slate-800/60 text-slate-300"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  const title = currentExercise.title[language] || currentExercise.title.en;
  const instructions = currentExercise.instructions[language] || currentExercise.instructions.en;
  const explanation = currentExercise.explanation[language] || currentExercise.explanation.en;
  const tasks = currentExercise.tasks[language] || currentExercise.tasks.en;
  const hints = currentExercise.hints[language] || currentExercise.hints.en;

  const whyNeeded = currentExercise.whyNeeded?.[language] || currentExercise.whyNeeded?.en;
  const javaPulseConnection = currentExercise.javaPulseConnection?.[language] || currentExercise.javaPulseConnection?.en;
  const withoutIt = currentExercise.withoutIt;
  const codeExamples = currentExercise.codeExamples;
  const debugChallenge = currentExercise.debugChallenge;
  const interviewQuestion = currentExercise.interviewQuestion;
  const engineeringConnection = currentExercise.engineeringConnection?.[language] || currentExercise.engineeringConnection?.en;

  const handleLoadDebugCode = () => {
    if (debugChallenge?.buggyCode) {
      Object.entries(debugChallenge.buggyCode).forEach(([filename, code]) => {
        setFileCode(filename, code);
      });
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-900/90 border-r border-slate-800 text-slate-200 overflow-hidden">
      {/* 11-Step Pedagogical Tab Header */}
      <div className="px-3 pt-2.5 pb-2 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between overflow-x-auto">
        <Tabs
          tabs={[
            { id: 'instructions', label: t.taskAndGuide, icon: <CheckSquare className="w-3.5 h-3.5" /> },
            { id: 'why', label: t.whyAndConnection, icon: <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> },
            { id: 'examples', label: t.codeExamples, icon: <Code2 className="w-3.5 h-3.5 text-cyan-400" /> },
            { id: 'debug', label: t.debugAndInterview, icon: <HelpCircle className="w-3.5 h-3.5 text-rose-400" /> },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id as any)}
        />
      </div>

      {/* Panel Body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 text-sm leading-relaxed">
        {/* Tab 1: Task & Guide */}
        {activeTab === 'instructions' && (
          <>
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                {title}
              </h3>
              <p className="text-slate-300 text-xs bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 leading-relaxed font-sans">
                {instructions}
              </p>
            </div>

            {/* Checklist */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <CheckSquare className="w-3.5 h-3.5 text-emerald-400" /> {t.checklistRequirements}
              </h4>
              <ul className="space-y-2">
                {tasks.map((task, idx) => (
                  <li 
                    key={idx}
                    className="flex items-start gap-2 text-xs bg-slate-950/40 p-2.5 rounded-md border border-slate-800/60 text-slate-300"
                  >
                    <span className="w-4 h-4 rounded bg-emerald-950 border border-emerald-700/60 text-emerald-400 flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Concept Note Card */}
            <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 flex items-start gap-2 text-slate-300 text-xs">
              <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-100 font-semibold block mb-1">{t.conceptNote}</strong>
                {explanation}
              </div>
            </div>

            {/* Socratic Tip */}
            <div className="p-3 rounded-lg bg-indigo-950/30 border border-indigo-800/40 text-xs text-indigo-200 space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-indigo-300">
                <Sparkles className="w-3.5 h-3.5" /> {t.socraticTipTitle}
              </div>
              <p className="text-indigo-200/90 text-[12px]">
                {t.socraticTipDesc}
              </p>
            </div>

            {/* Hints Drawer */}
            {isHintsOpen && (
              <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/50 space-y-3 animate-fade-in">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                    {t.hint} (Level {activeHintIndex + 1} / {hints.length})
                  </span>
                  {activeHintIndex < hints.length - 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => nextHint(hints.length)}
                      className="text-amber-400 hover:text-amber-300 text-xs p-1"
                    >
                      {t.nextHint} &rarr;
                    </Button>
                  )}
                </div>
                <p className="text-xs text-amber-100 font-mono bg-slate-950/80 p-3 rounded-lg border border-amber-900/60">
                  {hints[activeHintIndex]}
                </p>
              </div>
            )}
          </>
        )}

        {/* Tab 2: Why & Real Connection */}
        {activeTab === 'why' && (
          <div className="space-y-5 text-xs text-slate-300">
            {/* Why Needed */}
            {whyNeeded && (
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/40 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4 fill-amber-400/20" /> {t.whyTitle}
                </div>
                <p className="text-slate-200 leading-relaxed font-sans">{whyNeeded}</p>
              </div>
            )}

            {/* JavaPulse Connection */}
            {javaPulseConnection && (
              <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-800/40 space-y-2">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
                  <Terminal className="w-4 h-4" /> {t.javaPulseConnTitle}
                </div>
                <p className="text-slate-200 leading-relaxed font-sans">{javaPulseConnection}</p>
              </div>
            )}

            {/* Without It Contrast Card */}
            {withoutIt && (
              <div className="grid grid-cols-1 gap-3">
                <div className="p-3.5 rounded-lg bg-rose-950/30 border border-rose-900/50 space-y-1.5">
                  <div className="text-rose-400 font-bold text-xs flex items-center gap-1.5">
                    ❌ {t.withoutItTitle}
                  </div>
                  <p className="text-rose-200/90 leading-relaxed font-sans">
                    {withoutIt.without[language] || withoutIt.without.en}
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-emerald-950/30 border border-emerald-900/50 space-y-1.5">
                  <div className="text-emerald-400 font-bold text-xs flex items-center gap-1.5">
                    🚀 {t.withItTitle}
                  </div>
                  <p className="text-emerald-200/90 leading-relaxed font-sans">
                    {withoutIt.with[language] || withoutIt.with.en}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Code Examples (🟢 🔵 🔴) */}
        {activeTab === 'examples' && (
          <div className="space-y-4 text-xs">
            {codeExamples?.beginner && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> {t.beginnerLevel}
                </div>
                <pre className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-emerald-300 font-mono overflow-x-auto">
                  {codeExamples.beginner}
                </pre>
              </div>
            )}

            {codeExamples?.javaPulse && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> {t.javaPulseLevel}
                </div>
                <pre className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-indigo-300 font-mono overflow-x-auto">
                  {codeExamples.javaPulse}
                </pre>
              </div>
            )}

            {codeExamples?.professional && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> {t.professionalLevel}
                </div>
                <pre className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-rose-300 font-mono overflow-x-auto">
                  {codeExamples.professional}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Debug & Interview */}
        {activeTab === 'debug' && (
          <div className="space-y-5 text-xs">
            {/* Debug Challenge Launcher */}
            {debugChallenge && (
              <Card variant="bordered" className="space-y-3 border-rose-900/40 bg-rose-950/10">
                <div className="flex items-center justify-between">
                  <div className="text-rose-400 font-bold text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> {t.debugChallengeTitle}
                  </div>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={handleLoadDebugCode}
                  >
                    {t.loadDebugCode}
                  </Button>
                </div>
                <p className="text-slate-300 font-sans leading-relaxed">
                  {debugChallenge.instructions[language] || debugChallenge.instructions.en}
                </p>
              </Card>
            )}

            {/* Interview Prep Card */}
            {interviewQuestion && (
              <Card variant="bordered" className="space-y-3 border-indigo-900/40 bg-indigo-950/10">
                <div className="text-indigo-300 font-bold text-xs flex items-center gap-2">
                  <HelpCircle className="w-4 h-4" /> {t.interviewPrepTitle}
                </div>
                <p className="text-slate-100 font-semibold font-sans leading-relaxed">
                  {interviewQuestion.question[language] || interviewQuestion.question.en}
                </p>
                <div>
                  <button
                    onClick={() => setShowInterviewAnswer(!showInterviewAnswer)}
                    className="text-xs text-indigo-400 hover:underline flex items-center gap-1 font-medium cursor-pointer"
                  >
                    {showInterviewAnswer ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" /> {t.hideAnswer}
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" /> {t.showAnswer}
                      </>
                    )}
                  </button>

                  {showInterviewAnswer && (
                    <div className="mt-2.5 p-3 rounded-lg bg-slate-950 border border-indigo-900/60 text-slate-200 font-sans leading-relaxed animate-fade-in">
                      {interviewQuestion.answer[language] || interviewQuestion.answer.en}
                    </div>
                  )}
                </div>
              </Card>
            )}

            {/* Engineering Lesson Insight */}
            {engineeringConnection && (
              <div className="p-3.5 rounded-lg bg-cyan-950/30 border border-cyan-900/50 space-y-1 text-slate-300">
                <div className="text-cyan-400 font-bold text-xs flex items-center gap-1.5">
                  <Cpu className="w-4 h-4" /> {t.engineeringLessonTitle}
                </div>
                <p className="text-slate-200 leading-relaxed font-sans">
                  {engineeringConnection}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
