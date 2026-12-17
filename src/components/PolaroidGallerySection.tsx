import React, {useEffect, useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight, Heart, Maximize2, Sparkles, X} from 'lucide-react';
import {CoquetteBowSvg, HeartSvg, StrawberrySvg} from './ScrapbookMotifs';

interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  indexLabel: string;
  category: 'solo' | 'couple';
  tiltClass: string;
  tapeVariant: 'pink' | 'gingham';
  needsWarmBackdrop?: boolean;
}

const PHOTOS: PhotoItem[] = [
  {
    id: 'portrait',
    src: '/assets/scrapbook/boyfriend-portrait.png',
    alt: 'Portrait of Bubbbu smiling in a pink striped shirt',
    caption: 'Hello Bubbbu!',
    indexLabel: 'No. 01 · Portrait',
    category: 'solo',
    tiltClass: '-rotate-2',
    tapeVariant: 'pink',
    needsWarmBackdrop: true,
  },
  {
    id: 'gaze',
    src: '/assets/scrapbook/couple-gaze.png',
    alt: 'Couple looking affectionately at each other and smiling',
    caption: 'My favorite view',
    indexLabel: 'No. 02 · Us',
    category: 'couple',
    tiltClass: 'rotate-2',
    tapeVariant: 'gingham',
  },
  {
    id: 'smile',
    src: '/assets/scrapbook/couple-smile.png',
    alt: 'Couple smiling warmly together',
    caption: 'Haappie Birthdaay!',
    indexLabel: 'No. 03 · Us',
    category: 'couple',
    tiltClass: '-rotate-1',
    tapeVariant: 'pink',
  },
  {
    id: 'pointing',
    src: '/assets/scrapbook/boyfriend-pointing.png',
    alt: 'Bubbbu smiling and pointing playfully',
    caption: 'All of YOUUU!!',
    indexLabel: 'No. 04 · You',
    category: 'solo',
    tiltClass: 'rotate-2',
    tapeVariant: 'gingham',
    needsWarmBackdrop: true,
  },
];

type FilterType = 'all' | 'solo' | 'couple';

const HEARTS_STORAGE_KEY = 'bubbbu_polaroid_hearts_v1';

