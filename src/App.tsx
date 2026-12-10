import {useEffect, useState} from 'react';
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  CreditCard,
  Instagram,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import {CategoryModal} from './components/CategoryModal';
import {Navbar} from './components/Navbar';
import {ResilientImage} from './components/ResilientImage';
import {StoreLocationMap} from './components/StoreLocationMap';
import {
  HERO_IMAGE,
  PRODUCT_CATEGORIES,
  ProductCategory,
  STOREFRONT_IMAGE,
  STORE_INFO,
  SaleChannel,
  WHOLESALE_IMAGE,
} from './data/storeData';

const CHANNEL_OPTIONS: {id: SaleChannel; label: string}[] = [
  {id: 'all', label: 'Tümü'},
  {id: 'retail', label: 'Perakende'},
  {id: 'wholesale', label: 'Toptan'},
];

export default function App() {
  const [selectedChannel, setSelectedChannel] = useState<SaleChannel>('all');
  const [activeCategory, setActiveCategory] = useState<ProductCategory | null>(null);
  const [storefrontPreviewOpen, setStorefrontPreviewOpen] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    if (!storefrontPreviewOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setStorefrontPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [storefrontPreviewOpen]);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const pageUrl = window.location.origin + window.location.pathname;
    const ogImageUrl = new URL('/assets/aistudio/image_7eea187c.png', window.location.origin).href;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = pageUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = pageUrl;

    const ogImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (ogImage) {
      ogImage.content = ogImageUrl;
    }

    const twitterImage = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (twitterImage) {
      twitterImage.content = ogImageUrl;
    }
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STORE_INFO.fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <div id="ust" className="min-h-screen bg-[#F7F8FA] text-[#16212C]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />

      <main>
        {/* Section 1: Storefront Hero & Key Store Details Strip */}
        <section className="border-b border-[#E2E6EC] bg-white">
          <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-20">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="text-xs font-medium text-[#516072]">
                    Gazipaşa, Antalya · Toptan ve Perakende Giyim · {STORE_INFO.domain}
                  </p>
                  <h1 className="mt-5 max-w-xl font-display text-[clamp(2.5rem,4.3vw,3.9rem)] font-semibold leading-[1.06] tracking-tight text-[#16212C] [text-wrap:balance]">
                    Gazipaşa&apos;da Kadın, Erkek Giyim ve Tuhafiyenin Güvenilir Adresi
                  </h1>
                  <p className="mt-6 max-w-lg text-base leading-relaxed text-[#516072]">
                    {STORE_INFO.fullTitle}, İstiklal Mahallesi Rasih Kaplan Caddesi&apos;ndeki
                    mağazasında hem ailece perakende alışveriş hem de işletmelere yönelik seri
                    toptan giyim tedariki sunar.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#kategoriler"
                      className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1B3A5C] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#142C47] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
                    >
                      <span>Ürün Kategorilerini İncele</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#iletisim"
                      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#E2E6EC] bg-white px-5 py-3 text-sm font-semibold text-[#16212C] transition-colors duration-150 hover:bg-[#EFF2F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
                    >
                      <MapPin className="h-4 w-4 text-[#1B3A5C]" aria-hidden="true" />
                      <span>Konum ve İletişim</span>
                    </a>
                  </div>
                </div>

                <div className="mt-10 border-t border-[#E2E6EC] pt-6">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#516072]">
                    <span>Kredi ve banka kartı geçerli</span>
                    <span aria-hidden="true">·</span>
                    <span>Tekerlekli sandalyeye uygun otopark</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={STORE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#1B3A5C] underline-offset-4 hover:underline"
                    >
                      Instagram {STORE_INFO.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E2E6EC] bg-[#EFF2F6] lg:aspect-auto lg:h-full">
                  <ResilientImage
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    fallbackTitle={STORE_INFO.brandName}
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column store information bar below the hero split */}
            <div
              id="magaza-ozeti"
              className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E2E6EC] pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8"
            >
              <div>
                <p className="text-xs font-semibold text-[#516072]">Mağaza Adresi</p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#16212C]">
                  {STORE_INFO.addressLine}
                  <br />
                  {STORE_INFO.districtCity}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#516072]">Telefon</p>
                <a
                  href={STORE_INFO.phoneHref}
                  className="mt-2 inline-block text-base font-semibold text-[#1B3A5C] tabular-nums transition-colors hover:text-[#142C47]"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
                <p className="mt-1 text-xs text-[#516072]">
                  Toptan ve perakende bilgi hattı
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#516072]">Çalışma Saatleri</p>
                <p className="mt-2 text-sm font-medium text-[#16212C] tabular-nums">
                  {STORE_INFO.hoursHeadline}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#516072]">
                  Haftanın 7 günü mağazamızda hizmetinizdeyiz.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#516072]">Ödeme ve Erişim</p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#16212C]">
                  Kredi ve banka kartı kabul edilir
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#516072]">
                  Tekerlekli sandalye erişimine uygun otopark alanı
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Product Categories (Women's, Men's, Children's) */}
        <section id="kategoriler" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#E2E6EC] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#516072]">Ürün Kategorileri · Sezon Seçkisi</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#16212C] sm:text-4xl [text-wrap:balance]">
                Kadın, Erkek Giyim ve Tuhafiye Koleksiyonları
              </h2>
            </div>

            {/* Functional segmented filter control */}
            <div
              role="group"
              aria-label="Satış kanalı görünümü"
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2E6EC] bg-white p-1"
            >
              {CHANNEL_OPTIONS.map((option) => {
                const isActive = selectedChannel === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedChannel(option.id)}
                    aria-pressed={isActive}
                    className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C] ${
                      isActive
                        ? 'bg-[#1B3A5C] text-white'
                        : 'text-[#516072] hover:bg-[#EFF2F6] hover:text-[#16212C]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((category) => {
              const activeNote =
                selectedChannel === 'wholesale'
                  ? category.wholesaleNote
                  : selectedChannel === 'retail'
                    ? category.retailNote
                    : category.summary;
              const modeCaption =
                selectedChannel === 'wholesale'
                  ? 'Toptan seri tedarik'
                  : selectedChannel === 'retail'
                    ? 'Mağazada perakende satış'
                    : category.availabilityLabel;

              return (
                <article
                  key={category.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E6EC] bg-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className="block w-full overflow-hidden bg-[#EFF2F6] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1B3A5C]"
                    aria-label={`${category.name} detaylarını aç`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <ResilientImage
                        src={category.image}
                        alt={category.imageAlt}
                        fallbackTitle={category.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-[#516072]">
                        {category.index} · {modeCaption}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#16212C]">
                        {category.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#516072]">{activeNote}</p>
                      <p className="mt-4 border-t border-[#E2E6EC] pt-4 text-xs text-[#516072]">
                        {category.subCategories.slice(0, 3).join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E2E6EC] pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[#1B3A5C] transition-colors hover:text-[#142C47] whitespace-nowrap shrink-0"
                      >
                        <span>Ürün Gruplarını Gör</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <a
                        href={STORE_INFO.phoneHref}
                        className="text-xs font-medium text-[#516072] transition-colors hover:text-[#16212C] whitespace-nowrap shrink-0"
                      >
                        Stok Sor
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 3: Wholesale & Retail Craftsmanship / Service Story */}
        <section
          id="toptan-perakende"
          className="border-y border-[#E2E6EC] bg-white"
        >
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="h-full min-h-[300px] overflow-hidden rounded-xl border border-[#E2E6EC] bg-[#EFF2F6]">
                  <ResilientImage
                    src={WHOLESALE_IMAGE.src}
                    alt={WHOLESALE_IMAGE.alt}
                    fallbackTitle="Toptan ve Perakende Tekstil"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="text-xs font-medium text-[#516072]">
                    Toptan ve Perakende Hizmet · Gazipaşa Tekstil
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#16212C] sm:text-4xl [text-wrap:balance]">
                    Tek Çatı Altında Aile Alışverişi ve Kurumsal Toptan Tedarik
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-[#516072]">
                    İster günlük gardırobunuzu yenilemek için mağazamızı ziyaret edin, ister
                    işletmeniz için sezonluk seri tedarik planlayın; kadın giyim, erkek giyim ve
                    tuhafiye gruplarında doğrudan mağaza stoğumuzla hizmet veriyoruz.
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2E6EC] pt-8 sm:grid-cols-2">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#16212C]">
                        01. Perakende Satış
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#516072]">
                        Kadın, erkek giyim ve tuhafiye reyonlarında doğrudan inceleme, kredi ve
                        banka kartı ile ödeme kolaylığı ve tekerlekli sandalyeye uygun otopark
                        erişimi.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#16212C]">
                        02. Toptan Tedarik
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#516072]">
                        Gazipaşa ve çevre bölgelerdeki butik, mağaza ve yerel satıcılar için
                        düzenli beden serileri. Güncel seri ve stok bilgisi için telefonla
                        ulaşabilirsiniz.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E2E6EC] pt-6">
                  <a
                    href={STORE_INFO.phoneHref}
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1B3A5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142C47] whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Toptan Bilgi Al: {STORE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#E2E6EC] bg-white px-5 py-2.5 text-sm font-medium text-[#16212C] transition-colors hover:bg-[#EFF2F6] whitespace-nowrap shrink-0"
                  >
                    <Instagram className="h-4 w-4 text-[#1B3A5C]" aria-hidden="true" />
                    <span>{STORE_INFO.instagramHandle}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#516072]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Contact, Store Information & Interactive Google Map */}
        <section id="iletisim" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#516072]">
              İletişim ve Konum · İstiklal Mahallesi, Gazipaşa
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#16212C] sm:text-4xl [text-wrap:balance]">
              Mağazamızı Ziyaret Edin veya Bize Ulaşın
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#516072]">
              Rasih Kaplan Caddesi No:18 adresindeki mağazamızı haftanın her günü 07:00–18:00
              saatleri arasında ziyaret edebilir, güncel stok bilgisi için telefonla ulaşabilirsiniz.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Contact details column */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E2E6EC] bg-white p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-6">
                {/* Real storefront photo + Address header */}
                <div className="flex flex-col gap-4 border-b border-[#E2E6EC] pb-6 sm:flex-row sm:items-start">
                  <button
                    type="button"
                    onClick={() => setStorefrontPreviewOpen(true)}
                    aria-label="Mağaza cephe fotoğrafını büyüt"
                    className="group relative h-32 w-32 shrink-0 overflow-hidden rounded-lg border border-[#E2E6EC] bg-[#EFF2F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C] sm:h-36 sm:w-36"
                  >
                    <ResilientImage
                      src={STOREFRONT_IMAGE.src}
                      alt={STOREFRONT_IMAGE.alt}
                      fallbackTitle={STORE_INFO.brandName}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#516072]">
                      <MapPin className="h-4 w-4 shrink-0 text-[#1B3A5C]" aria-hidden="true" />
                      <span>Mağaza Cephesi ve Adres</span>
                    </div>
                    <p className="mt-1.5 font-display text-xl font-semibold leading-snug text-[#16212C]">
                      {STORE_INFO.brandName}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[#16212C]">
                      {STORE_INFO.fullAddress}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#E2E6EC] bg-[#F7F8FA] px-3 py-1.5 text-xs font-medium text-[#16212C] transition-colors hover:bg-[#EFF2F6] whitespace-nowrap shrink-0"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#1B3A5C]" aria-hidden="true" />
                            <span>Adres Kopyalandı</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#516072]" aria-hidden="true" />
                            <span>Adresi Kopyala</span>
                          </>
                        )}
                      </button>
                      <a
                        href={STORE_INFO.googleMapsShareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-[#1B3A5C] transition-colors hover:text-[#142C47] whitespace-nowrap shrink-0"
                      >
                        <span>Yol Tarifi Al</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="border-b border-[#E2E6EC] pb-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#516072]">
                    <Phone className="h-4 w-4 text-[#1B3A5C]" aria-hidden="true" />
                    <span>Telefon · {STORE_INFO.ownerName}</span>
                  </div>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="mt-2 inline-block text-xl font-semibold tracking-tight text-[#16212C] tabular-nums transition-colors hover:text-[#1B3A5C]"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </div>

                {/* Working Hours */}
                <div className="border-b border-[#E2E6EC] pb-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#516072]">
                    <Clock className="h-4 w-4 text-[#1B3A5C]" aria-hidden="true" />
                    <span>Çalışma Saatleri</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#16212C] tabular-nums">
                    {STORE_INFO.hoursHeadline}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#516072]">
                    {STORE_INFO.hoursNote}
                  </p>
                </div>

                {/* Payment & Accessibility */}
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5 text-sm text-[#16212C]">
                    <CreditCard
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3A5C]"
                      aria-hidden="true"
                    />
                    <span>{STORE_INFO.paymentInfo}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-[#16212C]">
                    <Accessibility
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3A5C]"
                      aria-hidden="true"
                    />
                    <span>{STORE_INFO.accessibilityInfo}</span>
                  </div>
                </div>
              </div>

              {/* Social & Primary Contact CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E2E6EC] pt-6">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#1B3A5C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142C47] whitespace-nowrap tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Hemen Ara</span>
                </a>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border border-[#E2E6EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#16212C] transition-colors hover:bg-[#EFF2F6] whitespace-nowrap"
                >
                  <Instagram className="h-4 w-4 text-[#1B3A5C]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Maps column */}
            <div className="overflow-hidden rounded-xl border border-[#E2E6EC] bg-white lg:col-span-7">
              <StoreLocationMap />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E2E6EC] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-sm">
              <a
                href="#ust"
                className="font-display text-2xl font-semibold text-[#16212C]"
              >
                {STORE_INFO.brandName}
              </a>
              <p className="mt-2 text-xs leading-relaxed text-[#516072]">
                {STORE_INFO.fullTitle} · {STORE_INFO.fullAddress}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-[#516072]">
              <a href="#kategoriler" className="transition-colors hover:text-[#16212C]">
                Kategoriler
              </a>
              <a href="#toptan-perakende" className="transition-colors hover:text-[#16212C]">
                Toptan &amp; Perakende
              </a>
              <a href="#iletisim" className="transition-colors hover:text-[#16212C]">
                İletişim &amp; Harita
              </a>
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#16212C]"
              >
                Instagram ({STORE_INFO.instagramHandle})
              </a>
              <a
                href={STORE_INFO.googleMapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#16212C]"
              >
                Google Haritalar
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#E2E6EC] pt-6 text-xs text-[#516072] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {STORE_INFO.brandName} · {STORE_INFO.domain}</p>
            <p className="tabular-nums">
              Telefon:{' '}
              <a href={STORE_INFO.phoneHref} className="font-medium text-[#16212C] hover:underline">
                {STORE_INFO.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </footer>

      <CategoryModal category={activeCategory} onClose={() => setActiveCategory(null)} />

      {storefrontPreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gazipaşa Tekstil mağaza fotoğrafı"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16212C]/70 p-4 backdrop-blur-[2px]"
          onClick={() => setStorefrontPreviewOpen(false)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-xl border border-[#E2E6EC] bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E6EC] px-5 py-3.5">
              <div>
                <p className="font-display text-lg font-semibold text-[#16212C]">
                  {STORE_INFO.brandName}
                </p>
                <p className="text-xs text-[#516072]">{STORE_INFO.addressLine}</p>
              </div>
              <button
                type="button"
                onClick={() => setStorefrontPreviewOpen(false)}
                aria-label="Kapat"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E6EC] text-[#516072] transition-colors hover:bg-[#EFF2F6] hover:text-[#16212C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-square w-full bg-[#EFF2F6]">
              <ResilientImage
                src={STOREFRONT_IMAGE.src}
                alt={STOREFRONT_IMAGE.alt}
                fallbackTitle={STORE_INFO.brandName}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#E2E6EC] px-5 py-3.5 text-xs text-[#516072]">
              <span>{STORE_INFO.ownerName}</span>
              <a
                href={STORE_INFO.phoneHref}
                className="font-semibold text-[#1B3A5C] tabular-nums hover:underline"
              >
                {STORE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
