const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir);
}


// The screener site is the home page (Dec 17 2026: the old forecast page is no longer built)
fs.copyFileSync(path.join(__dirname, 'site.html'), path.join(distDir, 'index.html'));

// chart library (TradingView Lightweight Charts, Apache-2.0) served at /static/
fs.mkdirSync(path.join(distDir, 'static'), { recursive: true });
fs.copyFileSync(path.join(__dirname, 'static', 'lightweight-charts.standalone.production.js'), path.join(distDir, 'static', 'lightweight-charts.standalone.production.js'));

console.log('Build complete: frontend files copied to dist/');
