import React, {useState} from 'react';
import {Check, MailOpen, Pencil, RotateCcw} from 'lucide-react';
import {CoquetteBowSvg, StrawberrySvg, WaxSealSvg} from './ScrapbookMotifs';

const LETTER_STORAGE_KEY = 'bubbbu_birthday_letter_v1';

const DEFAULT_LETTER = `Dear Bubbbu,

Haappie Birthdaay!

You know what I love the most? All of you.

I wanted to make something special for your birthday — a little scrapbook filled with warmth, our photos, and a reminder of how much you mean to me.

Wishing you the happiest birthday and every good thing ahead.

With all my love`;

export function BirthdayLetterSection() {
  const [stage, setStage] = useState<'closed' | 'opening' | 'open'>('closed');
  const [isEditing, setIsEditing] = useState(false);
  const [tulipFailed, setTulipFailed] = useState(false);
  const [letterText, setLetterText] = useState<string>(() => {
    try {
      return localStorage.getItem(LETTER_STORAGE_KEY) || DEFAULT_LETTER;
    } catch {
      return DEFAULT_LETTER;
    }
  });
  const [draftText, setDraftText] = useState(letterText);

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    window.setTimeout(() => {
      setStage('open');
    }, 650);
  };

  const handleCloseEnvelope = () => {
    setIsEditing(false);
    setStage('closed');
  };

  const handleSaveNote = () => {
    const trimmed = draftText.trim() || DEFAULT_LETTER;
    setLetterText(trimmed);
    setDraftText(trimmed);
    try {
      localStorage.setItem(LETTER_STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage errors
    }
    setIsEditing(false);
  };

  const handleResetDefault = () => {
    setLetterText(DEFAULT_LETTER);
    setDraftText(DEFAULT_LETTER);
    try {
      localStorage.removeItem(LETTER_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setIsEditing(false);
  };

  return (
    <section
      id="letter"
      className="relative py-16 sm:py-24 px-4 sm:px-6 bg-[#FAF3EB] bg-paper-cream overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#8B1E24] font-medium">
            <StrawberrySvg className="w-5 h-5" />
            <span>Final Keepsake</span>
            <span aria-hidden="true">·</span>
            <span>Sealed With Love</span>
          </div>
          <h2
            className="font-display font-semibold text-[#3B0D11] leading-tight"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
              textWrap: 'balance',
            }}
          >
            A Birthday Letter <span className="italic text-[#8B1E24]">For You</span>
          </h2>
        </div>

        {/* Envelope Stage */}
        {stage !== 'open' ? (
          <div className="flex flex-col items-center">
            <div
              onClick={handleOpenEnvelope}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenEnvelope();
                }
              }}
              aria-label="Open birthday letter envelope"
              className="group relative w-full max-w-lg aspect-[16/11] perspective-1000 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#8B1E24] rounded-xl"
            >
              {/* Envelope Back Body */}
              <div className="relative w-full h-full rounded-xl bg-[#F2E0CE] border-2 border-[#8B1E24]/25 shadow-[0_22px_50px_rgba(74,14,19,0.2)] overflow-hidden">
                {/* Inner Letter Peeking Up During Opening */}
                <div
                  className={`absolute inset-x-5 top-4 bottom-4 bg-[#FFFDF9] rounded-md border border-[#8B1E24]/15 shadow-sm px-6 py-5 transition-transform duration-500 ease-out ${
                    stage === 'opening' ? '-translate-y-16' : 'translate-y-3'
                  }`}
                >
                  <p className="font-hand text-2xl text-[#8B1E24]">
                    Dear Bubbbu,
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="h-px bg-[#E8B4BC]/60 w-full" />
                    <div className="h-px bg-[#E8B4BC]/60 w-5/6" />
                    <div className="h-px bg-[#E8B4BC]/60 w-4/6" />
                  </div>
                </div>

                {/* Envelope Left & Right Diagonal Folds */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top right, #EAD2BC 49.5%, transparent 50%), linear-gradient(to top left, #E5C9AF 49.5%, transparent 50%)',
                  }}
                />

                {/* Envelope Bottom Pocket Flap */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[62%] bg-[#F7E8D8] border-t border-[#8B1E24]/15 shadow-[0_-4px_12px_rgba(74,14,19,0.06)] flex flex-col items-center justify-end pb-5 sm:pb-7 px-6 text-center"
                  style={{
                    clipPath: 'polygon(0 100%, 50% 8%, 100% 100%)',
                  }}
                >
                  <p className="font-hand text-2xl sm:text-3xl text-[#3B0D11]">
                    To: Bubbbu
                  </p>
                  <p className="text-xs text-[#8B1E24]/75 mt-0.5">
                    Haappie Birthdaay
                  </p>
                </div>

                {/* Top Triangular Flap (3D Animated) */}
                <div
                  className="absolute inset-x-0 top-0 h-[58%] origin-top transition-transform duration-500 ease-out z-20"
                  style={{
                    transform:
                      stage === 'opening' ? 'rotateX(175deg)' : 'rotateX(0deg)',
                  }}
                >
                  <div
                    className="w-full h-full bg-[#FBF0E4] border-b border-[#8B1E24]/20 shadow-md"
                    style={{
                      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    }}
                  />
                </div>

                {/* Center Burgundy Wax Seal */}
                <div
                  className={`absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-300 ${
                    stage === 'opening'
                      ? 'opacity-0 scale-125 -translate-y-10'
                      : 'group-hover:scale-110'
                  }`}
                >
                  <WaxSealSvg className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-md" />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenEnvelope}
              disabled={stage !== 'closed'}
              className="mt-8 min-h-[48px] inline-flex items-center gap-2.5 px-8 py-3 rounded-full bg-[#8B1E24] text-[#FAF3EB] font-medium text-base tracking-wide shadow-[0_10px_24px_rgba(139,30,36,0.28)] hover:bg-[#6E141B] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
            >
              <MailOpen className="w-4 h-4" />
              <span>Open Birthday Letter</span>
            </button>
          </div>
        ) : (
          /* Unfolded Stationery Letter */
          <div className="relative bg-gingham-red p-4 sm:p-8 rounded-3xl border border-[#8B1E24]/20 shadow-[0_24px_55px_rgba(74,14,19,0.18)]">
            <div className="relative bg-[#FFFDF9] rounded-2xl border border-[#8B1E24]/15 px-6 py-8 sm:px-12 sm:py-12 shadow-inner">
              {/* Top Bow */}
              <div className="flex justify-center -mt-14 mb-4">
                <CoquetteBowSvg className="w-20 h-14 drop-shadow-sm" />
              </div>

              {/* Letter Body or Inline Editor */}
              {!isEditing ? (
                <div className="max-w-2xl mx-auto">
                  <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-[#8B1E24]/12">
                    <div>
                      <p className="text-xs text-[#8B1E24]/75 font-medium tracking-wide">
                        Birthday Keepsake Note
                      </p>
                      <h3 className="font-display italic text-2xl text-[#3B0D11] mt-1">
                        For Bubbbu
                      </h3>
                    </div>
                    {!tulipFailed && (
                      <img
                        src="/assets/scrapbook/tulips-bouquet.png"
                        alt="Red tulips bouquet"
                        referrerPolicy="no-referrer"
                        onError={() => setTulipFailed(true)}
                        className="w-14 h-18 object-contain rotate-6 shrink-0"
                      />
                    )}
                  </div>

                  <div className="font-hand text-[26px] sm:text-[30px] leading-[1.45] text-[#3B0D11] whitespace-pre-wrap">
                    {letterText}
                  </div>
                </div>
              ) : (
                <div className="max-w-2xl mx-auto space-y-4">
                  <label
                    htmlFor="birthday-letter-editor"
                    className="block text-sm font-medium text-[#6E141B]"
                  >
                    Personalize your birthday letter (saved automatically in this browser):
                  </label>
                  <textarea
                    id="birthday-letter-editor"
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    rows={10}
                    className="w-full rounded-xl bg-[#FAF3EB] border border-[#8B1E24]/25 p-4 font-hand text-2xl text-[#3B0D11] leading-relaxed focus:outline-2 focus:outline-[#8B1E24]"
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSaveNote}
                      className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8B1E24] text-[#FAF3EB] text-sm font-medium hover:bg-[#6E141B] transition-colors cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Save Letter</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleResetDefault}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F6DDE0] text-[#6E141B] text-sm font-medium hover:bg-[#EFCAD0] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Reset Default</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Letter Bottom Action Bar */}
              <div className="max-w-2xl mx-auto mt-8 pt-6 border-t border-[#8B1E24]/12 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleCloseEnvelope}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F6DDE0] text-[#6E141B] text-sm font-medium hover:bg-[#EFCAD0] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Seal Envelope Again</span>
                </button>

                {!isEditing && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftText(letterText);
                      setIsEditing(true);
                    }}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#8B1E24]/25 bg-[#FAF3EB] text-[#6E141B] text-sm font-medium hover:bg-[#F6DDE0]/60 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
                  >
                    <Pencil className="w-4 h-4" />
                    <span>Personalize Note</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
