import {useEffect} from 'react';
import {ArrowUpRight, Check, Phone, X} from 'lucide-react';
import {ProductCategory, STORE_INFO} from '../data/storeData';
import {ResilientImage} from './ResilientImage';

interface CategoryModalProps {
  category: ProductCategory | null;
  onClose: () => void;
}

export function CategoryModal({category, onClose}: CategoryModalProps) {
  useEffect(() => {
    if (!category) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [category, onClose]);

  if (!category) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#16212C]/55 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#E2E6EC] bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <ResilientImage
              src={category.image}
              alt={category.imageAlt}
              fallbackTitle={category.name}
              className="h-64 w-full object-cover md:h-full"
            />
          </div>

          <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#516072]">
                    {category.index} · {category.availabilityLabel}
                  </p>
                  <h3
                    id="category-modal-title"
                    className="mt-1 font-display text-3xl font-semibold text-[#16212C]"
                  >
                    {category.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Kapat"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E2E6EC] text-[#516072] transition-colors hover:bg-[#EFF2F6] hover:text-[#16212C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#516072]">{category.summary}</p>

              <div className="mt-6 border-t border-[#E2E6EC] pt-5">
                <h4 className="text-xs font-semibold tracking-wide text-[#16212C]">
                  Öne Çıkan Ürün Grupları
                </h4>
                <ul className="mt-3 space-y-2">
                  {category.subCategories.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#16212C]"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-[#1B3A5C]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E2E6EC] pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-[#16212C]">Perakende</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#516072]">
                    {category.retailNote}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#16212C]">Toptan</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#516072]">
                    {category.wholesaleNote}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-[#516072]">
                <span className="font-semibold text-[#16212C]">Kumaş odağı:</span>{' '}
                {category.fabricFocus}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E2E6EC] pt-5">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1B3A5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142C47] whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Stok ve Fiyat Sor ({STORE_INFO.phoneDisplay})</span>
              </a>
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[#E2E6EC] bg-white px-4 py-2.5 text-sm font-medium text-[#16212C] transition-colors hover:bg-[#EFF2F6] whitespace-nowrap shrink-0"
              >
                <span>Instagram&apos;da Gör</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
