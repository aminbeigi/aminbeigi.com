import { useEffect, useState } from 'react';

export interface TStep {
  name: string;
  end?: number; // ms since the visit started
}

export interface TPageLoad {
  steps: TStep[];
  firstPaint?: number; // ms since the visit started
}

// Each step starts where the previous one ended
const PENDING_STEPS: TStep[] = [
  { name: 'Connect' },
  { name: 'Server response' },
  { name: 'Load scripts' },
  { name: 'First paint' },
];

// This line runs once the scripts have downloaded, before anything is drawn
const scriptsLoadedAt = performance.now();

// A background tab only paints once it is opened, so its paint time would
// include however long it sat there
const canMeasurePaint =
  !document.hidden &&
  typeof PerformanceObserver !== 'undefined' &&
  PerformanceObserver.supportedEntryTypes?.includes('paint');

function getNavigation() {
  const [entry] = performance.getEntriesByType(
    'navigation'
  ) as PerformanceNavigationTiming[];
  return entry as PerformanceNavigationTiming | undefined;
}

function getPageLoad(firstPaint?: number): TPageLoad {
  const entry = getNavigation();
  if (!entry) {
    return { steps: PENDING_STEPS };
  }

  const steps: TStep[] = [
    { name: 'Connect', end: entry.requestStart },
    { name: 'Server response', end: entry.responseStart },
    { name: 'Load scripts', end: scriptsLoadedAt },
  ];
  if (firstPaint !== undefined) {
    steps.push({ name: 'First paint', end: firstPaint });
  }
  return { steps, firstPaint };
}

// How long each step of loading this page took for the visitor
export function usePageLoad(): TPageLoad {
  const [pageLoad, setPageLoad] = useState<TPageLoad>({ steps: PENDING_STEPS });

  useEffect(() => {
    let observer: PerformanceObserver | undefined;

    const read = () => {
      if (!canMeasurePaint) {
        setPageLoad(getPageLoad());
        return;
      }
      observer = new PerformanceObserver((list) => {
        const [paint] = list.getEntriesByName('first-contentful-paint');
        if (paint) {
          setPageLoad(getPageLoad(paint.startTime));
        }
      });
      observer.observe({ type: 'paint', buffered: true });
    };

    if (document.readyState === 'complete') {
      read();
    } else {
      window.addEventListener('load', read);
    }

    return () => {
      window.removeEventListener('load', read);
      observer?.disconnect();
    };
  }, []);

  return pageLoad;
}
