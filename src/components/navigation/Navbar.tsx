import React from 'react';
import { 
  LayoutDashboard, 
  Map, 
  Code2, 
  Boxes, 
  Trophy, 
  Flame, 
  Zap,
  Terminal
} from 'lucide-react';
import { useUserStore } from '@/stores/useUserStore';
import { translations } from '@/services/translations';

export type NavSection = 'dashboard' | 'roadmap' | 'workspace' | 'projects' | 'profile';

interface NavbarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onSelectSection }) => {
  const { user, language, setLanguage } = useUserStore();
  const t = translations[language];

  const navItems: { id: NavSection; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: t.dashboard, icon: <LayoutDashboard className="w-4 h-4 shrink-0" /> },
    { id: 'roadmap', label: t.roadmap, icon: <Map className="w-4 h-4 shrink-0" /> },
    { id: 'workspace', label: t.workspace, icon: <Code2 className="w-4 h-4 shrink-0" /> },
    { id: 'projects', label: t.projects, icon: <Boxes className="w-4 h-4 shrink-0" /> },
    { id: 'profile', label: t.progress, icon: <Trophy className="w-4 h-4 shrink-0" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 h-16 shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => onSelectSection('dashboard')}
          className="flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600/30 transition-all shadow-sm shadow-emerald-950">
            <Terminal className="w-5 h-5" />
          </div>
          <div className="hidden sm:block">
            <span className="text-base font-bold text-slate-100 tracking-tight flex items-center gap-1.5 leading-none">
              Java<span className="text-emerald-400 font-mono">Pulse</span>
            </span>
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block mt-0.5">
              Core Developer IDE
            </span>
          </div>
        </div>

        {/* Fixed Width Extensible Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800/80 shrink-0">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectSection(item.id)}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer select-none whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {item.icon}
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Stats, Language Selector & Profile */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Language Toggle (EN / UZ) */}
          <div className="flex items-center bg-slate-900 border border-slate-800 p-0.5 rounded-lg text-xs shrink-0">
            <button
              onClick={() => setLanguage('en')}
              className={`w-7 py-1 text-center rounded-md font-mono text-[11px] transition-all cursor-pointer ${
                language === 'en'
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="English"
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('uz')}
              className={`w-7 py-1 text-center rounded-md font-mono text-[11px] transition-all cursor-pointer ${
                language === 'uz'
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="O'zbekcha"
            >
              UZ
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-lg text-xs shrink-0">
            <div className="flex items-center gap-1 text-amber-400 font-medium" title="Streak Days">
              <Flame className="w-3.5 h-3.5 fill-amber-400/20" />
              <span>{user.streakDays}d</span>
            </div>
            <div className="h-3 w-px bg-slate-800" />
            <div className="flex items-center gap-1 text-indigo-400 font-medium" title="Total XP">
              <Zap className="w-3.5 h-3.5 fill-indigo-400/20" />
              <span>{user.xp} XP</span>
            </div>
          </div>

          <button 
            onClick={() => onSelectSection('profile')}
            className="flex items-center gap-2 pl-2 pr-3 py-1 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 transition-all cursor-pointer shrink-0"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs border border-emerald-500/40 shrink-0">
              {user.displayName.charAt(0)}
            </div>
            <span className="text-xs font-medium text-slate-200 hidden lg:inline max-w-[120px] truncate">{user.displayName}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
