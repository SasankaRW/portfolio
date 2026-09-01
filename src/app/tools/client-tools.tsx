'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import RetroWindow from '@/components/RetroWindow';
import { tools } from '@/data/projects';

export default function ToolsPage() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gridRef.current) {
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
  }, []);

  return (
    <div className="archive-page">
      <div className="animate-fade-in">
        <Link href="/projects" className="project-back-btn project-back-btn--visible archive-back-link">
          ← Back to Projects
        </Link>

        <div className="archive-topbar">
          <div>
            <h1 className="archive-topbar-title">&gt; TOOL_ARCHIVE</h1>
            <p className="archive-topbar-sub">Utilities and automation helpers, browser-first and downloadable</p>
          </div>
          <div className="archive-status">
            <span className="archive-status-dot" />
            <span className="text-green">{tools.length} TOOLS INDEXED</span>
          </div>
        </div>

        <div className="archive-main">
          <div className="terminal-container stagger-enter" style={{ opacity: 0, animationDelay: '100ms' }}>
            <div className="terminal-header">
              <span className="terminal-prompt">C:\TOOLS&gt;</span>
              <span className="text-muted">list --all --detailed</span>
            </div>
            <p className="catalog-terminal-text">
              {tools.length} tool(s) ready to explore. Open a card for the full feature set, stack, and release links.
            </p>
          </div>

          <RetroWindow
            title="TOOLS.DIR"
            shouldAnimate={false}
            className="stagger-enter"
            style={{ opacity: 0, animationDelay: '200ms' }}
          >
            <div ref={gridRef} className="catalog-card-grid" style={{ marginBottom: 0 }}>
              {tools.map((tool) => (
                <ProjectCard key={tool.id} project={tool} href={`/tools/${tool.slug}`} />
              ))}
            </div>
          </RetroWindow>
        </div>
      </div>
    </div>
  );
}
