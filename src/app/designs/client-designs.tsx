'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import RetroModal from '@/components/RetroModal';
import RetroWindow from '@/components/RetroWindow';
import FolderIcon from '@/components/FolderIcon';

import Image from 'next/image';

// Real design items from public/images
const designItems = [
  // Flyers
  { id: 1, title: 'Event Flyer (Feb)', category: 'Flyers', image: '/images/flyers/24feb6.png' },
  { id: 2, title: 'Dunky Event', category: 'Flyers', image: '/images/flyers/dunky rn.png' },
  { id: 3, title: 'Retro vs Modern', category: 'Flyers', image: '/images/flyers/old vs presnt-Recovered.png' },

  // Labels
  { id: 4, title: 'Curry Powder Label', category: 'Labels', image: '/images/labels/CURRY POWDER50g.png' },
  { id: 5, title: 'Mustard Powder Label', category: 'Labels', image: '/images/labels/MUSTARD POWDERbottle.png' },
  { id: 6, title: 'Product Catalog Page', category: 'Labels', image: '/images/labels/PAGE .2.jpeg' },
  { id: 7, title: 'Fruitopia Label', category: 'Labels', image: '/images/labels/fruitopia.jpeg' },
  { id: 8, title: 'Sauce Collection', category: 'Labels', image: '/images/labels/sauces.jpg' },

  // UI/UX
  { id: 9, title: 'Fit Fitness App', category: 'UI/UX', image: '/images/ui/fit-fitness-app.png' },
  { id: 10, title: 'Cylon Trail', category: 'UI/UX', image: '/images/ui/cylontrail.png' },
];

const categories = ['All', 'Flyers', 'Labels', 'UI/UX'];

export default function DesignsPage() {
  const [selectedDesign, setSelectedDesign] = useState<typeof designItems[0] | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const gridRef = useRef<HTMLDivElement>(null);

  const [isZoomed, setIsZoomed] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });

  const filteredItems = activeCategory === 'All'
    ? designItems
    : designItems.filter(item => item.category === activeCategory);

  useEffect(() => {
    if (gridRef.current) {
      // Reset animations when category changes
      const items = gridRef.current.querySelectorAll('.gallery-item');
      anime({
        targets: items,
        opacity: [0, 1],
        scale: [0.9, 1],
        delay: anime.stagger(80, { start: 200 }),
        duration: 500,
        easing: 'easeOutCubic',
      });
    }
  }, [activeCategory]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setCursorPos({ x, y });
  };

  const closeViewer = () => {
    setSelectedDesign(null);
    setIsZoomed(false);
  };

  return (
    <div className="archive-page">
      <div className="animate-fade-in">
        <div className="archive-topbar">
          <div>
            <h1 className="archive-topbar-title">&gt; DESIGN_ARCHIVE</h1>
            <p className="archive-topbar-sub">Flyers, product labels, and UI/UX design work</p>
          </div>
          <div className="archive-status">
            <span className="archive-status-dot" />
            <span className="text-green">{designItems.length} FILES INDEXED</span>
          </div>
        </div>

        <div className="archive-folder-row">
          {categories.map((cat) => (
            <FolderIcon
              key={cat}
              label={cat === 'All' ? `ALL (${designItems.length})` : `${cat.toUpperCase()} (${designItems.filter((i) => i.category === cat).length})`}
              onClick={() => setActiveCategory(cat)}
              className={activeCategory === cat ? 'folder-icon--active' : ''}
            />
          ))}
        </div>

        <div className="archive-main">
          <div className="terminal-container stagger-enter" style={{ opacity: 0, animationDelay: '100ms' }}>
            <div className="terminal-header">
              <span className="terminal-prompt">C:\DESIGNS&gt;</span>
              <span className="text-muted">filter --category {activeCategory}</span>
            </div>
            <p className="catalog-terminal-text">
              {filteredItems.length} item(s) found. Select any thumbnail to open the full-size viewer.
            </p>
          </div>

          <RetroWindow
            title={`${activeCategory.replace('/', '_').toUpperCase()}.DIR`}
            shouldAnimate={false}
            className="stagger-enter"
            style={{ opacity: 0, animationDelay: '200ms' }}
          >
            <div ref={gridRef} className="gallery-grid">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="gallery-item"
                  onClick={() => setSelectedDesign(item)}
                  style={{ opacity: 0 }}
                >
                  <div className="crt-thumb" style={{
                    aspectRatio: '4/3',
                    background: 'var(--bg-section)',
                  }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="gallery-item-overlay">
                    <span style={{ color: 'var(--accent-primary)', fontSize: '0.875rem' }}>
                      VIEW DESIGN
                    </span>
                  </div>
                  <div style={{
                    padding: '0.75rem',
                    borderTop: '1px solid var(--border-color)',
                    background: 'var(--bg-card)'
                  }}>
                    <p style={{
                      fontSize: '0.875rem',
                      color: 'var(--text-primary)',
                      margin: 0,
                      fontWeight: 600
                    }}>
                      {item.title}
                    </p>
                    <p style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                      margin: '0.25rem 0 0 0'
                    }}>
                      {item.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RetroWindow>
        </div>
      </div>

      {/* Zoom Modal */}
      <RetroModal
        isOpen={!!selectedDesign}
        onClose={closeViewer}
        title={selectedDesign?.title || 'Design Viewer'}
      >
        {selectedDesign && (
          <div className="crt-frame" style={{ padding: 0, border: 'none', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div
              onMouseMove={handleMouseMove}
              onClick={() => setIsZoomed(!isZoomed)}
              style={{
                position: 'relative',
                width: '100%',
                flex: 1,
                minHeight: '60vh',
                maxHeight: '80vh',
                height: 'calc(100vh - 120px)',
                background: 'var(--bg-black)',
                overflow: 'hidden',
                cursor: isZoomed ? 'zoom-out' : 'zoom-in'
              }}
            >
              <Image
                src={selectedDesign.image}
                alt={selectedDesign.title}
                fill
                style={{
                  objectFit: 'contain',
                  transform: isZoomed ? 'scale(2.5)' : 'scale(1)',
                  transformOrigin: `${cursorPos.x}% ${cursorPos.y}%`,
                  transition: 'transform 0.2s ease-out'
                }}
              />
            </div>
            <div style={{ padding: '1rem', borderTop: '2px solid var(--border-color)', flexShrink: 0 }}>
              <p className="text-accent">{selectedDesign.title} ({selectedDesign.category})</p>
              <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
                {isZoomed ? '[CLICK TO RESET]' : '[CLICK TO ZOOM]'}
              </p>
            </div>
          </div>
        )}
      </RetroModal>
    </div>
  );
}
