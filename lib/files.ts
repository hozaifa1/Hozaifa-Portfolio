import { existsSync } from 'node:fs';
import path from 'node:path';

/** True when a path under /public exists, so pages never render a broken image. */
export function publicFileExists(src: string) {
  return existsSync(path.join(process.cwd(), 'public', decodeURIComponent(src)));
}
