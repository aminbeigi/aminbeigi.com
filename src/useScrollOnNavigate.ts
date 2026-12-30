import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Following a link opens the page at the top. Going back or forward returns to
// where the visitor was.
export function useScrollOnNavigate() {
  const { key } = useLocation();
  const isLinkClick = useNavigationType() !== 'POP';
  const positions = useRef(new Map<string, number>());

  // Browsers restore the position before React has drawn the page, so it is
  // done here instead. They still handle reloads, where the page starts fresh.
  useEffect(() => {
    const letBrowserRestore = () => {
      window.history.scrollRestoration = 'auto';
    };
    window.history.scrollRestoration = 'manual';
    window.addEventListener('pagehide', letBrowserRestore);
    return () => {
      window.removeEventListener('pagehide', letBrowserRestore);
      letBrowserRestore();
    };
  }, []);

  useLayoutEffect(() => {
    const saved = positions.current;
    const position = isLinkClick ? 0 : saved.get(key);
    if (position !== undefined) {
      window.scrollTo(0, position);
    }

    const savePosition = () => saved.set(key, window.scrollY);
    savePosition();
    window.addEventListener('scroll', savePosition, { passive: true });
    return () => window.removeEventListener('scroll', savePosition);
    // key changes on every navigation, even to the current page
  }, [key, isLinkClick]);
}
