/** Follows the docs' theme: Starlight sets data-theme on <html>. */
import { useEffect, useState } from 'react';

const isDarkTheme = () => document.documentElement.dataset['theme'] === 'dark';

export function useDarkMode(): boolean {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(isDarkTheme());
    const observer = new MutationObserver(() => {
      setDark(isDarkTheme());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => {
      observer.disconnect();
    };
  }, []);
  return dark;
}
