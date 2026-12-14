import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';

interface UseInfiniteCarouselOptions {
  total: number;
  desktopMinWidth?: number;
}

export function useInfiniteCarousel({ total, desktopMinWidth = 1024 }: UseInfiniteCarouselOptions) {
  const initialIndex = total;
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= desktopMinWidth);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [desktopMinWidth]);

  const handleTransitionEnd = () => {
    if (currentIndex >= total * 2) {
      setIsTransitioning(false);
      setCurrentIndex((prev) => prev - total);
    } else if (currentIndex < total) {
      setIsTransitioning(false);
      setCurrentIndex((prev) => prev + total);
    }
  };

  useEffect(() => {
    if (!isTransitioning) {
      const raf = requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isTransitioning]);

  const handlePrev = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  const handleNext = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const handleDotClick = (targetOriginalIndex: number) => {
    setIsTransitioning(true);
    const currentActiveStep = ((currentIndex % total) + total) % total;
    const diff = targetOriginalIndex - currentActiveStep;
    setCurrentIndex((prev) => prev + diff);
  };

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 45) {
      handleNext();
    } else if (distance < -45) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const activeOriginalIndex = ((currentIndex % total) + total) % total;

  return {
    currentIndex,
    isTransitioning,
    isDesktop,
    handlePrev,
    handleNext,
    handleDotClick,
    handleTransitionEnd,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    activeOriginalIndex,
  };
}
