import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scrolls the viewport back to top on every route change for a native feel. */
export default function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [pathname]);

  return null;
}
