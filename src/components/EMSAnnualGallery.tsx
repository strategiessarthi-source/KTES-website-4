import { useEffect, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Layers,
  Search,
  Sparkles,
  X,
  ZoomIn
} from 'lucide-react';

export type EMSCategory = 'all' | 'ems_annual';

export interface EMSPhotoItem {
  id: string;
  filename: string;
  category: 'ems_annual';
  badgeMr: string;
  badgeEn: string;
  titleMr: string;
  titleEn: string;
  descMr: string;
  descEn: string;
  tags: string[];
  imageUrl?: string;
}

// Bundles images placed in `src/assets/images/EMS Annual/` cleanly with Vite
// (supports spaces in the folder name and avoids broken image URLs in production builds).
// Once `src/assets/images/EMS Annual/prize.jpeg` (or .jpg / .png) is uploaded, it loads automatically.
const emsAnnualModules = import.meta.glob<string>(
  '../assets/images/EMS Annual/*.{jpeg,jpg,png,webp,gif,JPEG,JPG,PNG,WEBP,GIF}',
  { eager: true, import: 'default' }
);

const findBundledImage = (targetFilenames: string[]): string | undefined => {
  const lowerTargets = targetFilenames.map((name) => name.toLowerCase());
  for (const target of lowerTargets) {
    const match = Object.entries(emsAnnualModules).find(([filePath]) => {
      const file = filePath.split('/').pop()?.toLowerCase();
      return file === target;
    });
    if (match?.[1]) return match[1];
  }
  return undefined;
};

// Editable EMS Annual Function gallery metadata
const INITIAL_EMS_PHOTOS: EMSPhotoItem[] = [
  {
    id: 'ems-annual-prize-1',
    filename: 'prize.jpeg',
    category: 'ems_annual',
    badgeMr: 'वार्षिक स्नेहसंमेलन',
    badgeEn: 'EMS Annual',
    titleMr: 'बक्षीस वितरण समारंभ (EMS)',
    titleEn: 'Annual Prize Distribution (EMS)',
    descMr: 'इंग्रजी माध्यम शाळेच्या वार्षिक स्नेहसंमेलनात गुणवंत विद्यार्थ्यांना मान्यवरांच्या हस्ते पारितोषिक वितरण.',
    descEn: 'Meritorious students of the English Medium School receiving awards during the Annual Gathering prize distribution ceremony.',
    tags: [
      'ems',
      'annual',
      'prize',
      'distribution',
      'award',
      'gathering',
      'cultural',
      'बक्षीस',
      'वितरण',
      'वार्षिक',
      'स्नेहसंमेलन',
      'समारंभ'
    ],
    imageUrl: findBundledImage(['prize.jpeg', 'prize.jpg', 'prize.png'])
  }
];

