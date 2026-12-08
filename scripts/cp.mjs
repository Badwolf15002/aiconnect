// Copies one file. Package scripts run in cmd.exe on Windows, which has no cp.
import { copyFileSync } from 'node:fs';

const [from, to] = process.argv.slice(2);
copyFileSync(from, to);
