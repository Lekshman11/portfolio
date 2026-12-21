import { spawn } from 'node:child_process';
const args = process.argv.slice(2);
const normalized = args.filter(arg => arg !== '--strictPort').map(arg => arg === '--host' ? '--hostname' : arg);
const p = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', ...normalized], { stdio:'inherit' });
for(const signal of ['SIGINT','SIGTERM']) process.on(signal,()=>p.kill(signal));
p.on('exit',code=>process.exit(code??0));
