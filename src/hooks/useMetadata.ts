import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
export function useMetadata(title: string, description: string) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = `${title} — The Swastika Universe`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    const origin = import.meta.env.VITE_SITE_URL as string | undefined;
    if (origin) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.append(canonical);
      }
      canonical.setAttribute('href', `${origin.replace(/\/$/, '')}${pathname}`);
    }
  }, [title, description, pathname]);
}
