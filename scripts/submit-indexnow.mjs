import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const site = 'https://sastrava.com';
const key = (await readFile(resolve('public', 'indexnow-key.txt'), 'utf8')).trim();
if (!/^[a-z0-9]{8,128}$/i.test(key)) {
  throw new Error('IndexNow key must be 8–128 alphanumeric characters.');
}

const sitemapResponse = await fetch(`${site}/sitemap.xml`, { cache: 'no-store' });
if (!sitemapResponse.ok) {
  throw new Error(`Could not fetch the production sitemap (${sitemapResponse.status}). Deploy the current sitemap before submitting it.`);
}
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>(https:\/\/sastrava\.com[^<]*)<\/loc>/g)].map(([, url]) => url);
if (!urls.length) throw new Error('The production sitemap did not contain canonical SASTRAVA URLs.');
if (urls.length > 10_000) throw new Error(`IndexNow accepts up to 10,000 URLs per request; sitemap currently contains ${urls.length}.`);

const keyLocation = `${site}/indexnow-key.txt`;
const keyFileResponse = await fetch(keyLocation, { cache: 'no-store' });
if (!keyFileResponse.ok || (await keyFileResponse.text()).trim() !== key) {
  throw new Error(`IndexNow verification file is not live at ${keyLocation}. Deploy the current site before submitting URLs.`);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'sastrava.com', key, keyLocation, urlList: urls }),
});
const detail = await response.text();
if (!response.ok) {
  throw new Error(`IndexNow rejected the submission (${response.status}): ${detail || response.statusText}`);
}

console.log(`IndexNow accepted ${urls.length} sitemap URLs for ${site} (HTTP ${response.status}).`);
console.log('Acceptance is a crawl notification; it does not guarantee indexing, ranking, or traffic.');
