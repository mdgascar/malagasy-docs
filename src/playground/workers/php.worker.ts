/**
 * Runs PHP 8.4 (php-wasm) with the malagasy-intl PHP port loaded through a PSR-4 autoloader.
 */
import { PHP, setPhpIniEntries } from '@php-wasm/universal';
import { loadWebRuntime } from '@php-wasm/web';

const LIBRARY_ROOT = '/malagasy-intl';
const ADDRESS_ROOT = '/malagasy-address';
const ADDRESS_PREFIX = 'address/';
const PRELUDE = `${LIBRARY_ROOT}/prelude.php`;
/** Marks the line the exception handler writes to stderr, so the runner can find it. */
const ERROR_MARKER = '__MALAGASY_INTL_ERROR__';

/** Runs before every snippet (auto_prepend_file): autoload the port, report uncaught errors. */
const preludeSource = `<?php
spl_autoload_register(static function (string $class): void {
    $roots = [
        'Mdgascar\\\\MalagasyIntl\\\\' => '${LIBRARY_ROOT}/src/',
        'Mdgascar\\\\MalagasyAddress\\\\' => '${ADDRESS_ROOT}/src/',
    ];
    foreach ($roots as $prefix => $root) {
        if (!str_starts_with($class, $prefix)) continue;
        $file = $root . str_replace('\\\\', '/', substr($class, strlen($prefix))) . '.php';
        if (is_file($file)) require $file;
    }
});
set_exception_handler(static function (Throwable $error): void {
    $known = $error instanceof Mdgascar\\MalagasyIntl\\MalagasyIntlException
        || $error instanceof Mdgascar\\MalagasyAddress\\MalagasyAddressException;
    $code = $known ? $error->errorCode->value : null;
    file_put_contents('php://stderr', '${ERROR_MARKER}' . json_encode([
        'code' => $code,
        'message' => (new ReflectionClass($error))->getShortName() . ': ' . $error->getMessage(),
    ]));
    exit(0);
});
`;

let php: PHP | undefined;

/** php-wasm reports parse and fatal errors as a long dump; keep PHP's own first error line. */
function phpMessage(error: unknown): string {
  const text = error instanceof Error ? error.message : String(error);
  const line = /PHP (?:Parse|Fatal) error:\s+(.+?)(?: in \S+ on line \d+)?$/m.exec(text);
  return line?.[1] ?? text;
}

async function boot(libraryUrl: string): Promise<PHP> {
  const instance = new PHP(await loadWebRuntime('8.4'));
  const files = (await (await fetch(libraryUrl)).json()) as Record<string, string>;
  for (const [path, source] of Object.entries(files)) {
    const fullPath = path.startsWith(ADDRESS_PREFIX)
      ? `${ADDRESS_ROOT}/src/${path.slice(ADDRESS_PREFIX.length)}`
      : `${LIBRARY_ROOT}/src/${path}`;
    instance.mkdir(fullPath.slice(0, fullPath.lastIndexOf('/')));
    instance.writeFile(fullPath, source);
  }
  instance.writeFile(PRELUDE, preludeSource);
  await setPhpIniEntries(instance, {
    auto_prepend_file: PRELUDE,
    display_errors: '1',
    html_errors: '0',
  });
  return instance;
}

interface Request {
  readonly type: 'boot' | 'run';
  readonly libraryUrl?: string;
  readonly code?: string;
}

interface PhpFailure {
  readonly code: string | null;
  readonly message: string;
}

function errorOf(response: { errors: string; exitCode: number }): PhpFailure | undefined {
  const markerAt = response.errors.indexOf(ERROR_MARKER);
  if (markerAt >= 0) {
    return JSON.parse(response.errors.slice(markerAt + ERROR_MARKER.length)) as PhpFailure;
  }
  if (response.exitCode === 0) return undefined;
  return {
    code: null,
    message: response.errors.trim() || `PHP exited with code ${String(response.exitCode)}.`,
  };
}

async function handle(request: Request): Promise<void> {
  if (request.type === 'boot') {
    php ??= await boot(request.libraryUrl ?? '');
    postMessage({ type: 'ready' });
    return;
  }
  if (php === undefined) throw new Error('PHP is not loaded yet.');
  const response = await php.run({ code: request.code ?? '' });
  postMessage({ type: 'done', stdout: response.text, error: errorOf(response) });
}

addEventListener('message', (event: MessageEvent<Request>) => {
  handle(event.data).catch((error: unknown) => {
    postMessage({ type: 'done', stdout: '', error: { code: null, message: phpMessage(error) } });
  });
});
