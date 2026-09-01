'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import ProjectCard from '@/components/ProjectCard';
import ProjectDetailView from '@/components/ProjectDetailView';
import RetroWindow from '@/components/RetroWindow';
import FolderIcon from '@/components/FolderIcon';
import { projects, Project } from '@/data/projects';

const clientSites = projects.filter((p) => p.demo);

type ViewMode = 'all-projects' | 'client-sites' | 'project-detail';
type CollectionViewKey = Exclude<ViewMode, 'project-detail'>;

interface CollectionView {
  id: CollectionViewKey;
  folderLabel: string;
  windowTitle: string;
  prompt: string;
  command: string;
  items: Project[];
}

const collectionViews: Record<CollectionViewKey, CollectionView> = {
  'all-projects': {
    id: 'all-projects',
    folderLabel: 'ALL_PROJECTS',
    windowTitle: 'ALL_PROJECTS.DIR',
    prompt: 'C:\\PROJECTS>',
    command: 'dir /v /sort:date',
    items: projects,
  },
  'client-sites': {
    id: 'client-sites',
    folderLabel: 'CLIENT_SITES',
    windowTitle: 'CLIENT_SITES.DIR',
    prompt: 'C:\\PROJECTS\\CLIENT_SITES>',
    command: 'dir /v /filter:live',
    items: clientSites,
  },
};

export default function ProjectsPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('all-projects');
  const [previousViewMode, setPreviousViewMode] = useState<ViewMode>('all-projects');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const activeCollectionKey = (viewMode === 'project-detail' ? previousViewMode : viewMode) as CollectionViewKey;
  const activeCollection = collectionViews[activeCollectionKey];

  useEffect(() => {
    if (viewMode !== 'project-detail' && gridRef.current) {
      const items = gridRef.current.children;
      anime({
        targets: items,
        opacity: [0, 1],
        scale: [0.95, 1],
        delay: anime.stagger(50),
        duration: 400,
        easing: 'easeOutQuad',
      });
    }
  }, [viewMode, activeCollectionKey]);

  const handleProjectClick = (project: Project, fromView: ViewMode) => {
    setSelectedProject(project);
    setPreviousViewMode(fromView);
    setViewMode('project-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="archive-page">
      {viewMode !== 'project-detail' ? (
        <div className="animate-fade-in">
          <div className="archive-topbar">
            <div>
              <h1 className="archive-topbar-title">&gt; PROJECT_ARCHIVE</h1>
              <p className="archive-topbar-sub">Shipped builds, client launches, and systems work</p>
            </div>
            <div className="archive-status">
              <span className="archive-status-dot" />
              <span className="text-green">{projects.length} BUILDS INDEXED</span>
            </div>
          </div>

          <div className="archive-folder-row">
            {Object.values(collectionViews).map((collection) => (
              <FolderIcon
                key={collection.id}
                label={`${collection.folderLabel} (${collection.items.length})`}
                onClick={() => setViewMode(collection.id)}
                className={activeCollectionKey === collection.id ? 'folder-icon--active' : ''}
              />
            ))}
          </div>

          <div className="archive-main">
            <div className="terminal-container stagger-enter" style={{ opacity: 0, animationDelay: '100ms' }}>
              <div className="terminal-header">
                <span className="terminal-prompt">{activeCollection.prompt}</span>
                <span className="text-muted">{activeCollection.command}</span>
              </div>
              <p className="catalog-terminal-text">
                {activeCollection.items.length} item(s) found. Select any card to inspect the full build story.
              </p>
            </div>

            <RetroWindow
              title={activeCollection.windowTitle}
              shouldAnimate={false}
              className="stagger-enter"
              style={{ opacity: 0, animationDelay: '200ms' }}
            >
              <div ref={gridRef} className="catalog-card-grid" style={{ marginBottom: 0 }}>
                {activeCollection.items.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onClick={() => handleProjectClick(project, activeCollection.id)}
                  />
                ))}
              </div>
            </RetroWindow>
          </div>
        </div>
      ) : selectedProject ? (
        <ProjectDetailView
          project={selectedProject}
          onBack={() => {
            setViewMode(previousViewMode);
            setSelectedProject(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : null}
    </div>
  );
}
