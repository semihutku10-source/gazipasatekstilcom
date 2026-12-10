export type SaleChannel = 'all' | 'retail' | 'wholesale';

export interface ProductCategory {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  summary: string;
  retailNote: string;
  wholesaleNote: string;
  subCategories: string[];
  fabricFocus: string;
  availabilityLabel: string;
}

export const STORE_INFO = {
  brandName: 'Gazipaşa Tekstil',
  fullTitle: 'GAZİPAŞA TEKSTİL (Toptan ve Perakende)',
  ownerName: 'İsmail Utku',
  domain: 'gazipasatekstil.com',
  addressLine: 'İstiklal Mah., Rasih Kaplan Cd. No:18',
  districtCity: '07900 Gazipaşa / Antalya',
  fullAddress: 'İstiklal Mah., Rasih Kaplan Cd. No:18, 07900 Gazipaşa/Antalya',
  phoneDisplay: '0536 387 40 91',
  phoneHref: 'tel:+905363874091',
  hoursHeadline: 'Her Gün · 07:00 – 18:00',
  hoursNote:
    'Haftanın her günü 07:00 – 18:00 saatleri arasında hizmet vermekteyiz. Ziyaret öncesinde telefonla bilgi alabilirsiniz.',
  paymentInfo: 'Kredi ve banka kartı kabul edilmektedir.',
  accessibilityInfo: 'Tekerlekli sandalye erişimine uygun otopark alanı bulunmaktadır.',
  instagramHandle: '@gazipasatekstil',
  instagramUrl: 'https://www.instagram.com/gazipasatekstil/',
  googleMapsShareUrl: 'https://share.google/0YsbgbFapGQUo1nTp',
  placesQuery: 'Gazipaşa Tekstil, İstiklal Mah., Rasih Kaplan Cd. No:18, 07900 Gazipaşa/Antalya',
} as const;

export const STOREFRONT_IMAGE = {
  src: '/assets/aistudio/images__4__b18198b5.jpg',
  alt: 'Gazipaşa Tekstil Toptan ve Perakende Giyim Satış Noktası mağaza dış cephe tabelası — İsmail Utku',
};

export const HERO_IMAGE = {
  src: '/assets/aistudio/3f7dfe5c-8bbd-422c-bd09-abefa61a7938_a07b0001.png',
  alt: 'Gazipaşa Tekstil Toptan ve Perakende Giyim Satış Noktası mağaza girişi ve iç görünümü',
};

export const WHOLESALE_IMAGE = {
  src: '/src/assets/images/wholesale_textile_atelier_1796622997945.jpg',
  alt: 'Gazipaşa Tekstil toptan giyim seri paketleri ve mevsimlik kumaş kartelası',
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'kadin',
    index: '01',
    name: 'Kadın Giyim',
    subtitle: 'Sezonluk elbise, gömlek ve günlük şıklık',
    image: '/src/assets/images/category_kadin_giyim_1796622994729.jpg',
    imageAlt: 'Gazipaşa Tekstil kadın giyim keten elbise, pamuklu gömlek ve triko koleksiyonu',
    summary:
      'Akdeniz iklimine uyumlu nefes alan keten elbiseler, pamuklu gömlekler, tunikler, günlük pantolonlar ve mevsimlik dış giyim seçenekleri.',
    retailNote:
      'Mağazamızda beden ve kalıp deneme imkânıyla tek parça veya kombin alışverişi.',
    wholesaleNote:
      'Butik ve yerel mağazalar için tam beden serili, güncel sezon kadın giyim paketleri.',
    subCategories: [
      'Keten & Pamuklu Elbiseler',
      'Gömlek, Bluz ve Tunikler',
      'Günlük Pantolon & Etek',
      'Triko, Hırka ve Mevsimlik Ceket',
      'Ev ve Rahat Giyim Grupları',
    ],
    fabricFocus: 'Doğal pamuk, viskon ve keten karışımlı nefes alan dokular',
    availabilityLabel: 'Toptan & Perakende',
  },
  {
    id: 'erkek',
    index: '02',
    name: 'Erkek Giyim',
    subtitle: 'Klasik, smart-casual ve günlük temel parçalar',
    image: '/src/assets/images/category_erkek_giyim_1796622995887.jpg',
    imageAlt: 'Gazipaşa Tekstil erkek giyim poplin gömlek, chino pantolon ve polo yaka koleksiyonu',
    summary:
      'Poplin ve keten gömlekler, rahat kesim chino ve denim pantolonlar, polo yaka tişörtler ve dört mevsim kullanılabilir temel parçalar.',
    retailNote:
      'Günlük kullanım ve iş hayatına uygun geniş beden aralığında bireysel alışveriş.',
    wholesaleNote:
      'Erkek giyim mağazaları ve sezonluk satış noktaları için düzenli stoklu seri tedarik.',
    subCategories: [
      'Poplin & Keten Gömlekler',
      'Chino, Kanvas ve Denim Pantolon',
      'Polo Yaka & Penye Tişörtler',
      'Triko Kazak ve Hafif Ceketler',
      'Günlük Eşofman & Şort Grupları',
    ],
    fabricFocus: 'Yüksek gramajlı penye pamuk, poplin ve esnek dokuma kumaşlar',
    availabilityLabel: 'Toptan & Perakende',
  },
  {
    id: 'cocuk',
    index: '03',
    name: 'Çocuk Giyim',
    subtitle: 'Yumuşak dokulu, hareket özgürlüğü sunan tasarımlar',
    image: '/src/assets/images/category_cocuk_giyim_1796622997104.jpg',
    imageAlt: 'Gazipaşa Tekstil çocuk giyim pamuklu penye üstler, kot salopet ve hırka koleksiyonu',
    summary:
      'Çocukların hassas cildine uygun pamuklu penyeler, okul ve oyun günlerine dayanıklı alt-üst takımlar, elbiseler, salopetler ve hırkalar.',
    retailNote:
      'Farklı yaş grupları için her mevsim yenilenen, uygun fiyatlı aile alışverişi.',
    wholesaleNote:
      'Yaş serilerine göre hazırlanmış, hızlı sirkülasyonlu çocuk giyim toptan paketleri.',
    subCategories: [
      'Pamuklu Tişört & Sweatshirt',
      'Alt-Üst Günlük Takımlar',
      'Kız Çocuk Elbise & Etek',
      'Denim Pantolon ve Salopetler',
      'Mevsimlik Hırka & Mont Grupları',
    ],
    fabricFocus: 'Cilt dostu pamuklu örme ve dayanıklı günlük dokumalar',
    availabilityLabel: 'Toptan & Perakende',
  },
];
