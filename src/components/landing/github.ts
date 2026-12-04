/** The organisation's activity, written by scripts/sync-github.ts at build time. */
import saved from '../../generated/github.json';

type FeedKind = 'commit' | 'pull' | 'issue' | 'release';

export interface FeedItem {
  readonly kind: FeedKind;
  readonly repo: string;
  readonly title: string;
  readonly url: string;
  readonly author: string;
  readonly avatar: string;
  readonly date: string;
  readonly number: number | null;
  readonly state: string;
}

interface Contributor {
  readonly login: string;
  readonly avatar: string;
  readonly url: string;
  readonly contributions: number;
}

interface Totals {
  readonly repositories: number;
  readonly stars: number;
  readonly forks: number;
  readonly commits: number;
  readonly mergedPulls: number;
  readonly openPulls: number;
  readonly openIssues: number;
  readonly contributors: number;
}

interface Activity {
  readonly totals: Totals | null;
  readonly contributors: readonly Contributor[];
  readonly feed: readonly FeedItem[];
}

export const activity = saved as Activity;
export const ORGANISATION_URL = 'https://github.com/mdgascar';
