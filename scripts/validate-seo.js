import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const routes = [
  '/',
  '/services/education',
  '/services/aicte-documentation',
  '/services/college-affiliation'
];

const failures = [];
const seenTitles = new Set();

function fail(route, message) {
  failures.push(route + ': ' + message);
}

function readRoute(route) {
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
  if (!fs.existsSync(file)) {
    fail(route, 'prerendered HTML file is missing');
    return null;
  }
  return fs.readFileSync(file, 'utf8');
}

for (const route of routes) {
  const html = readRoute(route);
  if (!html) continue;

  const title = html.match(/<title>([\\s\\S]*?)<\\/title>/i)?.[1]?.trim();
  const description = html.match(/<meta name="description" content="([^"]*)"\\s*\\/>/i)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"\\s*\\/>/i)?.[1];
  const root = html.match(/<div id="root">([\\s\\S]*?)<\\/div>/i)?.[1] || '';
  const h1Count = (root.match(/<h1(?:\\s|>)/gi) || []).length;

  if (!title) fail(route, 'title tag is missing');
  else if (seenTitles.has(title)) fail(route, 'title is duplicated across priority pages');
  else seenTitles.add(title);

  if (!description || description.length < 70) fail(route, 'meta description is missing or too short');
  if (canonical !== 'https://www.eyepek.com' + (route === '/' ? '/' : route)) fail(route, 'canonical URL is missing or incorrect');
  if (h1Count !== 1) fail(route, 'expected exactly one prerendered H1');
  if (!root.includes('href="/contact"')) fail(route, 'contact enquiry link is missing');

  if (/\\b(?:Bihar|Patna)\\b/i.test(html)) fail(route, 'location-specific forbidden wording found in public HTML');
  if (!html.includes('"@type":"Organization"') || !html.includes('"name":"EYEPEK"')) fail(route, 'EYEPEK Organization structured data is missing');

  if (route === '/') {
    for (const href of ['/services/education', '/services/aicte-documentation', '/services/college-affiliation']) {
      if (!root.includes('href="' + href + '"')) fail(route, 'homepage link to ' + href + ' is missing');
    }
  }
  if (route === '/services/education') {
    if (!root.includes('A practical admission journey') || !root.includes('Documents to prepare for checking')) {
      fail(route, 'admission steps or document preparation guidance is missing');
    }
  }
  if (route === '/services/aicte-documentation' && !root.includes('AICTE Approval Process Handbook')) {
    fail(route, 'official AICTE handbook reference is missing');
  }
  if (route === '/services/college-affiliation' && !root.includes('UGC regulations for colleges')) {
    fail(route, 'official UGC college regulations reference is missing');
  }

  const schemaMatch = html.match(/<script type="application\\/ld\\+json">([\\s\\S]*?)<\\/script>/i);
  if (!schemaMatch) fail(route, 'JSON-LD structured data is missing');
  else {
    try {
      const schema = JSON.parse(schemaMatch[1]);
      if (schema.provider?.name !== 'EYEPEK' || schema.provider?.url !== 'https://www.eyepek.com/') {
        fail(route, 'structured-data provider identity is incorrect');
      }
    } catch {
      fail(route, 'JSON-LD structured data is invalid JSON');
    }
  }
}

if (failures.length) {
  console.error('SEO validation failed:');
  for (const failure of failures) console.error(' - ' + failure);
  process.exit(1);
}

console.log('SEO validation passed for ' + routes.length + ' priority routes: unique titles, descriptions, canonicals, one H1, enquiry links, internal links, official references, location-neutral copy and valid EYEPEK JSON-LD.');