export default function EMSAnnualGallery() {
  const [photos] = useState<EMSPhotoItem[]>(INITIAL_EMS_PHOTOS);
  const [selectedCategory, setSelectedCategory] = useState<EMSCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const categoryFilters = [
    {
      id: 'all' as const,
      labelMr: 'सर्व छायाचित्रे',
      labelEn: 'All Photos',
      icon: Layers,
      count: photos.length
    },
    {
      id: 'ems_annual' as const,
      labelMr: 'वार्षिक स्नेहसंमेलन',
      labelEn: 'EMS Annual',
      icon: Sparkles,
      count: photos.filter((p) => p.category === 'ems_annual').length
    }
  ];

  const filteredPhotos = photos.filter((photo) => {
    const matchesCategory = selectedCategory === 'all' || photo.category === selectedCategory;
    if (!matchesCategory) return false;

    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;

    return (
      photo.titleMr.toLowerCase().includes(q) ||
      photo.titleEn.toLowerCase().includes(q) ||
      photo.descMr.toLowerCase().includes(q) ||
      photo.descEn.toLowerCase().includes(q) ||
      photo.badgeMr.toLowerCase().includes(q) ||
      photo.badgeEn.toLowerCase().includes(q) ||
      photo.filename.toLowerCase().includes(q) ||
      photo.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });

  const hasMultipleSlides = filteredPhotos.length > 1;

  const handleOpenLightbox = (index: number) => {
    setLightboxIdx(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIdx(null);
  };

  const handlePrev = () => {
    if (lightboxIdx !== null && hasMultipleSlides) {
      setLightboxIdx((prev) => (prev === 0 ? filteredPhotos.length - 1 : prev! - 1));
    }
  };

  const handleNext = () => {
    if (lightboxIdx !== null && hasMultipleSlides) {
      setLightboxIdx((prev) => (prev === filteredPhotos.length - 1 ? 0 : prev! + 1));
    }
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowLeft' && hasMultipleSlides) handlePrev();
      if (e.key === 'ArrowRight' && hasMultipleSlides) handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  useEffect(() => {
    if (lightboxIdx !== null && lightboxIdx >= filteredPhotos.length) {
      setLightboxIdx(null);
    }
  }, [filteredPhotos.length, lightboxIdx]);

  return (
    <div
      id="ems-annual-gallery"
      className="space-y-8 text-slate-100 rounded-3xl p-4 sm:p-6 lg:p-8"
      style={{ backgroundColor: '#0a0e1a' }}
    >
      {/* Gallery Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className="px-3 py-1 rounded-full text-slate-950 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md"
              style={{ backgroundColor: '#ffc107' }}
            >
              <Camera className="w-3.5 h-3.5 text-slate-950" />
              EMS Annual Archive
            </span>
            <span className="text-xs text-amber-300/80 font-mono bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
              {photos.length} Total {photos.length === 1 ? 'Slot' : 'Slots'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
            <span className="block text-amber-400 font-sans text-xl sm:text-2xl font-bold">
              ३) EMS - वार्षिक स्नेहसंमेलन छायाचित्र दालन
            </span>
            <span className="block text-slate-100 text-lg sm:text-xl font-semibold mt-0.5">
              English Medium School (EMS) - Annual Function Gallery
            </span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
            इंग्रजी माध्यम शाळेतील वार्षिक स्नेहसंमेलन, बक्षीस वितरण समारंभ व सांस्कृतिक क्षणांचे अधिकृत छायाचित्र दालन.
          </p>
        </div>

        {/* Real-time Search Box */}
        <div className="relative w-full md:w-80 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search gallery / छायाचित्र शोधा..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none transition-all shadow-inner"
            style={{
              backgroundColor: '#1e293b',
              border: '1px solid rgba(255, 193, 7, 0.3)'
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs cursor-pointer"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {categoryFilters.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`p-4 rounded-2xl text-left transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                isSelected ? 'shadow-xl ring-2' : 'hover:bg-opacity-80'
              }`}
              style={{
                backgroundColor: isSelected ? '#1e293b' : 'rgba(30, 41, 59, 0.55)',
                borderColor: isSelected ? '#ffc107' : 'rgba(255, 255, 255, 0.1)',
                borderWidth: '1px',
                borderStyle: 'solid',
                outline: 'none',
                boxShadow: isSelected ? '0 8px 24px rgba(255, 193, 7, 0.15)' : undefined
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: isSelected ? '#ffc107' : 'rgba(255, 255, 255, 0.08)',
                    color: isSelected ? '#0a0e1a' : '#ffc107'
                  }}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className="text-xs font-mono font-black px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: isSelected ? '#ffc107' : 'rgba(255, 255, 255, 0.1)',
                    color: isSelected ? '#0a0e1a' : '#ffc107'
                  }}
                >
                  {cat.count}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-amber-300 font-sans leading-snug">
                  {cat.labelMr}
                </h4>
                <p className="text-[11px] text-slate-300 font-medium leading-snug mt-0.5">
                  {cat.labelEn}
                </p>
              </div>

              {isSelected && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-1"
                  style={{ backgroundColor: '#ffc107' }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Gallery Photos Count & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400 font-sans">
        <div>
          <span>दर्शविलेली छायाचित्रे: </span>
          <strong style={{ color: '#ffc107' }}>{filteredPhotos.length}</strong> / {photos.length}
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#ffc107' }}></span>
            <span>अधिकृत वर्गवारी</span>
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <span>द्वैभाषिक मथळे (Marathi / English)</span>
          </span>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhotos.length === 0 ? (
          <div
            className="col-span-full py-16 text-center text-slate-400 font-sans"
            style={{ backgroundColor: '#1e293b', borderRadius: '1.5rem' }}
          >
            <ImageIcon className="w-10 h-10 mx-auto mb-3 text-slate-500" />
            <p className="text-sm font-semibold text-slate-200">कोणतीही छायाचित्रे सापडली नाहीत.</p>
            <p className="text-xs text-slate-400 mt-1">No matching photos found in this category.</p>
          </div>
        ) : (
          filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              id={`ems-foto-${photo.id}`}
              onClick={() => handleOpenLightbox(index)}
              className="group rounded-2xl overflow-hidden transition-all duration-300 flex flex-col cursor-pointer border hover:-translate-y-1"
              style={{
                backgroundColor: '#151d2e',
                borderColor: 'rgba(255, 255, 255, 0.08)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25)'
              }}
            >
              {/* Consistent aspect-ratio rectangular image container */}
              <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-slate-950 flex items-center justify-center">
                {photo.imageUrl ? (
                  <img
                    src={photo.imageUrl}
                    alt={`${photo.titleMr} | ${photo.titleEn}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900/60 group-hover:bg-slate-900/90 transition-colors p-4 text-center">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-amber-400/30 group-hover:bg-amber-400/10 transition-colors mb-2">
                      <ImageIcon className="w-6 h-6 text-slate-500 group-hover:text-amber-400 transition-colors" />
                    </div>
                    <span className="text-xs font-medium text-slate-300 font-sans">
                      छायाचित्र लवकरच उपलब्ध होईल
                    </span>
                    <span className="text-[11px] text-slate-400 mt-0.5">
                      Image pending upload
                    </span>
                  </div>
                )}

                <div
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black tracking-wide text-slate-950 shadow-md z-10"
                  style={{ backgroundColor: '#ffc107' }}
                >
                  {photo.badgeMr} / {photo.badgeEn}
                </div>

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ZoomIn className="h-9 w-9 text-amber-300" />
                </div>
              </div>

              {/* Bilingual Card Metadata */}
              <div className="p-4 bg-slate-900/40 group-hover:bg-slate-900/70 transition-colors space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-amber-300 transition-colors leading-snug">
                    <span className="block font-sans text-amber-300">{photo.titleMr}</span>
                    <span className="block text-slate-100 text-xs font-medium mt-0.5">
                      {photo.titleEn}
                    </span>
                  </h3>
                </div>
                <div className="space-y-1 text-[11px] leading-relaxed border-t border-white/10 pt-2">
                  <p className="text-slate-300 font-sans">{photo.descMr}</p>
                  <p className="text-slate-400">{photo.descEn}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Lightbox Modal (arrows & dot indicators automatically hidden when only 1 image) */}
      {lightboxIdx !== null && filteredPhotos[lightboxIdx] && (
        <div
          id="ems-lightbox-modal"
          onClick={handleCloseLightbox}
          className="fixed inset-0 z-50 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 text-white animate-fadeIn"
          style={{ backgroundColor: 'rgba(10, 14, 26, 0.96)' }}
        >
          {/* Top Bar */}
          <div
            className="flex justify-between items-center z-10 border-b border-white/10 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-0.5">
              <span className="font-mono text-xs text-amber-300">
                Photo {lightboxIdx + 1} of {filteredPhotos.length} | Category:{' '}
                <strong className="uppercase">{filteredPhotos[lightboxIdx].badgeEn}</strong>
              </span>
              <p className="text-xs text-slate-300 font-sans font-medium">
                {filteredPhotos[lightboxIdx].titleMr}
              </p>
            </div>

            <button
              onClick={handleCloseLightbox}
              className="p-2 border border-white/20 bg-white/5 hover:bg-white/15 rounded-full transition-colors cursor-pointer text-white hover:text-amber-400"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Core Image Display */}
          <div
            className="flex-1 flex items-center justify-between relative max-w-5xl mx-auto w-full py-4"
            onClick={(e) => e.stopPropagation()}
          >
            {hasMultipleSlides && (
              <button
                onClick={handlePrev}
                className="p-3 border border-white/20 bg-slate-900/80 hover:bg-amber-400 hover:text-slate-950 rounded-full transition-all cursor-pointer z-10 shadow-xl"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <div className="flex-1 flex flex-col items-center justify-center px-4 max-h-[60vh] w-full gap-3">
              {filteredPhotos[lightboxIdx].imageUrl ? (
                <img
                  src={filteredPhotos[lightboxIdx].imageUrl}
                  alt={`${filteredPhotos[lightboxIdx].titleMr} | ${filteredPhotos[lightboxIdx].titleEn}`}
                  className="max-h-[58vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/15"
                />
              ) : (
                <div
                  className="max-h-[55vh] w-full max-w-xl h-80 rounded-2xl flex flex-col items-center justify-center p-8 text-center shadow-2xl border"
                  style={{
                    backgroundColor: '#151d2e',
                    borderColor: 'rgba(255, 255, 255, 0.1)'
                  }}
                >
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 bg-white/5 border border-white/10">
                    <ImageIcon className="w-8 h-8 text-slate-400" />
                  </div>
                  <span className="text-lg font-bold text-amber-300 font-sans">
                    {filteredPhotos[lightboxIdx].titleMr}
                  </span>
                  <span className="text-sm font-medium text-slate-300 mt-1">
                    {filteredPhotos[lightboxIdx].titleEn}
                  </span>
                  <span className="text-xs text-slate-400 mt-3">
                    छायाचित्र लवकरच उपलब्ध होईल / Image pending upload
                  </span>
                </div>
              )}

              {hasMultipleSlides && (
                <div className="flex items-center justify-center gap-2 pt-1">
                  {filteredPhotos.map((p, idx) => (
                    <button
                      key={p.id}
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={`Go to photo ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === lightboxIdx ? 'w-6 bg-amber-400' : 'w-2 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {hasMultipleSlides && (
              <button
                onClick={handleNext}
                className="p-3 border border-white/20 bg-slate-900/80 hover:bg-amber-400 hover:text-slate-950 rounded-full transition-all cursor-pointer z-10 shadow-xl"
                aria-label="Next photo"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          {/* Bottom Dual Language Description Panel */}
          <div
            className="max-w-4xl mx-auto w-full p-5 rounded-2xl border border-white/10 z-10 shadow-2xl"
            style={{ backgroundColor: '#1e293b' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-3 mb-3">
              <div>
                <h4 className="text-lg font-bold text-amber-300 font-sans">
                  {filteredPhotos[lightboxIdx].titleMr}
                </h4>
                <h5 className="text-sm font-semibold text-white">
                  {filteredPhotos[lightboxIdx].titleEn}
                </h5>
              </div>
              <div
                className="px-3 py-1 rounded-full text-xs font-bold text-slate-950 shrink-0"
                style={{ backgroundColor: '#ffc107' }}
              >
                {filteredPhotos[lightboxIdx].badgeMr} / {filteredPhotos[lightboxIdx].badgeEn}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-amber-400 font-bold block mb-1">मराठी वर्णन:</span>
                <p className="text-slate-200 leading-relaxed">
                  {filteredPhotos[lightboxIdx].descMr}
                </p>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-amber-400 font-bold block mb-1">English Description:</span>
                <p className="text-slate-300 leading-relaxed">
                  {filteredPhotos[lightboxIdx].descEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
