import React from 'react';
import { 
  Trophy, 
  Flame, 
  Zap, 
  Award, 
  Edit3,
  RotateCcw,
  Check,
  Lock,
  Globe
} from 'lucide-react';
import { Card, Badge, ProgressBar, Button, Modal } from '@/components/ui';
import { useUserStore } from '@/stores/useUserStore';
import { mockAchievements } from '@/services/mockData';
import { translations } from '@/services/translations';

export const ProfileView: React.FC = () => {
  const { user, language, masteryStats, updateDisplayName, resetUserProgress, setLanguage } = useUserStore();
  const t = translations[language];

  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = React.useState(false);
  const [nameInput, setNameInput] = React.useState(user.displayName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      updateDisplayName(nameInput.trim());
      setIsEditModalOpen(false);
    }
  };

  const handleConfirmReset = () => {
    resetUserProgress();
    setIsResetModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* User Header Profile Card */}
      <Card variant="default" className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 border border-slate-800">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-white flex items-center justify-center font-bold text-3xl shadow-xl shadow-emerald-950/40 border-2 border-emerald-400 shrink-0">
            {user.displayName.charAt(0)}
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-extrabold text-slate-100">{user.displayName}</h1>
              <Badge variant="emerald" size="sm">{t.level} {user.level}</Badge>
              <button
                onClick={() => {
                  setNameInput(user.displayName);
                  setIsEditModalOpen(true);
                }}
                className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium cursor-pointer p-1 rounded hover:bg-slate-800 transition-colors"
                title={t.editName}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{t.editName}</span>
              </button>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              {user.email} • {t.memberSince}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4">
              <div className="flex items-center gap-1.5 text-amber-400 font-medium text-xs font-mono">
                <Flame className="w-4 h-4 fill-amber-400/20" />
                <span>{user.streakDays} {t.streak}</span>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-400 font-medium text-xs font-mono">
                <Zap className="w-4 h-4 fill-indigo-400/20" />
                <span>{user.xp} {t.xp}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls: Language & Reset Progress */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Language Toggle */}
          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-lg border border-slate-800 w-full sm:w-auto justify-center">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs text-slate-400 font-mono">{t.language}:</span>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded text-xs font-mono cursor-pointer ${
                language === 'en' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('uz')}
              className={`px-2 py-0.5 rounded text-xs font-mono cursor-pointer ${
                language === 'uz' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              UZ
            </button>
          </div>

          <Button
            variant="danger"
            size="sm"
            onClick={() => setIsResetModalOpen(true)}
            icon={<RotateCcw className="w-3.5 h-3.5" />}
            className="w-full sm:w-auto"
          >
            {t.resetProgress}
          </Button>
        </div>
      </Card>

      {/* Grid: Mastery Stats & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Topic Mastery Radar */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" /> {t.topicMasteryAnalytics}
          </h2>

          <Card variant="bordered" className="space-y-6">
            {masteryStats.map((stat) => (
              <div key={stat.topicId} className="space-y-2 p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-200">{stat.topicTitle}</span>
                  <span className="font-mono font-bold text-emerald-400">{stat.masteryScore}% {t.mastery}</span>
                </div>
                <ProgressBar value={stat.masteryScore} color={stat.masteryScore > 60 ? 'emerald' : 'amber'} />
                
                <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800/60">
                  <div>Attempts: <strong className="text-slate-200">{stat.attemptsCount}</strong></div>
                  <div>Errors: <strong className="text-rose-400">{stat.errorCount}</strong></div>
                  <div>Hints Used: <strong className="text-amber-400">{stat.hintsRequested}</strong></div>
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Right 5 Cols: Achievements Badge Wall */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-400" /> {t.earnedAchievements}
          </h2>

          <div className="space-y-3">
            {mockAchievements.map((ach) => (
              <Card
                key={ach.id}
                variant="bordered"
                className={`flex items-center gap-3.5 p-4 ${
                  ach.isUnlocked ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-950/40 border-slate-900 opacity-60'
                }`}
              >
                <div className={`p-2.5 rounded-xl border ${
                  ach.isUnlocked 
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                    : 'bg-slate-900 border-slate-800 text-slate-600'
                }`}>
                  {ach.isUnlocked ? <Trophy className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                    {ach.title}
                    {ach.isUnlocked && <Badge variant="emerald" size="sm">{t.unlocked}</Badge>}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{ach.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Name Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={t.changeNameTitle}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setIsEditModalOpen(false)}>
              {t.cancel}
            </Button>
            <Button variant="primary" size="sm" onClick={handleSaveName} icon={<Check className="w-3.5 h-3.5" />}>
              {t.saveName}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSaveName} className="space-y-4">
          <label className="block text-xs font-medium text-slate-300">
            {t.editName}:
          </label>
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-medium"
            placeholder="Alex Rivers"
            autoFocus
          />
        </form>
      </Modal>

      {/* Confirm Progress Reset Modal */}
      <Modal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        title={t.confirmResetTitle}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setIsResetModalOpen(false)}>
              {t.cancel}
            </Button>
            <Button variant="danger" size="sm" onClick={handleConfirmReset} icon={<RotateCcw className="w-3.5 h-3.5" />}>
              {t.confirmResetBtn}
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-300 leading-relaxed">
          {t.confirmResetDesc}
        </p>
      </Modal>
    </div>
  );
};
