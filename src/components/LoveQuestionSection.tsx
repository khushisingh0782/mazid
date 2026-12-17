import React, {useState} from 'react';
import {ArrowDown, RotateCcw} from 'lucide-react';
import {CoquetteBowSvg, HeartSvg, StrawberrySvg} from './ScrapbookMotifs';

interface LoveQuestionSectionProps {
  onNextSection: () => void;
}

export function LoveQuestionSection({onNextSection}: LoveQuestionSectionProps) {
  const [revealed, setRevealed] = useState(false);
  const [fawnFailed, setFawnFailed] = useState(false);
  const [kissFailed, setKissFailed] = useState(false);
  const [catPointFailed, setCatPointFailed] = useState(false);
  const [boyfriendPointFailed, setBoyfriendPointFailed] = useState(false);

  return (
    <section
      id="question"
      className="relative py-16 sm:py-24 px-4 sm:px-6 bg-[#FAF3EB] bg-paper-cream border-b border-[#8B1E24]/15 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {!revealed ? (
          /* Deep Burgundy Velvet Question Card (inspired by PDF Page 2) */
          <div className="relative rounded-3xl bg-[#6B1319] text-[#FAF3EB] px-6 py-12 sm:px-12 sm:py-16 shadow-[0_22px_50px_rgba(74,14,19,0.28)] border border-[#4A0B10] overflow-hidden">
            {/* Subtle Gingham Ribbon Strip on top edge */}
            <div
              className="absolute top-0 inset-x-0 h-3 bg-gingham-bold opacity-85"
              aria-hidden="true"
            />

            {/* Authentic Lip Kiss Stickers from PDF */}
            {!kissFailed && (
              <>
                <img
                  src="/assets/scrapbook/kiss-sticker.png"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  onError={() => setKissFailed(true)}
                  className="hidden sm:block absolute top-8 left-8 w-20 sm:w-24 -rotate-12 opacity-90 drop-shadow-md select-none pointer-events-none"
                />
                <img
                  src="/assets/scrapbook/kiss-sticker.png"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  onError={() => setKissFailed(true)}
                  className="hidden sm:block absolute top-10 right-10 w-20 sm:w-24 rotate-12 opacity-90 drop-shadow-md select-none pointer-events-none"
                />
              </>
            )}

            <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto space-y-6">
              <p className="font-hand text-2xl sm:text-3xl text-[#F6DDE0] tracking-wide">
                One little question for you...
              </p>

              <h2
                className="font-display font-semibold text-[#FAF3EB] leading-tight"
                style={{
                  fontSize: 'clamp(2rem, 4.2vw, 3.35rem)',
                  textWrap: 'balance',
                }}
              >
                You know what I love the most?
              </h2>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="min-h-[52px] px-9 py-3.5 rounded-full bg-[#F5CFA0] text-[#4A0B10] font-semibold text-base sm:text-lg tracking-wide shadow-[0_10px_24px_rgba(0,0,0,0.22)] hover:bg-[#FCE2BE] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF3EB]"
                >
                  Click to know
                </button>
              </div>
            </div>

            {/* Bottom Corner Fawn Sticker */}
            {!fawnFailed && (
              <img
                src="/assets/scrapbook/fawn-sticker.png"
                alt="Vintage fawn sticker with pink bow"
                referrerPolicy="no-referrer"
                onError={() => setFawnFailed(true)}
                className="mx-auto mt-6 sm:mt-0 sm:absolute sm:bottom-5 sm:left-8 w-20 sm:w-24 object-contain drop-shadow-md select-none"
              />
            )}

            {/* Right Corner Strawberries & Heart */}
            <div
              className="hidden sm:flex items-center gap-2 absolute bottom-6 right-8 opacity-90"
              aria-hidden="true"
            >
              <StrawberrySvg className="w-9 h-9 -rotate-12" />
              <HeartSvg className="w-7 h-7" fill="#F6DDE0" />
            </div>
          </div>
        ) : (
          /* Revealed Answer Spread: "ALL OF YOU!" (inspired by PDF Page 3) */
          <div className="relative rounded-3xl bg-gingham-red p-5 sm:p-10 shadow-[0_22px_50px_rgba(74,14,19,0.2)] border border-[#8B1E24]/25">
            <div className="bg-[#FFFDF9] rounded-2xl border border-[#8B1E24]/15 p-6 sm:p-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                {/* Left: Lace-Inspired Frame with Boyfriend Cutout */}
                <div className="md:col-span-5 flex justify-center">
                  <div className="relative bg-[#FAF3EB] p-4 sm:p-5 rounded-xl border-4 border-dashed border-[#E8B4BC] shadow-[0_12px_28px_rgba(110,20,27,0.14)] -rotate-2">
                    <div className="absolute -top-4 -left-4">
                      <CoquetteBowSvg className="w-12 h-8 -rotate-12" />
                    </div>
                    <div className="absolute -top-3 -right-3">
                      <StrawberrySvg className="w-10 h-10 rotate-12" />
                    </div>

                    {!boyfriendPointFailed ? (
                      <div className="w-52 sm:w-60 h-60 sm:h-64 rounded-lg bg-[#F4E6D8] overflow-hidden flex items-end justify-center pt-4">
                        <img
                          src="/assets/scrapbook/boyfriend-pointing.png"
                          alt="Bubbbu smiling and pointing playfully"
                          referrerPolicy="no-referrer"
                          onError={() => setBoyfriendPointFailed(true)}
                          className="w-full h-full object-contain object-bottom"
                        />
                      </div>
                    ) : (
                      <div className="w-52 h-60 rounded-lg bg-[#F6DDE0] flex items-center justify-center">
                        <HeartSvg className="w-16 h-16" fill="#8B1E24" />
                      </div>
                    )}

                    <p className="font-hand text-2xl text-[#6E141B] text-center mt-3">
                      My favorite person
                    </p>
                  </div>
                </div>

                {/* Right: Pointing Cat + "ALL OF YOU!" */}
                <div className="md:col-span-7 text-center md:text-left space-y-5">
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#8B1E24] font-medium">
                    <HeartSvg className="w-4 h-4" fill="#B42832" />
                    <span>The honest truth</span>
                  </div>

                  <h2
                    className="font-display font-bold text-[#8B1E24] leading-none tracking-tight"
                    style={{
                      fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                      textWrap: 'balance',
                    }}
                  >
                    ALL OF YOU!
                  </h2>

                  <p className="font-hand text-3xl text-[#3B0D11]">
                    All of YOUUU!!
                  </p>

                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-1">
                    {!catPointFailed && (
                      <img
                        src="/assets/scrapbook/cat-pointing.png"
                        alt="Playful calico cat pointing at Bubbbu"
                        referrerPolicy="no-referrer"
                        onError={() => setCatPointFailed(true)}
                        className="w-32 h-32 object-contain drop-shadow-md select-none shrink-0"
                      />
                    )}
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <button
                        type="button"
                        onClick={onNextSection}
                        className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8B1E24] text-[#FAF3EB] text-sm font-medium hover:bg-[#6E141B] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
                      >
                        <span>See Our Polaroids</span>
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setRevealed(false)}
                        className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F6DDE0] text-[#6E141B] text-sm font-medium hover:bg-[#EFCAD0] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Ask Again</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
