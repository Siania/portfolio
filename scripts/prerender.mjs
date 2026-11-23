// Pre-renders every route to static HTML so recruiters, search engines and
// link previews get the full content without running JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { eventProjects, marketingProjects, educationData } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'routes.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const routes = [
  '/',
  ...Object.keys({ ...eventProjects, ...marketingProjects }).map((s) => `/projects/${s}`),
  ...Object.keys(educationData).map((s) => `/education/${s}`),
];

for (const url of routes) {
  const html = render(url);
  const page = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const out = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((u) => `  <url>
    <loc>https://oksanakozhan.vercel.app${u}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u === '/' ? '1.0' : '0.7'}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered ${routes.length} routes`);
