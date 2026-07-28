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

// Copy static CSS into public/ (EJS build has no other way to pick these up)
function copyCss() {
  const srcDir = 'src/css';
  const outDir = 'public/css';
  fs.mkdirSync(outDir, { recursive: true });
  fs.readdirSync(srcDir)
    .filter(f => f.endsWith('.css'))
    .forEach(f => {
      fs.copyFileSync(path.join(srcDir, f), path.join(outDir, f));
      console.log(`✓ Copied: public/css/${f}`);
    });
}

// Build all pages
function buildAll() {
  console.log('🔨 Building Burden Advisory...\n');

  copyCss();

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
