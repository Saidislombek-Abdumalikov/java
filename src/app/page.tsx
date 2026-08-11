'use client';

import React from 'react';
import { Navbar, NavSection } from '@/components/navigation/Navbar';
import { DashboardView } from '@/components/dashboard/DashboardView';
import { RoadmapView } from '@/components/roadmap/RoadmapView';
import { WorkspaceContainer } from '@/components/workspace/WorkspaceContainer';
import { ProjectsView } from '@/components/projects/ProjectsView';
import { ProfileView } from '@/components/profile/ProfileView';

export default function Home() {
  const [activeSection, setActiveSection] = React.useState<NavSection>('dashboard');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-900 selection:text-white">
      {/* Top Application Navbar */}
      <Navbar
        activeSection={activeSection}
        onSelectSection={(section) => setActiveSection(section)}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeSection === 'dashboard' && (
          <DashboardView onNavigate={(sec) => setActiveSection(sec)} />
        )}

        {activeSection === 'roadmap' && (
          <RoadmapView onNavigate={(sec) => setActiveSection(sec)} />
        )}

        {activeSection === 'workspace' && (
          <WorkspaceContainer onOpenRoadmap={() => setActiveSection('roadmap')} />
        )}

        {activeSection === 'projects' && (
          <ProjectsView onNavigate={(sec) => setActiveSection(sec)} />
        )}

        {activeSection === 'profile' && <ProfileView />}
      </main>
    </div>
  );
}
