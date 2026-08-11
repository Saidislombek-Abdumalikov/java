import React from 'react';
import { 
  Map, 
  CheckCircle2, 
  Circle, 
  Play,
  Cpu,
  Server
} from 'lucide-react';
import { Card, Button, Badge } from '@/components/ui';
import { mockCourse, mockExercises } from '@/services/mockData';
import { NavSection } from '@/components/navigation/Navbar';
import { useUserStore } from '@/stores/useUserStore';
import { useWorkspaceStore } from '@/stores/useWorkspaceStore';
import { translations } from '@/services/translations';

interface RoadmapViewProps {
  onNavigate: (section: NavSection) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({ onNavigate }) => {
  const { language } = useUserStore();
  const { selectExerciseIndex } = useWorkspaceStore();
  const t = translations[language];

  const handleStartLesson = (exerciseId: string) => {
    const idx = mockExercises.findIndex((ex) => ex.id === exerciseId);
    if (idx !== -1) {
      selectExerciseIndex(idx);
    }
    onNavigate('workspace');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 animate-fade-in">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="emerald" size="sm" icon={<Map className="w-3 h-3 text-emerald-400" />}>
            {t.curriculumTree}
          </Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
          {t.roadmapTitle}
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl">
          {t.roadmapDesc}
        </p>
      </div>

      {/* Curriculum Phases Tree */}
      <div className="space-y-8 relative before:absolute before:left-6 before:top-6 before:bottom-6 before:w-0.5 before:bg-slate-800">
        {mockCourse.phases.map((phase, pIdx) => (
          <div key={phase.id} className="relative pl-12 space-y-4">
            {/* Phase Node Icon */}
            <div className="absolute left-3.5 top-0 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-900 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 text-xs font-bold font-mono">
              {pIdx + 1}
            </div>

            {/* Phase Info Header */}
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                {phase.title}
                {pIdx === 0 && <Badge variant="emerald" size="sm">{t.activePhase}</Badge>}
              </h2>
              <p className="text-xs text-slate-400">{phase.description}</p>
            </div>

            {/* Topic Cards List */}
            <div className="space-y-4">
              {phase.topics.length === 0 ? (
                <Card variant="bordered" className="p-4 text-xs text-slate-400 italic">
                  Topics in this phase unlock as you complete previous topics.
                </Card>
              ) : (
                phase.topics.map((topic) => (
                  <Card key={topic.id} variant="default" className="space-y-4 border border-slate-800">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                          {topic.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">{topic.description}</p>
                      </div>

                      {topic.masteryScore !== undefined && (
                        <div className="text-right shrink-0">
                          <span className="text-[10px] text-slate-400 block uppercase font-mono">{t.mastery}</span>
                          <span className="text-sm font-bold font-mono text-emerald-400">{topic.masteryScore}%</span>
                        </div>
                      )}
                    </div>

                    {/* Lesson Nodes List */}
                    <div className="space-y-2 pt-2 border-t border-slate-800/80">
                      {topic.lessons.length === 0 ? (
                        <p className="text-xs text-slate-500 italic p-2">Practice challenges unlocking soon.</p>
                      ) : (
                        topic.lessons.map((lesson) => {
                          const exerciseId = lesson.exercises[0]?.id;
                          return (
                            <div
                              key={lesson.id}
                              className="flex items-center justify-between p-3 rounded-lg bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-all group"
                            >
                              <div className="flex items-center gap-3">
                                {lesson.isCompleted ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                ) : (
                                  <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                                )}
                                <div>
                                  <h4 className="text-xs font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors">
                                    {lesson.title}
                                  </h4>
                                  <p className="text-[11px] text-slate-400">{lesson.summary}</p>
                                </div>
                              </div>

                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => handleStartLesson(exerciseId)}
                                icon={<Play className="w-3 h-3 fill-current" />}
                              >
                                {t.practice}
                              </Button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Advanced Learning Roadmaps (DSA & Backend Previews) */}
      <div className="pt-8 space-y-6 border-t border-slate-800">
        <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2">
          🚀 Next Engineering Horizons
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="bordered" className="space-y-3 border-indigo-900/40 bg-indigo-950/10">
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
              <Cpu className="w-5 h-5" /> {t.dsaTrackTitle}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {t.dsaTrackDesc}
            </p>
            <Badge variant="indigo" size="sm">Unlocks After Core Java</Badge>
          </Card>

          <Card variant="bordered" className="space-y-3 border-cyan-900/40 bg-cyan-950/10">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
              <Server className="w-5 h-5" /> {t.backendTrackTitle}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {t.backendTrackDesc}
            </p>
            <Badge variant="cyan" size="sm">Enterprise Path</Badge>
          </Card>
        </div>
      </div>
    </div>
  );
};
