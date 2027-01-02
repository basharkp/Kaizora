import { validateBytes } from './synthetic-4d-backup.mjs';

let current;
self.onmessage = async ({ data }) => {
  if (data.cancel === current?.id && current) { current.cancelled = true; return; }
  if (current || !Number.isSafeInteger(data.id)) return;
  const job = { id: data.id, cancelled: false };
  current = job;
  try {
    const started = performance.now();
    const result = await validateBytes(data.bytes, () => job.cancelled);
    self.postMessage({ id: job.id, result, milliseconds: performance.now() - started });
  } catch (error) {
    self.postMessage({ id: job.id, error: error.code ?? 'malformed' });
  } finally {
    current = undefined;
  }
};
self.postMessage({ ready: true });
