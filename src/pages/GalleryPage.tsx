import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, EditorialAsset } from '../data/assets';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

export const GalleryPage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: EditorialAsset | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Header */}
      <section className="bg-[#E7D9C5]/50 text-[#29201B] py-16 lg:py-22 border-b border-[#302923]/12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#A65D42] font-semibold">
              Visual Study
            </p>
            <h1
              className="font-serif text-[#29201B] mt-3 leading-[1.04]"
              style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.25rem)' }}
            >
              Culinary Gallery
            </h1>
            <p className="mt-4 text-base sm:text-[17px] text-[#6F655B] leading-[1.75]">
              Concept food photography curated for Little Arabia’s sharing platters, Kabsa,
              Mutton Leg Mandi, charcoal grills, and mezze presentations. All images are managed
              through a centralized asset file for effortless replacement with original restaurant
              photographs.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Grid */}
      <section className="py-16 lg:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {GALLERY_ITEMS.map((item, idx) => {
              const isLead = idx === 0;
              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.04}
                  className={isLead ? 'md:col-span-2 lg:col-span-8' : 'lg:col-span-4'}
                >
                  <figure className="h-full group border border-[#302923]/12 bg-[#E7D9C5]/25 overflow-hidden flex flex-col">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`View larger image: ${item.caption}`}
                      className="relative block w-full text-left overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C29A60]"
                    >
                      <div className={isLead ? 'aspect-[16/9]' : 'aspect-[4/3]'}>
                        <ResilientImage
                          src={item.src}
                          alt={item.alt}
                          fallbackTitle={item.caption}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 w-9 h-9 bg-[#29201B]/80 text-[#F8F4EC] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </button>
                    <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-center">
                      <div className="text-xs text-[#A65D42] uppercase tracking-wider font-semibold">
                        {item.category}
                      </div>
                      <div className="font-serif text-lg sm:text-xl text-[#29201B] mt-0.5">
                        {item.caption}
                      </div>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-10 text-xs text-[#6F655B] border-t border-[#302923]/12 pt-6">
            Visual Integrity Note: Concept dish visuals shown above illustrate Arabian culinary
            presentations and are not claimed to be photographs taken inside Little Arabia’s
            dining room.
          </p>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {selectedItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#29201B]/95 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Image Viewer"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close image viewer"
            className="absolute top-5 right-5 w-11 h-11 bg-[#352A24] text-[#F8F4EC] border border-[#F8F4EC]/20 flex items-center justify-center hover:border-[#C29A60] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setSelectedIndex(
                (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              )
            }
            aria-label="Previous image"
            className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#352A24] text-[#F8F4EC] border border-[#F8F4EC]/20 items-center justify-center hover:border-[#C29A60] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-5xl w-full space-y-4">
            <div className="max-h-[75vh] overflow-hidden border border-[#F8F4EC]/15 bg-[#29201B]">
              <ResilientImage
                src={selectedItem.src}
                alt={selectedItem.alt}
                fallbackTitle={selectedItem.caption}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#F8F4EC]">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#C29A60]">
                  {selectedItem.category}
                </div>
                <div className="font-serif text-xl sm:text-2xl mt-0.5">
                  {selectedItem.caption}
                </div>
              </div>
              <div className="text-xs text-[#F8F4EC]/75 tabular-nums">
                {selectedIndex + 1} / {GALLERY_ITEMS.length}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)}
            aria-label="Next image"
            className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#352A24] text-[#F8F4EC] border border-[#F8F4EC]/20 items-center justify-center hover:border-[#C29A60] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
