'use strict';
/* Developer tool: evaluate the headless sections of p1.html in a Node vm.
   const P1 = require('./tools/load.js')({ fragments: ['/abs/S20-track.js'] });
   A fragment replaces the section with the same name (file name without .js). */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

module.exports = function load(opts = {}) {
  const htmlPath = opts.html || path.join(__dirname, '..', 'p1.html');
  const html = fs.readFileSync(htmlPath, 'utf8');
  const re = /<script id="([^"]+)" data-headless[^>]*>\n([\s\S]*?)\n<\/script>/g;
  const sections = [];
  let m;
  while ((m = re.exec(html))) sections.push({ name: m[1], code: m[2] });
  for (const file of opts.fragments || []) {
    const name = path.basename(file).replace(/\.js$/, '');
    const code = fs.readFileSync(file, 'utf8');
    const i = sections.findIndex(s => s.name === name);
    if (i >= 0) sections[i] = { name, code, file };
    else sections.push({ name, code, file });
  }
  const context = vm.createContext({
    console, setTimeout, clearTimeout, setInterval, clearInterval, structuredClone,
    performance: require('perf_hooks').performance, TextEncoder, TextDecoder,
  });
  for (const s of sections) {
    vm.runInContext(s.code, context, { filename: s.file || `p1.html#${s.name}` });
  }
  return vm.runInContext('globalThis.P1', context);
};
