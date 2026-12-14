interface CarouselControlsProps {
  total: number;
  activeIndex: number;
  onDot: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  dotLabel?: (index: number) => string;
  prevLabel?: string;
  nextLabel?: string;
  className?: string;
  tone?: 'light' | 'dark';
}

export function CarouselControls({
  total,
  activeIndex,
  onDot,
  onPrev,
  onNext,
  dotLabel = (index) => `Vai alla slide ${index + 1}`,
  prevLabel = 'Precedente',
  nextLabel = 'Successivo',
  className = '',
  tone = 'light',
}: CarouselControlsProps) {
  const isDark = tone === 'dark';

  return (
    <div className={`flex items-center justify-between mt-7 px-2 ${className}`}>
      <div className="flex items-center gap-2">
        {Array.from({ length: total }, (_, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onDot(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? isDark
                    ? 'w-6 bg-white'
                    : 'w-6 bg-[#031c42]'
                  : isDark
                    ? 'w-2.5 bg-white/35 hover:bg-white/70'
                    : 'w-2.5 bg-[#c5c6cf] hover:bg-[#75777f]'
              }`}
              aria-label={dotLabel(idx)}
            />
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onPrev}
          className={`w-10 h-10 rounded-full shadow-sm flex items-center justify-center active:scale-95 transition-all cursor-pointer focus:outline-none ${
            isDark
              ? 'bg-white/10 border border-white/40 text-white hover:bg-white/20'
              : 'bg-white border border-[#c5c6cf]/80 text-[#031c42] hover:bg-gray-50'
          }`}
          aria-label={prevLabel}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={onNext}
          className={`w-10 h-10 rounded-full shadow-sm flex items-center justify-center active:scale-95 transition-all cursor-pointer focus:outline-none ${
            isDark
              ? 'bg-white/10 border border-white/40 text-white hover:bg-white/20'
              : 'bg-white border border-[#c5c6cf]/80 text-[#031c42] hover:bg-gray-50'
          }`}
          aria-label={nextLabel}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
