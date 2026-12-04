/**
 * JavaScript and TypeScript runner: strips types with sucrase, points @mdgascar/* imports
 * at the bundled port (public/js/malagasy-intl.js), and runs the result in a module Web Worker.
 * Each run gets a fresh worker, terminated when the run ends: timers, globals and console
 * overrides from one run can never leak into the next.
 */
import {
  RUN_TIMEOUT_MS,
  timeoutError,
  type LogLine,
  type RunError,
  type RunResult,
  type Runner,
} from '../types.ts';

const PACKAGE_IMPORT = /(from\s*|import\s*\(\s*|import\s+)(['"])@mdgascar\/([a-z-]+)\2/g;
const ADDRESS_PACKAGE = 'places';

interface WorkerMessage {
  readonly type: string;
  readonly kind?: LogLine['kind'];
  readonly text?: string;
  readonly error?: RunError;
}

function bundleUrl(packageName: string): string {
  const file = packageName === ADDRESS_PACKAGE ? 'malagasy-address.js' : 'malagasy-intl.js';
  return new URL(`${import.meta.env.BASE_URL}js/${file}`, location.href).href;
}

/** TypeScript → JavaScript, with package imports pointing at the bundle. sucrase loads on first run. */
async function prepare(code: string): Promise<string> {
  const { transform } = await import('sucrase');
  const { code: javascript } = transform(code, {
    transforms: ['typescript'],
    disableESTransforms: true,
  });
  return javascript.replace(
    PACKAGE_IMPORT,
    (_match, keyword: string, quote: string, packageName: string) =>
      `${keyword}${quote}${bundleUrl(packageName)}${quote}`,
  );
}

function newWorker(): Worker {
  return new Worker(new URL('../workers/js.worker.ts', import.meta.url), { type: 'module' });
}

function executeInWorker(javascript: string, started: number): Promise<RunResult> {
  const worker = newWorker();
  const logs: LogLine[] = [];
  return new Promise((resolve) => {
    const finish = (error?: RunError) => {
      clearTimeout(timer);
      worker.terminate();
      resolve({ logs, durationMs: performance.now() - started, ...(error ? { error } : {}) });
    };
    const onMessage = ({ data }: MessageEvent<WorkerMessage>) => {
      if (data.type === 'log') logs.push({ kind: data.kind ?? 'log', text: data.text ?? '' });
      if (data.type === 'done') finish(data.error);
    };
    const timer = setTimeout(() => {
      finish(timeoutError());
    }, RUN_TIMEOUT_MS);
    worker.addEventListener('message', onMessage);
    worker.postMessage({ code: javascript });
  });
}

function syntaxFailure(error: unknown): RunResult {
  const message = error instanceof Error ? error.message : String(error);
  return { logs: [], error: { message: `SyntaxError: ${message}` }, durationMs: 0 };
}

async function run(code: string): Promise<RunResult> {
  const started = performance.now();
  let javascript: string;
  try {
    javascript = await prepare(code);
  } catch (error) {
    return syntaxFailure(error);
  }
  return executeInWorker(javascript, started);
}

export function createJsRunner(): Runner {
  return { id: 'js', label: 'JavaScript', load: () => Promise.resolve(), run };
}
