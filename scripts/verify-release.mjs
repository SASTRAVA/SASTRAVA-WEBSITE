import { existsSync, readFileSync } from 'node:fs';

const requiredFiles = [
  'vercel.json',
  'public/robots.txt',
  'public/llms.txt',
  'public/indexnow-key.txt',
  'public/sitemap.xml',
  'public/.well-known/security.txt',
  'public/404.html',
  'public/images/sastrava-mark.webp',
  'scripts/generate-social-card.mjs',
  'public/logo.png',
  'public/favicon.svg',
  'public/favicon.ico',
  'public/sastrava-favicon.png',
  'public/favicon.png',
  'public/favicon-16x16.png',
  'public/favicon-32x32.png',
  'public/favicon-48x48.png',
  'public/apple-touch-icon.png',
  'public/android-chrome-192x192.png',
  'public/android-chrome-512x512.png',
  'public/site.webmanifest',
  'public/googlef0da80dfb3341284.html',
  'api/contact.js',
  '.env.example',
  'src/components/AnalyticsConsent.jsx',
  'src/config/seoRoutes.js',
  'src/config/siteNavigation.js',
  'src/pages/Tools.jsx',
  'scripts/generate-seo-pages.mjs',
  'src/config/downloadTemplates.js',
  'src/components/sections/DownloadableResources.jsx',
  'public/downloads/sastrava-local-seo-checklist-2026.txt',
  'public/downloads/sastrava-web-security-readiness-checklist.txt',
  'public/downloads/sastrava-automation-audit-template.txt',
];
const publicRoutes = [
  '/', '/about', '/domains', '/services', '/learn', '/build', '/grow', '/secure',
  '/portfolio', '/blog', '/careers', '/contact', '/privacy', '/terms', '/security',
  '/faq', '/support', '/success-stories', '/case-studies', '/research', '/publications',
  '/open-source', '/achievements', '/cybersecurity', '/cybersecurity/penetration-testing',
  '/cybersecurity/security-audits', '/ai', '/ai/genai', '/digital-marketing', '/digital-marketing/seo',
  '/tools/seo-aeo-checker', '/tools/ai-roi-calculator', '/tools/security-checklist',
];
const standaloneSitemapRoutes = [
  '/portfolios/01_A_Geetha_Krishna_Sai.html',
  '/portfolios/02_K_Jaya_Surya_Krishna.html',
  '/portfolios/03_Y_Suhas_Raj.html',
  '/portfolios/05_P_Prasanna_Siri.html',
  '/portfolios/06_S_Neeraj_Kumar.html',
];
const fail = (message) => {
  console.error(`Release verification failed: ${message}`);
  process.exitCode = 1;
};

for (const file of requiredFiles) {
  if (!existsSync(file)) fail(`missing ${file}`);
}

const htmlHead = readFileSync('index.html', 'utf8');
for (const asset of [
  '/sastrava-favicon.png?v=20261026',
  '/favicon.ico?v=20261026',
  '/favicon.png?v=20261026',
  '/favicon-48x48.png?v=20261026',
  '/favicon-32x32.png?v=20261026',
  '/favicon-16x16.png?v=20261026',
  '/apple-touch-icon.png?v=20261026',
  '/favicon.svg?v=20261026',
  '/site.webmanifest?v=20261026',
]) {
  if (!htmlHead.includes(`href="${asset}"`)) fail(`home page head does not reference ${asset}`);
}
const webManifest = JSON.parse(readFileSync('public/site.webmanifest', 'utf8'));
for (const icon of ['/android-chrome-192x192.png?v=20261026', '/android-chrome-512x512.png?v=20261026']) {
  if (!webManifest.icons?.some(({ src }) => src === icon)) fail(`web manifest missing ${icon}`);
}
const faviconIco = readFileSync('public/favicon.ico');
if (faviconIco.readUInt16LE(0) !== 0 || faviconIco.readUInt16LE(2) !== 1 || faviconIco.readUInt16LE(4) < 1) {
  fail('public/favicon.ico is not a valid Windows icon container');
}

const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
const rewritten = new Map((vercel.rewrites ?? []).map(({ source, destination }) => [source, destination]));
for (const route of publicRoutes.filter((route) => route !== '/')) {
  const destination = rewritten.get(route);
  if (!destination) fail(`Vercel rewrite missing for ${route}`);
  else if (destination !== `${route}/index.html`) fail(`Vercel route ${route} does not serve its route-specific HTML metadata`);
}
if (rewritten.get('/login/:role') !== '/login/index.html') fail('login role route must use the noindex login metadata page');
if (rewritten.get('/courses') !== '/courses/index.html') fail('hidden courses route must serve its noindex metadata before client redirect');
const redirects = new Map((vercel.redirects ?? []).map(({ source, destination, statusCode }) => [source, { destination, statusCode }]));
for (const [source, destination] of Object.entries({
  '/services-hub': '/services',
  '/services-hub/learn': '/learn',
  '/services-hub/build': '/build',
  '/services-hub/grow': '/grow',
  '/services-hub/secure': '/cybersecurity',
  '/services-hub/ai': '/ai',
  '/services-hub/cybersecurity': '/cybersecurity',
  '/services-hub/digital-marketing': '/digital-marketing',
  '/insights': '/blog',
})) {
  const redirect = redirects.get(source);
  if (redirect?.destination !== destination || redirect.statusCode !== 301) fail(`legacy route ${source} must issue a 301 redirect to ${destination}`);
}

