import React from 'react';
import { 
  Play, 
  Flame, 
  Zap, 
  CheckCircle2, 
  Map, 
  Boxes, 
  Trophy,
  BookOpen,
  HelpCircle
} from 'lucide-react';
import { Card, Button, Badge, ProgressBar, Modal } from '@/components/ui';
import { mockProjects } from '@/services/mockData';
import { NavSection } from '@/components/navigation/Navbar';
import { useUserStore } from '@/stores/useUserStore';
import { translations } from '@/services/translations';

interface DashboardViewProps {
  onNavigate: (section: NavSection) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  const { user, language, masteryStats } = useUserStore();
  const t = translations[language];
  const [showGuideModal, setShowGuideModal] = React.useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-slate-800 p-6 sm:p-8 overflow-hidden shadow-xl shadow-black/40">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant="emerald" size="sm" icon={<Zap className="w-3 h-3 text-emerald-400" />}>
              {t.level} {user.level} Developer
            </Badge>
            <span className="text-xs text-slate-400 font-mono">{t.streak}: {user.streakDays} Days 🔥</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
            {t.welcomeBack}, <span className="text-emerald-400">{user.displayName}</span>
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed">
            {t.readyToBuild} <strong className="text-slate-100">Java Fundamentals & Variables</strong>.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => onNavigate('workspace')}
              icon={<Play className="w-4 h-4 fill-current" />}
            >
              {t.resumePractice}
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => setShowGuideModal(true)}
              icon={<HelpCircle className="w-4 h-4 text-emerald-400" />}
            >
              {language === 'uz' ? 'Qanday Foydalaniladi?' : 'How to Use This Platform'}
            </Button>
          </div>
        </div>

        {/* Decorative Grid Lines */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
      </div>

      {/* 4-Step Simplified Workflow Roadmap */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-100 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Map className="w-5 h-5 text-emerald-400" />
            {language === 'uz' ? '4 Bosqichli O\'rganish Qoidasi' : 'Simple 4-Step Learning Workflow'}
          </span>
          <span className="text-xs text-slate-400 font-mono">Learn → Practice → Code → Master</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card variant="bordered" className="space-y-2 border-emerald-500/30 bg-emerald-950/10">
            <div className="w-8 h-8 rounded-lg bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold font-mono text-sm border border-emerald-500/40">
              1
            </div>
            <h3 className="text-sm font-bold text-slate-100">
              {language === 'uz' ? 'Darsni Tanlang' : 'Pick a Lesson'}
            </h3>
            <p className="text-xs text-slate-400">
              {language === 'uz' ? 'O\'quv Rejasidan dars yoki topshiriqni tanlang.' : 'Select a lesson from Roadmap or Dashboard.'}
            </p>
          </Card>

          <Card variant="bordered" className="space-y-2 border-cyan-500/30 bg-cyan-950/10">
            <div className="w-8 h-8 rounded-lg bg-cyan-600/20 text-cyan-400 flex items-center justify-center font-bold font-mono text-sm border border-cyan-500/40">
              2
            </div>
            <h3 className="text-sm font-bold text-slate-100">
              {language === 'uz' ? 'Qoidani O\'qing' : 'Read the Guide'}
            </h3>
            <p className="text-xs text-slate-400">
              {language === 'uz' ? 'Chap tomondagi nazariy tushuncha va topshiriqni o\'qing.' : 'Read instructions & checklist in the left panel.'}
            </p>
          </Card>

          <Card variant="bordered" className="space-y-2 border-indigo-500/30 bg-indigo-950/10">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold font-mono text-sm border border-indigo-500/40">
              3
            </div>
            <h3 className="text-sm font-bold text-slate-100">
              {language === 'uz' ? 'Java Kodini Yozing' : 'Write Java Code'}
            </h3>
            <p className="text-xs text-slate-400">
              {language === 'uz' ? 'Monaco muhitida `Main.java` faylida kod yozing.' : 'Type your Java code in the Monaco Editor.'}
            </p>
          </Card>

          <Card variant="bordered" className="space-y-2 border-amber-500/30 bg-amber-950/10">
            <div className="w-8 h-8 rounded-lg bg-amber-600/20 text-amber-400 flex items-center justify-center font-bold font-mono text-sm border border-amber-500/40">
              4
            </div>
            <h3 className="text-sm font-bold text-slate-100">
              {language === 'uz' ? 'Tekshiring va O\'rganing' : 'Run & Get AI Help'}
            </h3>
            <p className="text-xs text-slate-400">
              {language === 'uz' ? '`Kodni Ishga Tushirish`ni bosing, qiyinchilik bo\'lsa AI dan so\'rang.' : 'Click Run Code. Use Hint or Ask AI if stuck.'}
            </p>
          </Card>
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="bordered" className="flex items-center gap-4 p-4">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Flame className="w-6 h-6 fill-amber-400/20" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">{t.currentStreak}</span>
            <span className="text-xl font-bold text-slate-100 font-mono">{user.streakDays} Days</span>
          </div>
        </Card>

        <Card variant="bordered" className="flex items-center gap-4 p-4">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Zap className="w-6 h-6 fill-indigo-400/20" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">{t.totalXP}</span>
            <span className="text-xl font-bold text-slate-100 font-mono">{user.xp} XP</span>
          </div>
        </Card>

        <Card variant="bordered" className="flex items-center gap-4 p-4">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">{t.completedLessons}</span>
            <span className="text-xl font-bold text-slate-100 font-mono">1 / 12</span>
          </div>
        </Card>

        <Card variant="bordered" className="flex items-center gap-4 p-4">
          <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Boxes className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">{t.projectsStarted}</span>
            <span className="text-xl font-bold text-slate-100 font-mono">1 Active</span>
          </div>
        </Card>
      </div>

      {/* Main Dashboard Layout Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Next Lesson & Active Projects */}
        <div className="lg:col-span-8 space-y-6">
          {/* Active Lesson Card */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-100 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" /> {t.continuePath}
              </span>
              <button 
                onClick={() => onNavigate('roadmap')}
                className="text-xs text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                {t.viewAllTopics} &rarr;
              </button>
            </h3>

            <Card variant="default" className="border-l-4 border-l-emerald-500 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <Badge variant="emerald" size="sm" className="mb-2">Phase 1: Fundamentals</Badge>
                  <h4 className="text-lg font-bold text-slate-100">
                    {language === 'uz' ? 'Java o\'zgaruvchilarini e\'lon qilish (`declare`)' : 'Declaring Variables in Java'}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    {language === 'uz' ? 'Java-da primitive turlari, String va xotira ajratish sintaksisini o\'rganing.' : 'Master primitives, Strings, and memory allocation syntax in Java.'}
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onNavigate('workspace')}
                  icon={<Play className="w-3.5 h-3.5 fill-current" />}
                >
                  {t.resumePractice}
                </Button>
              </div>

              <ProgressBar value={40} showPercent label="Module 1 Progress" color="emerald" />
            </Card>
          </div>
        </div>

        {/* Right 4 Cols: Topic Mastery Radar */}
        <div className="lg:col-span-4 space-y-6">
          <Card variant="bordered" className="space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
              <Trophy className="w-4 h-4 text-amber-400" /> {t.topicMasteryIndex}
            </h3>

            <div className="space-y-4">
              {masteryStats.map((stat) => (
                <div key={stat.topicId} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-300">{stat.topicTitle}</span>
                    <span className="text-emerald-400 font-mono font-bold">{stat.masteryScore}%</span>
                  </div>
                  <ProgressBar value={stat.masteryScore} color={stat.masteryScore > 60 ? 'emerald' : 'amber'} height="sm" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Guided Tour Modal */}
      <Modal
        isOpen={showGuideModal}
        onClose={() => setShowGuideModal(false)}
        title={language === 'uz' ? 'JavaPulse Platfomasidan Foydalanish Qo\'llanmasi' : 'How to Use JavaPulse Learning Platform'}
        footer={
          <Button variant="primary" size="sm" onClick={() => setShowGuideModal(false)}>
            {language === 'uz' ? 'Tushunarli, Boshladik!' : 'Got it, Let\'s Code!'}
          </Button>
        }
      >
        <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
          <div className="p-3 bg-emerald-950/40 border border-emerald-800/60 rounded-lg text-emerald-200">
            <strong className="text-emerald-100 block mb-1 font-semibold">
              {language === 'uz' ? 'Pedagogik O\'quv Prinsipi:' : 'Pedagogical Learning Principle:'}
            </strong>
            Learn → Practice → Code → Build → Debug → Improve → Master
          </div>

          <div className="space-y-3 font-sans">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">1</div>
              <div>
                <strong className="text-slate-100 block">Dashboard & Roadmap:</strong>
                {language === 'uz' ? 'O\'quv yo\'lidan navbatdagi Java darsini tanlang.' : 'Pick your target lesson or exercise.'}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-cyan-600/20 text-cyan-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">2</div>
              <div>
                <strong className="text-slate-100 block">Workspace (Amaliyot Xonasi):</strong>
                {language === 'uz' ? 'Chap tomonda topshiriq va tushunchalar joylashgan. O\'rtada Monaco muhitida Java kodini yozasiz.' : 'Left side displays instructions & checklist. Center editor is where you type Java code.'}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">3</div>
              <div>
                <strong className="text-slate-100 block">Run & Diagnostics:</strong>
                {language === 'uz' ? 'Kodni Ishga Tushirish (Run Code) tugmasini bosing. Natija va xatolar pastki konsolda ko\'rinadi.' : 'Click `Run Code`. Output log, compiler errors, or test passes render in the bottom terminal.'}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-amber-600/20 text-amber-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">4</div>
              <div>
                <strong className="text-slate-100 block">Hint & Ask AI:</strong>
                {language === 'uz' ? 'Agar qiynalsangiz, G\'oya (Hint) tugmasini bosing yoki AI Savol orqali Sokratik AI ustozdan yo\'naltiruvchi savol so\'rang.' : 'Stuck? Click `Hint` for progressive clues or `Ask AI` for Socratic guidance.'}
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
