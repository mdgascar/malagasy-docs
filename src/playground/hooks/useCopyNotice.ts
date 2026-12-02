/** Copies the page link and reports it for a moment, so the Share button can say "copied". */
import { useCallback, useState } from 'react';

const COPIED_NOTICE_MS = 2000;

function ignoreRefusal(): void {}

export function useCopyNotice(): { readonly copied: boolean; readonly copyLink: () => void } {
  const [copied, setCopied] = useState(false);
  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(location.href).then(() => {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, COPIED_NOTICE_MS);
    }, ignoreRefusal);
  }, []);
  return { copied, copyLink };
}
