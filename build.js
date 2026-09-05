const fs = require('fs');
const path = require('path');
const ejs = require('ejs');

// Load configuration
const metadata = JSON.parse(fs.readFileSync('src/data/metadata.json', 'utf8'));

const PAGES = Object.keys(metadata.pages).map(pageKey => ({
  key: pageKey,
  ...metadata.pages[pageKey]
}));

// Build a single page
function buildPage(pageConfig) {
  const pageTemplate = fs.readFileSync(
    path.join('src/templates/pages', `${pageConfig.key}.ejs`),
    'utf8'
  );

  // Compile the page content
  const pageHtml = ejs.render(pageTemplate, {
    siteConfig: metadata,
    meta: pageConfig
  });

  // Compile the base layout with the page content
  const baseTemplate = fs.readFileSync('src/templates/base.ejs', 'utf8');
  const finalHtml = ejs.render(baseTemplate, {
    siteConfig: metadata,
    meta: pageConfig,
    currentPage: pageConfig.key,
    body: pageHtml,
    filename: 'src/templates/base.ejs'  // Set filename for includes to work
  }, {
    views: [path.join(__dirname, 'src/templates')]  // Tell EJS where to find includes
  });

  // Write to public/
  const outputPath = path.join('public', pageConfig.path);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, finalHtml);

  console.log(`✓ Built: public/${pageConfig.path}`);
}

// Copy static assets into public/ (CSS, JS)
function copyAssets() {
  const srcCssDir = 'src/css';
  const outCssDir = 'public/css';
  fs.mkdirSync(outCssDir, { recursive: true });
  fs.readdirSync(srcCssDir)
    .filter(f => f.endsWith('.css'))
    .forEach(f => {
      fs.copyFileSync(path.join(srcCssDir, f), path.join(outCssDir, f));
      console.log(`✓ Copied: public/css/${f}`);
    });

  const srcJsDir = 'src/js';
  const outJsDir = 'public/js';
  if (fs.existsSync(srcJsDir)) {
    fs.mkdirSync(outJsDir, { recursive: true });
    fs.readdirSync(srcJsDir)
      .filter(f => f.endsWith('.js'))
      .forEach(f => {
        fs.copyFileSync(path.join(srcJsDir, f), path.join(outJsDir, f));
        console.log(`✓ Copied: public/js/${f}`);
      });
  }
}

// Build all pages
function buildAll() {
  console.log('🔨 Building Burden Advisory...\n');

  copyAssets();

  PAGES.forEach(page => {
    try {
      buildPage(page);
    } catch (err) {
      console.error(`✗ Error building ${page.key}:`, err.message);
      process.exit(1);
    }
  });

  console.log('\n✅ Build complete!\n');
}

// Watch mode (optional)
if (process.argv.includes('--watch')) {
  const chokidar = require('chokidar');
  console.log('👀 Watching for changes...');

  chokidar.watch('src/**/*.{ejs,json}').on('change', (filePath) => {
    console.log(`\n📝 Changed: ${filePath}`);
    buildAll();
  });
} else {
  buildAll();
}
