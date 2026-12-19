import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const routes = ['/', '/services/education', '/services/aicte-documentation', '/services/college-affiliation'];
const failures = [];
const seenTitles = new Set();

function fail(route, message) { failures.push(route + ': ' + message); }

function readRoute(route) {
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
  if (!fs.existsSync(file)) { fail(route, 'prerendered HTML file is missing'); return null; }
  return fs.readFileSync(file, 'utf8');
}

for (const route of routes) {
  const html = readRoute(route);
  if (!html) continue;
  const title = html.split('<title>')[1]?.split('</title>')[0]?.trim();
  const descriptionTag = html.split('<meta name="description"')[1]?.split('/>')[0] || '';
  const description = descriptionTag.match(/content="([^"]*)"/)?.[1];
  const canonicalTag = html.split('<link rel="canonical"')[1]?.split('/>')[0] || '';
  const canonical = canonicalTag.match(/href="([^"]*)"/)?.[1];
  const root = html.split('<div id="root">')[1]?.split('</div>')[0] || '';
  const h1Count = (root.match(/<h1(?:\s|>)/gi) || []).length;

  if (!title) fail(route, 'title tag is missing');
  else if (seenTitles.has(title)) fail(route, 'title is duplicated across priority pages');
  else seenTitles.add(title);
  if (!description || description.length < 70) fail(route, 'meta description is missing or too short');
  if (canonical !== 'https://www.eyepek.com' + (route === '/' ? '/' : route)) fail(route, 'canonical URL is missing or incorrect');
  if (h1Count !== 1) fail(route, 'expected exactly one prerendered H1');
  if (!root.includes('href="/contact"')) fail(route, 'contact enquiry link is missing');
  if (!html.includes('"@type":"Organization"') || !html.includes('"name":"EYEPEK"')) fail(route, 'EYEPEK Organization structured data is missing');

  if (route === '/') {
    for (const href of ['/services/education', '/services/aicte-documentation', '/services/college-affiliation']) {
      if (!root.includes('href="' + href + '"')) fail(route, 'homepage link to ' + href + ' is missing');
    }
  }
  if (route === '/services/education' && (!root.includes('A practical admission journey') || !root.includes('Documents to prepare for checking'))) {
    fail(route, 'admission steps or document preparation guidance is missing');
  }
  if (route === '/services/aicte-documentation' && !root.includes('independently verify the institution and the specific programme or course')) {
    fail(route, 'official institution and programme verification guidance is missing');
  }
  if (route === '/services/aicte-documentation' && !root.includes('AICTE Approval Process Handbook')) {
    fail(route, 'official AICTE handbook reference is missing');
  }
  if (route === '/services/college-affiliation' && !root.includes('UGC regulations for colleges')) {
    fail(route, 'official UGC college regulations reference is missing');
  }

  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  let validProviderSchema = false;
  for (const match of scripts) {
    try {
      const schema = JSON.parse(match[1]);
      if (schema.provider?.name === 'EYEPEK' && schema.provider?.url === 'https://www.eyepek.com/') validProviderSchema = true;
    } catch {
      fail(route, 'a JSON-LD script contains invalid JSON');
    }
  }
  if (!scripts.length) fail(route, 'JSON-LD structured data is missing');
  else if (!validProviderSchema) fail(route, 'EYEPEK provider identity is missing from JSON-LD');
}

function scanPublicHtml(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      scanPublicHtml(fullPath);
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
    const html = fs.readFileSync(fullPath, 'utf8');
    if (/\\b(?:Bihar|Patna)\\b/i.test(html)) {
      fail('/' + path.relative(dist, fullPath).replaceAll(path.sep, '/'), 'location-specific forbidden wording found in public HTML');
    }
  }
}

scanPublicHtml(dist);

if (failures.length) {
  console.error('SEO validation failed:');
  for (const failure of failures) console.error(' - ' + failure);
  process.exit(1);
}
console.log('SEO validation passed for ' + routes.length + ' priority routes: unique titles, descriptions, canonicals, one H1, enquiry links, internal links, official references, location-neutral copy and valid EYEPEK JSON-LD.');
