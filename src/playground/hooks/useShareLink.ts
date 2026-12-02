/**
 * Applies the code of a share link after hydration: the prerendered HTML always shows the
 * starter, and React does not patch a <select> value that differs at hydration. Only a link
 * whose language can run here is applied.
 */
import { useEffect } from 'react';
import { fromHash, type Snapshot } from '../share.ts';

export function useShareLink(apply: (shared: Snapshot) => void): void {
  useEffect(() => {
    const shared = fromHash(location.hash);
    if (shared !== undefined) apply(shared);
  }, [apply]);
}
