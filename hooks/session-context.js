#!/usr/bin/env node
/**
 * Inject recent memvid memories at session start
 */

import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { join } from 'path';

const cwd = process.cwd();
const memvidFile = join(cwd, '.claude/mind.mv2');

function output(result) {
  console.log(JSON.stringify(result));
}

// Check if memvid file exists
if (!existsSync(memvidFile)) {
  output({ continue: true });
  process.exit(0);
}

try {
  // Get stats
  const stats = execSync(
    `memvid stats "${memvidFile}" 2>/dev/null | grep -E "Frames:|Usage:"`,
    { encoding: 'utf-8', timeout: 5000 }
  ).trim();

  if (stats) {
    output({
      continue: true,
      result: `<memvid-memory>\nProject has conversation memory available.\n${stats}\n\nSearch with: /memory or memvid find .claude/mind.mv2 --query "..."\n</memvid-memory>`
    });
  } else {
    output({ continue: true });
  }
} catch (e) {
  // Silent fail - don't block session
  output({ continue: true });
}