export function PolaroidGallerySection() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [tilted, setTilted] = useState(true);
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [popHeartId, setPopHeartId] = useState<string | null>(null);
  const [heartCounts, setHeartCounts] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(HEARTS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as Record<string, number>;
      }
    } catch {
      // Ignore storage errors
    }
    return {portrait: 1, gaze: 1, smile: 1, pointing: 1};
  });

  const visiblePhotos = useMemo(() => {
    if (filter === 'all') return PHOTOS;
    return PHOTOS.filter((p) => p.category === filter);
  }, [filter]);

  const activeLightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return visiblePhotos.findIndex((p) => p.id === lightboxId);
  }, [lightboxId, visiblePhotos]);

  const activePhoto =
    activeLightboxIndex >= 0 ? visiblePhotos[activeLightboxIndex] : null;

  useEffect(() => {
    if (!lightboxId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowRight' && visiblePhotos.length > 0) {
        const nextIdx = (activeLightboxIndex + 1) % visiblePhotos.length;
        setLightboxId(visiblePhotos[nextIdx].id);
      } else if (e.key === 'ArrowLeft' && visiblePhotos.length > 0) {
        const prevIdx =
          (activeLightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
        setLightboxId(visiblePhotos[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxId, activeLightboxIndex, visiblePhotos]);

  const handleHeartTap = (id: string) => {
    setHeartCounts((prev) => {
      const next = {...prev, [id]: (prev[id] ?? 0) + 1};
      try {
        localStorage.setItem(HEARTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
    setPopHeartId(id);
    window.setTimeout(() => {
      setPopHeartId((curr) => (curr === id ? null : curr));
    }, 750);
  };

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-24 px-4 sm:px-6 bg-gingham-pink border-b border-[#8B1E24]/15"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#8B1E24] font-medium">
              <StrawberrySvg className="w-5 h-5" />
              <span>Polaroid Keepsakes</span>
              <span aria-hidden="true">·</span>
              <span>Tap any photo to zoom</span>
            </div>
            <h2
              className="font-display font-semibold text-[#3B0D11] leading-tight"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Our Scrapbook <span className="italic text-[#8B1E24]">Polaroids</span>
            </h2>
          </div>

          {/* Interactive Filter & Layout Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter polaroid photos"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FFFDF9] border border-[#8B1E24]/18 shadow-sm"
            >
              {(
                [
                  {key: 'all', label: 'All Photos'},
                  {key: 'solo', label: 'Bubbbu'},
                  {key: 'couple', label: 'Together'},
                ] as {key: FilterType; label: string}[]
              ).map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24] ${
                      active
                        ? 'bg-[#8B1E24] text-[#FAF3EB]'
                        : 'text-[#5A181D] hover:text-[#8B1E24]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setTilted((prev) => !prev)}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF9] border border-[#8B1E24]/18 text-xs sm:text-sm font-medium text-[#6E141B] hover:bg-[#F6DDE0] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
            >
              <Sparkles className="w-4 h-4 text-[#8B1E24]" />
              <span>{tilted ? 'Straighten Frames' : 'Scrapbook Tilt'}</span>
            </button>
          </div>
        </div>

        {/* Polaroid Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 items-start">
          {visiblePhotos.map((photo, idx) => {
            const count = heartCounts[photo.id] ?? 0;
            const isFailed = failedImages[photo.id];
            return (
              <article
                key={photo.id}
                className={`group relative bg-[#FFFDF9] p-3.5 pb-5 rounded-sm border border-[#8B1E24]/15 shadow-[0_14px_30px_rgba(74,14,19,0.13)] transition-all duration-300 hover:rotate-0 hover:-translate-y-2 hover:shadow-[0_22px_40px_rgba(74,14,19,0.18)] ${
                  tilted ? photo.tiltClass : 'rotate-0'
                }`}
              >
                {/* Decorative Top Washi Tape */}
                <div
                  aria-hidden="true"
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-sm z-10 ${
                    photo.tapeVariant === 'gingham'
                      ? 'washi-tape-gingham rotate-2'
                      : 'washi-tape -rotate-2'
                  }`}
                />

                {/* Optional Corner Bow on first Polaroid */}
                {idx === 0 && (
                  <div
                    className="absolute -top-4 -right-3 z-20 pointer-events-none"
                    aria-hidden="true"
                  >
                    <CoquetteBowSvg className="w-12 h-8 rotate-12 drop-shadow-sm" />
                  </div>
                )}

                {/* Photo Viewport (click to open Lightbox) */}
                <button
                  type="button"
                  onClick={() => setLightboxId(photo.id)}
                  aria-label={`Zoom photo: ${photo.caption}`}
                  className={`relative block w-full aspect-[3/4] overflow-hidden rounded-[2px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24] ${
                    photo.needsWarmBackdrop ? 'bg-[#F3E4D3]' : 'bg-[#EFE3D7]'
                  }`}
                >
                  {!isFailed ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({...prev, [photo.id]: true}))
                      }
                      className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        photo.needsWarmBackdrop
                          ? 'object-contain object-bottom pt-3'
                          : 'object-cover object-center'
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#F6DDE0] text-[#6E141B]">
                      <HeartSvg className="w-10 h-10 mb-2" fill="#8B1E24" />
                      <span className="font-hand text-xl">{photo.caption}</span>
                    </div>
                  )}

                  {/* Subtle zoom indicator on hover */}
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#3B0D11]/75 text-[#FAF3EB] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>

                {/* Polaroid Handwritten Caption & Interactive Heart Counter */}
                <div className="mt-4 px-1 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#8B1E24]/70 font-medium tracking-wide">
                      {photo.indexLabel}
                    </p>
                    <p className="font-hand text-2xl sm:text-[26px] text-[#3B0D11] leading-tight truncate">
                      {photo.caption}
                    </p>
                  </div>

                  <div className="relative shrink-0">
                    {popHeartId === photo.id && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-4 left-1/2 -translate-x-1/2 font-hand text-lg font-bold text-[#C82D37] animate-heart-pop pointer-events-none"
                      >
                        +1
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleHeartTap(photo.id)}
                      aria-label={`Send a heart to ${photo.caption}. Current hearts: ${count}`}
                      className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center gap-1.5 rounded-full hover:bg-[#F6DDE0]/70 active:scale-95 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
                    >
                      <Heart className="w-4 h-4 fill-[#B42832] text-[#B42832]" />
                      <span className="text-xs font-medium tabular-nums text-[#6E141B]">
                        {count}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Polaroid Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo view: ${activePhoto.caption}`}
          className="fixed inset-0 z-50 bg-[#230609]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxId(null)}
        >
          <div
            className="relative w-full max-w-xl bg-[#FFFDF9] p-4 sm:p-6 rounded-md shadow-2xl border border-[#8B1E24]/25"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="flex items-center justify-between gap-4 mb-3">
              <span className="text-xs font-medium text-[#8B1E24]/80">
                {activePhoto.indexLabel}
              </span>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Close photo viewer"
                className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#5A181D] hover:bg-[#F6DDE0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B1E24]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Container */}
            <div
              className={`relative w-full max-h-[65vh] aspect-[3/4] mx-auto rounded-[2px] overflow-hidden flex items-center justify-center ${
                activePhoto.needsWarmBackdrop ? 'bg-[#F3E4D3]' : 'bg-[#EFE3D7]'
              }`}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Caption + Prev/Next */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-hand text-3xl text-[#3B0D11]">
                {activePhoto.caption}
              </p>

              {visiblePhotos.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const prevIdx =
                        (activeLightboxIndex - 1 + visiblePhotos.length) %
                        visiblePhotos.length;
                      setLightboxId(visiblePhotos[prevIdx].id);
                    }}
                    aria-label="Previous photo"
                    className="min-h-[44px] min-w-[44px] rounded-full border border-[#8B1E24]/20 flex items-center justify-center text-[#6E141B] hover:bg-[#F6DDE0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B1E24]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx =
                        (activeLightboxIndex + 1) % visiblePhotos.length;
                      setLightboxId(visiblePhotos[nextIdx].id);
                    }}
                    aria-label="Next photo"
                    className="min-h-[44px] min-w-[44px] rounded-full border border-[#8B1E24]/20 flex items-center justify-center text-[#6E141B] hover:bg-[#F6DDE0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B1E24]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
