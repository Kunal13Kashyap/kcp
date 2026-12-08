import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  usePageMeta(pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}
