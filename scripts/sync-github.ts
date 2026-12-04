/**
 * Writes src/generated/github.json: totals across the organisation's libraries, the latest
 * commits, pull requests, issues and releases, and the contributors, for the landing page feed.
 * Uses GITHUB_TOKEN (or the `gh` login) when there is one. With no network or a refusal it keeps
 * the previous file, or writes an empty one that makes the landing page hide the feed.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT_FILE = join(ROOT, 'src', 'generated', 'github.json');
const ORGANISATION = 'mdgascar';
const REPOSITORY_PREFIX = 'malagasy-';
const API = 'https://api.github.com';
const FRESH_MILLISECONDS = 60 * 60 * 1000;
const PER_REPOSITORY = 6;
const FEED_LENGTH = 8;
const CONTRIBUTORS_SHOWN = 24;
const BOT_SUFFIX = '[bot]';

type Kind = 'commit' | 'pull' | 'issue' | 'release';
interface ApiUser {
  login: string;
  avatar_url: string;
  html_url: string;
}
interface ApiCommit {
  html_url: string;
  commit: { message: string; author: { name: string; date: string } };
  author: ApiUser | null;
}
interface ApiPull {
  title: string;
  html_url: string;
  number: number;
  state: string;
  merged_at: string | null;
  updated_at: string;
  user: ApiUser;
}
interface ApiIssue {
  title: string;
  html_url: string;
  number: number;
  state: string;
  created_at: string;
  user: ApiUser;
  pull_request?: object;
}
interface ApiRelease {
  name: string | null;
  tag_name: string;
  html_url: string;
  published_at: string;
  author: ApiUser | null;
}
interface ApiContributor extends ApiUser {
  contributions: number;
}
interface ApiRepository {
  name: string;
  stargazers_count: number;
  forks_count: number;
}
interface ApiSearch {
  total_count: number;
}
interface Contributor {
  login: string;
  avatar: string;
  url: string;
  contributions: number;
}

interface FeedItem {
  kind: Kind;
  repo: string;
  title: string;
  url: string;
  author: string;
  avatar: string;
  date: string;
  number: number | null;
  state: string;
}

const EMPTY = { generatedAt: null, totals: null, contributors: [], feed: [] };

function findToken(): string {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

const token = findToken();

async function get<T>(path: string): Promise<T> {
  const headers: Record<string, string> = { accept: 'application/vnd.github+json' };
  if (token !== '') headers.authorization = `Bearer ${token}`;
  const response = await fetch(`${API}${path}`, { headers });
  if (!response.ok) throw new Error(`${path}: ${String(response.status)}`);
  return (await response.json()) as T;
}

function item(kind: Kind, repo: string, fields: Partial<FeedItem>): FeedItem {
  return {
    kind,
    repo,
    title: '',
    url: '',
    author: '',
    avatar: '',
    date: '',
    number: null,
    state: '',
    ...fields,
  };
}

async function feedOf(repo: string): Promise<FeedItem[]> {
  const base = `/repos/${ORGANISATION}/${repo}`;
  const [commits, pulls, issues, releases] = await Promise.all([
    get<ApiCommit[]>(`${base}/commits?per_page=${String(PER_REPOSITORY)}`),
    get<ApiPull[]>(`${base}/pulls?state=all&sort=updated&per_page=${String(PER_REPOSITORY)}`),
    get<ApiIssue[]>(`${base}/issues?state=all&per_page=${String(PER_REPOSITORY)}`),
    get<ApiRelease[]>(`${base}/releases?per_page=3`),
  ]);
  return [
    ...commits.map((commit) =>
      item('commit', repo, {
        title: commit.commit.message.split('\n')[0] ?? '',
        url: commit.html_url,
        author: commit.author?.login ?? commit.commit.author.name,
        avatar: commit.author?.avatar_url ?? '',
        date: commit.commit.author.date,
      }),
    ),
    ...pulls.map((pull) =>
      item('pull', repo, {
        title: pull.title,
        url: pull.html_url,
        author: pull.user.login,
        avatar: pull.user.avatar_url,
        date: pull.merged_at ?? pull.updated_at,
        number: pull.number,
        state: pull.merged_at ? 'merged' : pull.state,
      }),
    ),
    ...issues
      .filter((issue) => !issue.pull_request)
      .map((issue) =>
        item('issue', repo, {
          title: issue.title,
          url: issue.html_url,
          author: issue.user.login,
          avatar: issue.user.avatar_url,
          date: issue.created_at,
          number: issue.number,
          state: issue.state,
        }),
      ),
    ...releases.map((release) =>
      item('release', repo, {
        title: release.name ?? release.tag_name,
        url: release.html_url,
        author: release.author?.login ?? '',
        avatar: release.author?.avatar_url ?? '',
        date: release.published_at,
      }),
    ),
  ];
}

async function contributorsOf(repo: string): Promise<ApiContributor[]> {
  const list = await get<ApiContributor[] | null>(
    `/repos/${ORGANISATION}/${repo}/contributors?per_page=50`,
  );
  return Array.isArray(list) ? list : [];
}

function mergeContributors(lists: ApiContributor[][]): Contributor[] {
  const byLogin = new Map<string, Contributor>();
  for (const person of lists.flat()) {
    if (person.login.endsWith(BOT_SUFFIX)) continue;
    const known = byLogin.get(person.login);
    byLogin.set(person.login, {
      login: person.login,
      avatar: person.avatar_url,
      url: person.html_url,
      contributions: (known?.contributions ?? 0) + person.contributions,
    });
  }
  return [...byLogin.values()].sort((a, b) => b.contributions - a.contributions);
}

async function collect(): Promise<unknown> {
  const all = await get<ApiRepository[]>(`/orgs/${ORGANISATION}/repos?per_page=100&type=public`);
  const repos = all.filter((repo) => repo.name.startsWith(REPOSITORY_PREFIX));
  const names = repos.map((repo) => repo.name);
  const [feeds, contributorLists, merged, openIssues, openPulls] = await Promise.all([
    Promise.all(names.map(feedOf)),
    Promise.all(names.map(contributorsOf)),
    get<ApiSearch>(`/search/issues?q=org:${ORGANISATION}+is:pr+is:merged&per_page=1`),
    get<ApiSearch>(`/search/issues?q=org:${ORGANISATION}+is:issue+is:open&per_page=1`),
    get<ApiSearch>(`/search/issues?q=org:${ORGANISATION}+is:pr+is:open&per_page=1`),
  ]);
  const contributors = mergeContributors(contributorLists);
  return {
    generatedAt: new Date().toISOString(),
    totals: {
      repositories: repos.length,
      stars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
      forks: repos.reduce((sum, repo) => sum + repo.forks_count, 0),
      commits: contributors.reduce((sum, person) => sum + person.contributions, 0),
      mergedPulls: merged.total_count,
      openPulls: openPulls.total_count,
      openIssues: openIssues.total_count,
      contributors: contributors.length,
    },
    contributors: contributors.slice(0, CONTRIBUTORS_SHOWN),
    feed: feeds
      .flat()
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, FEED_LENGTH),
  };
}

function isFresh(): boolean {
  if (!existsSync(OUT_FILE)) return false;
  const saved = JSON.parse(readFileSync(OUT_FILE, 'utf8'));
  return saved.generatedAt !== null && Date.now() - statSync(OUT_FILE).mtimeMs < FRESH_MILLISECONDS;
}

if (isFresh()) {
  console.log('GitHub feed is fresh, kept src/generated/github.json');
} else {
  mkdirSync(dirname(OUT_FILE), { recursive: true });
  try {
    writeFileSync(OUT_FILE, JSON.stringify(await collect()));
    console.log('Wrote the GitHub feed to src/generated/github.json');
  } catch (error) {
    console.warn(`GitHub feed not refreshed (${String(error)})`);
    if (!existsSync(OUT_FILE)) writeFileSync(OUT_FILE, JSON.stringify(EMPTY));
  }
}
