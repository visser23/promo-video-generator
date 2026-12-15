/* bash.js - path to a bash that can run tools/*.sh.  On Windows the `bash` first on PATH is usually WSL's launcher (C:\Windows\System32\bash.exe),
   which cannot run these scripts, so prefer Git Bash there.   const BASH = require('./bash.js'); */
const fs = require('fs'), path = require('path');
const roots = [process.env.ProgramFiles, process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Programs')].filter(Boolean);
const gitBash = process.platform === 'win32' ? roots.map(r => path.join(r, 'Git', 'bin', 'bash.exe')).find(p => fs.existsSync(p)) : null;
module.exports = gitBash || 'bash';
