export type LanguageId = 'js' | 'php';
export type ModuleId = 'words' | 'phone' | 'ariary' | 'date' | 'places';

export const MODULES: readonly ModuleId[] = ['words', 'phone', 'ariary', 'date', 'places'];

export interface LogLine {
  readonly kind: 'log' | 'warn' | 'error';
  readonly text: string;
}

export interface RunError {
  /** Spec error code (INVALID_FORMAT, …) when the code threw a malagasy-intl error. */
  readonly code?: string;
  readonly message: string;
}

export interface RunResult {
  readonly logs: readonly LogLine[];
  readonly error?: RunError;
  readonly durationMs: number;
}

/**
 * Runs code for one language. Every runner implements this, so the playground never changes.
 */
export interface Runner {
  readonly id: LanguageId;
  readonly label: string;
  /** Prepares the runtime; resolves when `run` can be called. Safe to call more than once. */
  load(): Promise<void>;
  run(code: string): Promise<RunResult>;
}

/** Longest a snippet may run before its worker is stopped. */
export const RUN_TIMEOUT_MS = 3000;

const MS_PER_SECOND = 1000;

/** The error shown when a snippet is stopped after `RUN_TIMEOUT_MS`. */
export function timeoutError(): RunError {
  return {
    message: `Stopped after ${String(RUN_TIMEOUT_MS / MS_PER_SECOND)} s (infinite loop?).`,
  };
}
