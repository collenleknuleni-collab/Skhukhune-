import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

type GalleryCategory =
  | 'All'
  | 'Beds & Headboards'
  | 'Lounges & Tables'
  | 'Dining & Chairs'
  | 'Wardrobes & Pedestals'
  | 'Homeware & Interiors';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Beds & Headboards',
  'Lounges & Tables',
  'Dining & Chairs',
  'Wardrobes & Pedestals',
  'Homeware & Interiors',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos =
    activeCategory === 'All'
      ? BUSINESS_CONFIG.images.gallery
      : BUSINESS_CONFIG.images.gallery.filter((item) => item.category === activeCategory);

  const totalPhotos = visiblePhotos.length;

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % totalPhotos));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + totalPhotos) % totalPhotos,
        );
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, totalPhotos]);

  function handleSelectCategory(category: GalleryCategory) {
    setActiveCategory(category);
    setSelectedIndex(null);
  }

  const activePhoto = selectedIndex !== null ? visiblePhotos[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-t border-[#141413]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-[#7D5F29] uppercase">
              Products Sourced &amp; Dispatched
            </p>
            <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-[#141413] sm:text-4xl">
              Exclusive Thumamina Runner Gallery
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A4741]">
              Explore bespoke beds, headboards, lounge suites, dining sets, wardrobes, coffee
              tables, and homeware sourced in Gauteng and dispatched to customers across South
              Africa.
            </p>
          </div>

          <a
            href="#order-form"
            className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#111110] px-5 py-2.5 text-sm font-semibold text-[#F7F4EE] whitespace-nowrap shrink-0 transition-colors hover:bg-[#272522] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5F29]"
          >
            Enquire About an Item
          </a>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="group"
          aria-label="Filter gallery photographs by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-lg border border-[#141413]/10 bg-[#F7F4EE] p-1.5 w-fit max-w-full"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? BUSINESS_CONFIG.images.gallery.length
                : BUSINESS_CONFIG.images.gallery.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleSelectCategory(category)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5F29] ${
                  isActive
                    ? 'bg-[#111110] text-[#F7F4EE]'
                    : 'text-[#4A4741] hover:bg-white/70 hover:text-[#141413]'
                }`}
              >
                <span>{category}</span>
                <span className="tabular-nums opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePhotos.map((photo, index) => {
            const useFeaturedSpan = activeCategory === 'All' && photo.featured;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View larger photograph: ${photo.caption}`}
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#141413]/10 bg-[#F7F4EE] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#7D5F29]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5F29] ${
                  useFeaturedSpan ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="relative w-full overflow-hidden bg-[#1B1A18]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading={index < 4 ? 'eager' : 'lazy'}
                    referrerPolicy="no-referrer"
                    className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      useFeaturedSpan
                        ? 'aspect-[16/10]'
                        : activeCategory === 'All'
                          ? 'aspect-[4/5]'
                          : 'aspect-square'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#111110]/75 text-[#F7F4EE] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <span className="flex flex-1 flex-col justify-center border-t border-[#141413]/10 bg-white px-4 py-3">
                  <span className="text-[11px] font-semibold tracking-wider text-[#7D5F29] uppercase">
                    {photo.category}
                  </span>
                  <span className="mt-0.5 text-sm font-medium text-[#141413]">
                    {photo.caption}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111110]/85 p-4 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-[#C9A96E]/35 bg-[#1B1A18] text-[#F7F4EE]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#F7F4EE]">{activePhoto.caption}</p>
                <p className="text-xs text-[#CFC9BE] tabular-nums">
                  {activePhoto.category} · {selectedIndex + 1} / {totalPhotos}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + totalPhotos) % totalPhotos)
                  }
                  aria-label="Previous photograph"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-[#F7F4EE] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % totalPhotos)}
                  aria-label="Next photograph"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-[#F7F4EE] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close photograph viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-[#F7F4EE] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full bg-[#111110] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
