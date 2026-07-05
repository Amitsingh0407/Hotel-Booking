import { useEffect, useState } from 'react';

/** Returns true once the page has been scrolled past `threshold` pixels. */
export default function useScrollPosition(threshold = 400) {
  const [isPast, setIsPast] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsPast(window.scrollY > threshold);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isPast;
}
