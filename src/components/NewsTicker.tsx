import { Megaphone, ExternalLink } from 'lucide-react';

interface NewsTickerProps {
  onNavigate?: (tab: string) => void;
}

export default function NewsTicker({ onNavigate }: NewsTickerProps) {
  const newsList = [
    {
      id: 'alumni-reg',
      badge: 'नवीन / NEW',
      marathi: "माजी विद्यार्थी संघ - सभासद नोंदणी' सुरू झाली असून, विद्यार्थी पोर्टल पेजवर (Students Portal Page) लिंक उपलब्ध आहे!",
      english: "Alumni Association - Member Registration' is now live; check the Students Portal Page to register!",
      targetTab: 'portal'
    },
    {
      id: 'cbse-school',
      badge: 'घोषणा / ANNOUNCEMENT',
      marathi: "न्यू इंग्लिश मिडीयम स्कूल (सी.बी.एस.ई. संलग्न) लवकरच सुरू होत आहे!",
      english: "New English Medium School (CBSE Affiliated) opening soon!",
      targetTab: 'admission'
    }
  ];

  const handleItemClick = (targetTab?: string) => {
    if (targetTab && onNavigate) {
      onNavigate(targetTab);
    }
  };

  const renderNewsSegment = (prefix: string) => (
    <div className="flex items-center space-x-8">
      {newsList.map((item, idx) => (
        <div
          key={`${prefix}-${item.id}-${idx}`}
          onClick={() => handleItemClick(item.targetTab)}
          className={`flex items-center space-x-3 transition-colors ${
            item.targetTab && onNavigate ? 'cursor-pointer hover:text-white group/item' : ''
          }`}
          title={item.targetTab ? 'Click to open Students Portal' : undefined}
        >
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/40 shrink-0">
            {item.badge}
          </span>
          <span className="text-amber-200 font-medium font-sans">
            {item.marathi}
          </span>
          <span className="text-red-400/80 font-bold text-xs">|</span>
          <span className="text-amber-300 font-semibold tracking-wide">
            {item.english}
          </span>
          {item.targetTab && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-300 bg-amber-400/15 hover:bg-amber-400/30 px-2 py-0.5 rounded-md border border-amber-400/30 transition-colors ml-1 shadow-sm">
              <span>नोंदणी लिंक</span>
              <ExternalLink className="h-3 w-3" />
            </span>
          )}
          <span className="text-red-400/70 font-bold text-xs pl-3">✦</span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      id="breaking-news-ticker"
      className="w-full bg-slate-950/95 backdrop-blur-md border-y border-red-500/30 text-slate-100 flex items-center overflow-hidden shadow-md select-none group"
    >
      {/* High contrast Accent Badge */}
      <div
        id="ticker-badge"
        className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white font-black text-[11px] sm:text-xs px-3 sm:px-4 py-1.5 uppercase flex items-center space-x-2 shrink-0 z-20 shadow-md tracking-wider border-r border-red-400/30"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-400"></span>
        </span>
        <Megaphone className="h-3.5 w-3.5 text-yellow-300" />
        <span className="hidden xs:inline sm:inline">LATEST NEWS / महत्त्वाची बातमी</span>
        <span className="xs:hidden sm:hidden">NEWS</span>
      </div>

      {/* Continuous marquee-scrolling text loop */}
      <div className="overflow-hidden flex-1 relative flex items-center py-1.5 bg-red-950/30 text-amber-200 text-xs sm:text-sm font-semibold tracking-wide">
        <div
          className="animate-marquee flex whitespace-nowrap items-center space-x-8 group-hover:[animation-play-state:paused]"
          style={{ animationDuration: '40s' }}
        >
          {renderNewsSegment('primary')}
          <div aria-hidden="true" className="flex items-center space-x-8">
            {renderNewsSegment('secondary')}
          </div>
        </div>
      </div>
    </div>
  );
}