const sitemap = readFileSync('public/sitemap.xml', 'utf8');
if (!sitemap.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"')) fail('sitemap namespace is invalid');
if ([...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].some(([, entry]) => !/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(entry))) {
  fail('every sitemap URL must include an ISO lastmod date');
}
const sitemapRoutes = new Set([...sitemap.matchAll(/<loc>https:\/\/sastrava\.com(\/[^<]*)?<\/loc>/g)].map(([, route = '/']) => route));
for (const route of publicRoutes) {
  if (!sitemapRoutes.has(route)) fail(`sitemap missing ${route}`);
}
for (const route of standaloneSitemapRoutes) {
  if (!sitemapRoutes.has(route)) fail(`sitemap missing standalone team profile ${route}`);
  const profile = readFileSync(`public${route}`, 'utf8');
  if (!profile.includes(`rel="canonical" href="https://sastrava.com${route}"`)) fail(`team profile canonical missing or invalid for ${route}`);
  if (!profile.includes('application/ld+json') || !profile.includes('"@type":"ProfilePage"')) fail(`team profile structured data missing for ${route}`);
}
for (const route of sitemapRoutes) {
  if (!publicRoutes.includes(route) && !standaloneSitemapRoutes.includes(route)) fail(`sitemap contains non-public or unknown route ${route}`);
}
if (sitemapRoutes.has('/courses')) fail('sitemap must not advertise the hidden courses page');
if ([...sitemapRoutes].some((route) => route.startsWith('/services-hub'))) fail('sitemap must not advertise legacy service hub URLs');

const robots = readFileSync('public/robots.txt', 'utf8');
if (!robots.includes('Sitemap: https://sastrava.com/sitemap.xml')) fail('robots.txt does not declare sitemap');
const seoSource = readFileSync('src/config/seoRoutes.js', 'utf8');
if (seoSource.includes("name=\"keywords\"")) fail('SEO route config must not rely on the ignored meta keywords tag');
if (!seoSource.includes("['What is the difference between SEO, AEO, and GEO?'")) fail('SEO page is missing answer-first AEO/GEO guidance');
for (const route of publicRoutes) {
  if (!seoSource.includes(`'${route}':`)) fail(`SEO metadata missing for ${route}`);
}
if (!/\/courses':\s*\{[^}]*noindex:\s*true/.test(seoSource)) fail('hidden courses route must publish noindex metadata');

const businessProfile = readFileSync('src/config/businessProfile.js', 'utf8');
if (!businessProfile.includes('ChIJlYxjegDxNToRXheR3VcmS54')) fail('Google Maps listing Place ID is missing');
if (!businessProfile.includes('place_id:${googleMapsPlaceId}')) fail('Google Maps listing URL must use the verified Place ID');

const siteNavigation = readFileSync('src/config/siteNavigation.js', 'utf8');
for (const route of publicRoutes.filter((route) => route !== '/')) {
  if (!siteNavigation.includes(`'${route}'`) && !siteNavigation.includes(`"${route}"`)) fail(`internal navigation missing ${route}`);
}

const contact = readFileSync('api/contact.js', 'utf8');
for (const unsafePattern of ['localStorage', 'api.ipify.org']) {
  if (contact.includes(unsafePattern)) fail(`contact handler contains ${unsafePattern}`);
}

const cspReportEndpoint = 'api/csp-report.js';
if (!existsSync(cspReportEndpoint)) fail(`missing ${cspReportEndpoint}`);
if (!JSON.stringify(vercel.headers ?? []).includes('report-uri /api/csp-report')) fail('CSP reporting endpoint is not configured');

const portfolioFiles = [
  '01_A_Geetha_Krishna_Sai.html',
  '02_K_Jaya_Surya_Krishna.html',
  '03_Y_Suhas_Raj.html',
  '05_P_Prasanna_Siri.html',
  '06_S_Neeraj_Kumar.html',
];
const portfolioProfiles = readFileSync('src/config/teamProfiles.js', 'utf8');
if (!existsSync('public/portfolios/sastrava-portfolio.css')) fail('missing shared portfolio stylesheet');
for (const portfolioFile of portfolioFiles) {
  if (!existsSync(`public/portfolios/${portfolioFile}`)) fail(`missing public portfolio ${portfolioFile}`);
  const portfolioHtml = readFileSync(`public/portfolios/${portfolioFile}`, 'utf8');
  const portfolioScript = portfolioFile.replace(/\.html$/, '.js');
  if (!existsSync(`public/portfolios/${portfolioScript}`)) fail(`missing external portfolio script ${portfolioScript}`);
  if (/<script>([\s\S]*?)<\/script>/.test(portfolioHtml)) fail(`inline portfolio script remains in ${portfolioFile}`);
  if (!portfolioProfiles.includes(`/portfolios/${portfolioFile}`)) fail(`team profile link missing for ${portfolioFile}`);
}

for (const optimizedAsset of [
  'src/assets/sastrava/neon-innovation-cycle.webp',
  'src/assets/sastrava/business-growth-cycle-light.webp',
  'src/assets/sastrava/build-innovate-grow-together.webp',
]) {
  if (!existsSync(optimizedAsset)) fail(`missing optimized asset ${optimizedAsset}`);
}
if (!process.exitCode) console.log('Release verification passed.');
