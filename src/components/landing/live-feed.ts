/**
 * Turns GitHub's public API answers into what the community block shows, in the browser, so the
 * block stays current without a new release of the docs. Only public, unauthenticated calls.
 */
import type { FeedItem } from './github.ts';

const API = 'https://api.github.com';
const ORGANISATION = 'mdgascar';
const REPOSITORY_PREFIX = 'malagasy-';
export const CACHE_KEY = 'mg-community-live';
export const CACHE_MILLISECONDS = 15 * 60 * 1000;
const EVENTS_PER_PAGE = 50;
const FEED_LENGTH = 8;

interface ApiUser {
  login: string;
  avatar_url: string;
}
interface ApiEvent {
  type: string;
  actor: ApiUser;
  repo: { name: string };
  created_at: string;
  payload: {
    action?: string;
    pull_request?: { title: string; html_url: string; number: number; merged?: boolean };
    issue?: { title: string; html_url: string; number: number };
    release?: { name: string | null; tag_name: string; html_url: string };
  };
}
interface ApiRepository {
  name: string;
  stargazers_count: number;
}
interface ApiSearch {
  total_count: number;
}

interface LiveStats {
  readonly repositories: number;
  readonly stars: number;
  readonly merged: number;
  readonly issues: number;
}

export interface LiveActivity {
  readonly stats: LiveStats;
  readonly feed: readonly FeedItem[];
}

function shortName(fullName: string): string {
  return fullName.slice(fullName.indexOf('/') + 1);
}

function itemOf(event: ApiEvent, fields: Partial<FeedItem>): FeedItem {
  return {
    kind: 'pull',
    repo: shortName(event.repo.name),
    title: '',
    url: '',
    author: event.actor.login,
    avatar: event.actor.avatar_url,
    date: event.created_at,
    number: null,
    state: '',
    ...fields,
  };
}

function pullItem(event: ApiEvent): FeedItem | null {
  const pull = event.payload.pull_request;
  if (pull === undefined) return null;
  const closed = event.payload.action === 'closed';
  if (event.payload.action !== 'opened' && !closed) return null;
  const state = closed ? (pull.merged === true ? 'merged' : 'closed') : 'open';
  return itemOf(event, {
    kind: 'pull',
    title: pull.title,
    url: pull.html_url,
    number: pull.number,
    state,
  });
}

function issueItem(event: ApiEvent): FeedItem | null {
  const issue = event.payload.issue;
  const action = event.payload.action;
  if (issue === undefined || (action !== 'opened' && action !== 'closed')) return null;
  return itemOf(event, {
    kind: 'issue',
    title: issue.title,
    url: issue.html_url,
    number: issue.number,
    state: action === 'opened' ? 'open' : 'closed',
  });
}

function releaseItem(event: ApiEvent): FeedItem | null {
  const release = event.payload.release;
  if (release === undefined || event.payload.action !== 'published') return null;
  return itemOf(event, {
    kind: 'release',
    title: release.name ?? release.tag_name,
    url: release.html_url,
  });
}

const MAKERS: Record<string, (event: ApiEvent) => FeedItem | null> = {
  PullRequestEvent: pullItem,
  IssuesEvent: issueItem,
  ReleaseEvent: releaseItem,
};

function feedFromEvents(events: readonly ApiEvent[]): FeedItem[] {
  return events
    .map((event) => MAKERS[event.type]?.(event) ?? null)
    .filter((entry): entry is FeedItem => entry !== null)
    .slice(0, FEED_LENGTH);
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    headers: { accept: 'application/vnd.github+json' },
  });
  if (!response.ok) throw new Error(`${path}: ${String(response.status)}`);
  return (await response.json()) as T;
}

/** One answer for the whole block: five public calls, kept for 15 minutes by the caller. */
export async function fetchLiveActivity(): Promise<LiveActivity> {
  const [events, repositories, merged, issues] = await Promise.all([
    getJson<ApiEvent[]>(`/orgs/${ORGANISATION}/events?per_page=${String(EVENTS_PER_PAGE)}`),
    getJson<ApiRepository[]>(`/orgs/${ORGANISATION}/repos?per_page=100&type=public`),
    getJson<ApiSearch>(`/search/issues?q=org:${ORGANISATION}+is:pr+is:merged&per_page=1`),
    getJson<ApiSearch>(`/search/issues?q=org:${ORGANISATION}+is:issue+is:open&per_page=1`),
  ]);
  const libraries = repositories.filter((repo) => repo.name.startsWith(REPOSITORY_PREFIX));
  return {
    stats: {
      repositories: libraries.length,
      stars: libraries.reduce((sum, repo) => sum + repo.stargazers_count, 0),
      merged: merged.total_count,
      issues: issues.total_count,
    },
    feed: feedFromEvents(events),
  };
}
