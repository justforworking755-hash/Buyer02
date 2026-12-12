import React from 'react';
import { MenuItem, formatBDT } from '../data/menu';
import { EDITORIAL_ASSETS } from '../data/assets';
import { ResilientImage } from './ResilientImage';
import { CulinaryPlateArtwork } from './GeometricMark';

interface FoodCardProps {
  item: MenuItem;
  imageOverrideKey?: string;
  artworkVariant?: 'olive' | 'sand';
  featured?: boolean;
  onSelectDish?: () => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  item,
  imageOverrideKey,
  artworkVariant = 'olive',
  featured = false,
  onSelectDish,
}) => {
  const assetKey = imageOverrideKey ?? item.imageKey;
  const asset = assetKey ? EDITORIAL_ASSETS[assetKey] : undefined;

  return (
    <article
      className={`group flex flex-col bg-[#F8F4EC] border border-[#302923]/12 hover:border-[#C29A60] transition-colors duration-200 ${
        featured ? 'h-full' : ''
      }`}
    >
      <div
        className={`${
          featured ? 'aspect-[16/10]' : 'aspect-[4/3]'
        } overflow-hidden bg-[#E7D9C5]/40`}
      >
        {asset ? (
          <ResilientImage
            src={asset.src}
            alt={asset.alt}
            fallbackTitle={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <CulinaryPlateArtwork
            title={item.name}
            subtitle={item.servingSize || 'Charcoal Kitchen Specialty'}
            variant={artworkVariant}
          />
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3
              className={`font-serif text-[#29201B] leading-snug ${
                featured ? 'text-2xl sm:text-3xl' : 'text-2xl'
              }`}
            >
              {item.name}
            </h3>
            <span className="font-sans text-base font-semibold text-[#34483A] tabular-nums shrink-0">
              {formatBDT(item.price)}
            </span>
          </div>

          {item.description && (
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#6F655B] leading-relaxed">
              {item.description}
            </p>
          )}
        </div>

        <div className="pt-3.5 border-t border-[#302923]/10 flex items-center justify-between text-xs text-[#6F655B]">
          <span>{item.servingSize ? item.servingSize : 'Prepared fresh to order'}</span>
          {onSelectDish && (
            <button
              type="button"
              onClick={onSelectDish}
              className="text-[#A65D42] font-semibold tracking-wider uppercase hover:text-[#29201B] transition-colors cursor-pointer"
            >
              View in Menu
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
