import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    umami?: {
      track: (
        payload?:
          | string
          | Record<string, unknown>
          | ((props: Record<string, unknown>) => Record<string, unknown>),
        data?: Record<string, string | number | boolean>
      ) => void;
    };
  }
}

const PROD_HOST = 'alejandro11r.github.io';
const BASE_PATH = '/saberpro-open';

export function trackEvent(
  eventName: string,
  data?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || window.location.hostname !== PROD_HOST) {
    return;
  }
  if (typeof window.umami?.track !== 'function') {
    return;
  }
  try {
    if (data) {
      window.umami.track(eventName, data);
    } else {
      window.umami.track(eventName);
    }
  } catch {
    // Ignorar fallos de analítica o bloqueadores sin afectar la app
  }
}

export function buildSafeAnalyticsPath(pathname: string): string {
  const withoutQuery = pathname.split(/[?#]/)[0] || '/';
  const normalized = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  if (normalized === '/') {
    return `${BASE_PATH}/`;
  }
  return `${BASE_PATH}${normalized}`;
}

export function AnalyticsTracker() {
  const location = useLocation();
  const lastSentPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hostname !== PROD_HOST) {
      return;
    }

    const path = buildSafeAnalyticsPath(location.pathname);

    const send = () => {
      if (lastSentPathRef.current === path) return;
      if (typeof window.umami?.track !== 'function') return;
      try {
        lastSentPathRef.current = path;
        window.umami.track((props) => ({ ...props, url: path }));
      } catch {
        // Ignorar fallos de analítica o bloqueadores sin afectar la app
      }
    };

    if (typeof window.umami?.track === 'function') {
      send();
      return;
    }

    const script = document.getElementById('umami-analytics');
    if (!script) return;

    const onLoad = () => send();
    script.addEventListener('load', onLoad, { once: true });
    return () => {
      script.removeEventListener('load', onLoad);
    };
  }, [location.pathname]);

  return null;
}
