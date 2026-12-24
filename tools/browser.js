'use strict';
/* Developer tool: open p1.html from file:// with the network off, in headless
   Chromium with software WebGL (SwiftShader). Timings from this renderer are
   not representative of a desktop GPU. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const SHOTS = process.env.P1_SHOTS || '/tmp/claude-0/s/556315689975/scratchpad/shots';

exports.SHOTS = SHOTS;
exports.open = async function open(opts = {}) {
  const browser = await chromium.launch({
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
  const context = await browser.newContext({
    viewport: opts.viewport || { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    offline: opts.offline !== false,
  });
  const page = await context.newPage();
  const errors = [], warnings = [], requests = [], logs = [];
  page.on('console', m => {
    const t = m.type();
    if (t === 'error') errors.push(m.text());
    else if (t === 'warning') warnings.push(m.text());
    else logs.push(m.text());
  });
  page.on('pageerror', e => errors.push('PAGEERROR ' + (e.stack || e.message)));
  page.on('request', r => {
    const u = r.url();
    if (!/^(file|data|blob):/.test(u)) requests.push(u);
  });
  const file = opts.file || path.join(__dirname, '..', 'p1.html');
  await page.goto('file://' + file + (opts.hash ? '#' + opts.hash : ''));
  return {
    browser, context, page, errors, warnings, requests, logs,
    async shot(name) {
      fs.mkdirSync(SHOTS, { recursive: true });
      const out = path.join(SHOTS, name.endsWith('.png') ? name : name + '.png');
      await page.screenshot({ path: out });
      return out;
    },
    async close() { await browser.close(); },
  };
};
