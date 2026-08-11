import React from 'react';
import { 
  Boxes, 
  Clock, 
  Play, 
  CheckCircle2
} from 'lucide-react';
import { Card, Button, Badge } from '@/components/ui';
import { mockProjects } from '@/services/mockData';
import { NavSection } from '@/components/navigation/Navbar';
import { useUserStore } from '@/stores/useUserStore';
import { useWorkspaceStore } from '@/stores/useWorkspaceStore';
import { translations } from '@/services/translations';
import { Project } from '@/types/domain';

interface ProjectsViewProps {
  onNavigate: (section: NavSection) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onNavigate }) => {
  const { language } = useUserStore();
  const { loadProject } = useWorkspaceStore();
  const t = translations[language];

  const handleStartProject = (project: Project) => {
    loadProject(project);
    onNavigate('workspace');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="indigo" size="sm" icon={<Boxes className="w-3 h-3 text-indigo-400" />}>
            {t.projects}
          </Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
          Java Project Portfolio
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl">
          Apply your Core Java knowledge by building real software projects. Projects become progressively less guided as your skills mature.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.map((project) => (
          <Card key={project.id} variant="default" hoverEffect className="flex flex-col justify-between space-y-4 border border-slate-800">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge
                  variant={
                    project.tier === 'GUIDED'
                      ? 'emerald'
                      : project.tier === 'SEMI_GUIDED'
                      ? 'amber'
                      : 'indigo'
                  }
                  size="sm"
                >
                  {project.tier.replace('_', ' ')}
                </Badge>
                <div className="flex items-center gap-1 text-xs text-slate-400 font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{project.estimatedHours}h</span>
                </div>
              </div>

              <h3 className="text-base font-bold text-slate-100">{project.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{project.description}</p>

              {/* Requirements checklist preview */}
              <div className="space-y-1.5 pt-2">
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block font-bold">
                  Core Deliverables:
                </span>
                <ul className="space-y-1">
                  {project.requirements.slice(0, 3).map((req, idx) => (
                    <li key={idx} className="flex items-center gap-1.5 text-xs text-slate-300">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span className="truncate">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Button
              variant="primary"
              size="sm"
              onClick={() => handleStartProject(project)}
              className="w-full mt-4"
              icon={<Play className="w-3.5 h-3.5 fill-current" />}
            >
              {t.startProject}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
