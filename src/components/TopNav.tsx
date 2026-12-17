import React from 'react';
import {CoquetteBowSvg} from './ScrapbookMotifs';

interface TopNavProps {
  activeSection: string;
  onJumpToSection: (id: string) => void;
  onOpenGiftFromNav: () => void;
}

const NAV_ITEMS = [
  {id: 'gift', label: 'Gift Box'},
  {id: 'question', label: 'The Question'},
  {id: 'gallery', label: 'Polaroids'},
  {id: 'letter', label: 'Birthday Letter'},
];

export function TopNav({
  activeSection,
  onJumpToSection,
  onOpenGiftFromNav,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF3EB]/92 backdrop-blur-md border-b border-[#8B1E24]/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single text element + bow icon) */}
        <a
          href="#gift"
          onClick={(e) => {
            e.preventDefault();
            onJumpToSection('gift');
          }}
          className="flex items-center gap-2 font-display italic font-semibold text-lg sm:text-xl text-[#6E141B] tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E24] rounded"
        >
          <CoquetteBowSvg className="w-7 h-5 shrink-0" />
          <span>Bubbbu&apos;s Scrapbook</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Scrapbook sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A181D]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToSection(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E24] rounded ${
                  isActive
                    ? 'text-[#8B1E24] font-semibold'
                    : 'text-[#5A181D]/80 hover:text-[#8B1E24]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#8B1E24] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenGiftFromNav}
            className="min-h-[40px] px-4 py-2 rounded-full bg-[#8B1E24] text-[#FAF3EB] text-xs sm:text-sm font-medium tracking-wide hover:bg-[#6E141B] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
          >
            Open Gift
          </button>
        </div>
      </div>
    </header>
  );
}
