import {useCallback, useEffect, useState} from 'react';
import {BirthdayLetterSection} from './components/BirthdayLetterSection';
import {GiftBoxHero} from './components/GiftBoxHero';
import {LoveQuestionSection} from './components/LoveQuestionSection';
import {PolaroidGallerySection} from './components/PolaroidGallerySection';
import {
  CoquetteBowSvg,
  FloatingHeartsBackground,
  HeartSvg,
  StrawberrySvg,
} from './components/ScrapbookMotifs';
import {TopNav} from './components/TopNav';

const SECTION_IDS = ['gift', 'question', 'gallery', 'letter'];

export default function App() {
  const [giftOpen, setGiftOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('gift');

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleOpenGiftFromNav = useCallback(() => {
    scrollToSection('gift');
    window.setTimeout(() => {
      setGiftOpen(true);
    }, 280);
  }, [scrollToSection]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {rootMargin: '-35% 0px -45% 0px', threshold: 0.05},
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF3EB] text-[#3B0D11] flex flex-col">
      <FloatingHeartsBackground />

      <TopNav
        activeSection={activeSection}
        onJumpToSection={scrollToSection}
        onOpenGiftFromNav={handleOpenGiftFromNav}
      />

      <main className="relative z-10 flex-1">
        <GiftBoxHero
          isOpen={giftOpen}
          onToggleOpen={setGiftOpen}
          onContinue={() => scrollToSection('question')}
        />

        <LoveQuestionSection
          onNextSection={() => scrollToSection('gallery')}
        />

        <PolaroidGallerySection />

        <BirthdayLetterSection />
      </main>

      <footer className="relative z-10 bg-[#6B1319] text-[#FAF3EB] border-t border-[#4A0B10] py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <CoquetteBowSvg className="w-8 h-6" />
            <span className="font-display italic text-lg text-[#FAF3EB]">
              Happy Birthday, Bubbbu
            </span>
            <StrawberrySvg className="w-5 h-5" />
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#F6DDE0]"
          >
            <button
              type="button"
              onClick={() => scrollToSection('gift')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Gift Box
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('question')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              The Question
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('gallery')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Polaroids
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('letter')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Birthday Letter
            </button>
          </nav>

          <div className="flex items-center gap-1.5 text-xs text-[#F6DDE0]/85">
            <span>Made with love</span>
            <HeartSvg className="w-4 h-4" fill="#F6DDE0" />
          </div>
        </div>
      </footer>
    </div>
  );
}
