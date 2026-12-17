import React, {useState} from 'react';
import {ArrowDown, RotateCcw} from 'lucide-react';
import {CoquetteBowSvg, HeartSvg, StrawberrySvg} from './ScrapbookMotifs';

interface GiftBoxHeroProps {
  isOpen: boolean;
  onToggleOpen: (next: boolean) => void;
  onContinue: () => void;
}

const BURST_PARTICLES = [
  {tx: '-120px', ty: '-130px', rot: '-28deg', type: 'heart'},
  {tx: '-65px', ty: '-160px', rot: '18deg', type: 'berry'},
  {tx: '0px', ty: '-175px', rot: '-8deg', type: 'heart'},
  {tx: '70px', ty: '-155px', rot: '24deg', type: 'berry'},
  {tx: '125px', ty: '-120px', rot: '35deg', type: 'heart'},
  {tx: '-95px', ty: '-80px', rot: '-35deg', type: 'berry'},
  {tx: '95px', ty: '-80px', rot: '28deg', type: 'heart'},
];

export function GiftBoxHero({
  isOpen,
  onToggleOpen,
  onContinue,
}: GiftBoxHeroProps) {
  const [catFailed, setCatFailed] = useState(false);
  const [tulipFailed, setTulipFailed] = useState(false);

  return (
    <section
      id="gift"
      className="relative py-8 sm:py-12 lg:py-16 px-4 sm:px-6 bg-gingham-bold border-b border-[#8B1E24]/20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Cream Scrapbook Mat */}
        <div className="relative bg-[#FAF3EB] bg-paper-cream rounded-3xl border border-[#8B1E24]/20 shadow-[0_20px_50px_rgba(74,14,19,0.16)] px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* Corner Washi Tape Accents */}
          <div
            className="hidden sm:block absolute -top-3 left-10 w-24 h-7 washi-tape -rotate-6 rounded-sm pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="hidden sm:block absolute -top-3 right-12 w-24 h-7 washi-tape-gingham rotate-6 rounded-sm pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Romantic Greeting */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
              <h1
                className="font-hand font-bold text-[#8B1E24] leading-[1.02] tracking-normal drop-shadow-[0_2px_10px_rgba(139,30,36,0.12)]"
                style={{
                  fontSize: 'clamp(3.25rem, 6vw, 5.25rem)',
                  textWrap: 'balance',
                }}
              >
                Happy Birthday, Bubbu! ❤️
              </h1>

              {/* Scrapbook Tulip Sticker Accent */}
              <div className="flex items-center justify-center lg:justify-start gap-4">
                {!tulipFailed ? (
                  <img
                    src="/assets/scrapbook/tulips-bouquet.png"
                    alt="Watercolor red tulip bouquet"
                    referrerPolicy="no-referrer"
                    onError={() => setTulipFailed(true)}
                    className="w-20 h-24 object-contain -rotate-6 drop-shadow-sm select-none"
                  />
                ) : (
                  <StrawberrySvg className="w-12 h-12" />
                )}
                <StrawberrySvg className="w-9 h-9 rotate-12 opacity-90" />
              </div>
            </div>

            {/* Right Interactive Gift Box Stage */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center min-h-[370px] sm:min-h-[420px] relative">
              {!isOpen ? (
                /* Closed Gift Box */
                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => onToggleOpen(true)}
                    aria-label="Click to open birthday gift box"
                    className="group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#8B1E24] rounded-2xl p-4 animate-gentle-bob animate-gift-wiggle"
                  >
                    {/* Satin Bow */}
                    <div className="relative z-20 -mb-5 flex justify-center transition-transform duration-200 group-hover:-translate-y-1">
                      <CoquetteBowSvg className="w-28 h-20 drop-shadow-md" />
                    </div>

                    {/* Gift Lid */}
                    <div className="relative z-10 w-56 sm:w-64 h-12 rounded-t-xl bg-[#F4BCC4] border-2 border-[#8B1E24]/30 shadow-md flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-1">
                      <div className="w-9 h-full bg-[#9E1F27] border-x border-[#6E141B]/40" />
                    </div>

                    {/* Gift Base */}
                    <div className="relative w-52 sm:w-60 mx-auto h-40 sm:h-44 rounded-b-xl bg-[#F7CFD5] border-2 border-t-0 border-[#8B1E24]/30 shadow-[0_18px_35px_rgba(110,20,27,0.2)] flex items-center justify-center overflow-hidden">
                      {/* Vertical Satin Ribbon */}
                      <div className="absolute inset-y-0 w-9 bg-[#9E1F27] border-x border-[#6E141B]/40" />
                      {/* Horizontal Satin Ribbon */}
                      <div className="absolute inset-x-0 h-8 bg-[#9E1F27] border-y border-[#6E141B]/40" />
                      {/* Center Heart Tag */}
                      <div className="relative z-10 w-16 h-16 rounded-full bg-[#FAF3EB] border-2 border-[#8B1E24]/30 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                        <HeartSvg className="w-9 h-9" fill="#B42832" />
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleOpen(true)}
                    className="mt-6 min-h-[48px] px-8 py-3 rounded-full bg-[#8B1E24] text-[#FAF3EB] font-medium text-base tracking-wide shadow-[0_8px_20px_rgba(139,30,36,0.28)] hover:bg-[#6E141B] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
                  >
                    Click to open
                  </button>
                </div>
              ) : (
                /* Opened Gift Reveal Card */
                <div className="relative w-full max-w-lg flex flex-col items-center">
                  {/* Celebration Burst Particles */}
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20"
                    aria-hidden="true"
                  >
                    {BURST_PARTICLES.map((p, idx) => (
                      <div
                        key={idx}
                        className="absolute animate-pop-burst"
                        style={
                          {
                            '--tx': p.tx,
                            '--ty': p.ty,
                            '--rot': p.rot,
                          } as React.CSSProperties
                        }
                      >
                        {p.type === 'berry' ? (
                          <StrawberrySvg className="w-7 h-7" />
                        ) : (
                          <HeartSvg className="w-6 h-6" fill="#C8323B" />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Revealed Keepsake Card */}
                  <div className="relative w-full bg-[#FFFDF9] rounded-2xl border-2 border-[#8B1E24]/25 shadow-[0_18px_40px_rgba(110,20,27,0.18)] p-6 sm:p-8 text-center transition-all duration-300">
                    {/* Top Satin Bow */}
                    <div className="flex justify-center -mt-11 mb-2">
                      <CoquetteBowSvg className="w-20 h-14 drop-shadow-sm" />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7">
                      {/* Birthday Cat Sticker from PDF */}
                      <div className="shrink-0">
                        {!catFailed ? (
                          <img
                            src="/assets/scrapbook/cat-birthday.png"
                            alt="Cute birthday cat wearing a party hat with balloons and strawberry cake"
                            referrerPolicy="no-referrer"
                            onError={() => setCatFailed(true)}
                            className="w-36 h-36 sm:w-40 sm:h-40 object-contain drop-shadow-md -rotate-3"
                          />
                        ) : (
                          <div className="w-32 h-32 rounded-2xl bg-[#F6DDE0] flex items-center justify-center">
                            <StrawberrySvg className="w-14 h-14" />
                          </div>
                        )}
                      </div>

                      {/* Exact Greeting Text */}
                      <div className="space-y-2 text-center sm:text-left">
                        <p className="font-hand text-4xl sm:text-5xl font-bold text-[#8B1E24] leading-tight">
                          Hello Bubbbu!
                        </p>
                        <p className="font-display italic text-2xl sm:text-3xl font-semibold text-[#3B0D11]">
                          Haappie Birthdaay!
                        </p>
                        <div className="pt-2 flex items-center justify-center sm:justify-start gap-2 text-xs text-[#6E141B]/75">
                          <StrawberrySvg className="w-5 h-5 shrink-0" />
                          <span>Made with love for your day</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 pt-5 border-t border-[#8B1E24]/12 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={onContinue}
                        className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8B1E24] text-[#FAF3EB] text-sm font-medium hover:bg-[#6E141B] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
                      >
                        <span>Continue to Your Question</span>
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleOpen(false)}
                        className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F6DDE0] text-[#6E141B] text-sm font-medium hover:bg-[#EFCAD0] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Wrap Again</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
