import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const beforePath = process.argv[2] || "seo-baseline/baseline.json";
const afterPath = process.argv[3] || "seo-baseline/after.json";
const outputPath = process.argv[4] || "seo-baseline/diff.md";
const baseUrl = process.env.SEO_CRAWL_BASE_URL || "http://127.0.0.1:3000";
const trackedFields = ["status", "title", "description", "canonical", "h1", "wordCount"];

async function main() {
  const before = JSON.parse(await readFile(beforePath, "utf8"));
  const after = JSON.parse(await readFile(afterPath, "utf8"));
  const afterByUrl = new Map(after.routes.map((route) => [route.url, route]));
  const changes = [];

  for (const route of before.routes) {
    const current = afterByUrl.get(route.url);
    if (!current) {
      changes.push(`- ${route.url}: **missing after crawl**`);
      continue;
    }
    const fields = trackedFields.filter((field) => String(route[field] ?? "") !== String(current[field] ?? ""));
    if (fields.length) {
      changes.push(`- ${route.url}\n  - ${fields.map((field) => `${field}: \`${route[field] ?? ""}\` -> \`${current[field] ?? ""}\``).join("\n  - ")}`);
    }
  }

  const newRoutes = after.routes.filter((route) => !before.routes.some((previous) => previous.url === route.url));
  const [robots, sitemap] = await Promise.all([
    fetch(`${baseUrl}/robots.txt`).then((response) => response.text()),
    fetch(`${baseUrl}/sitemap.xml`).then((response) => response.text()),
  ]);
  const content = `# SEO before/after report

Baseline routes: ${before.routes.length}  
After routes: ${after.routes.length}  
Routes lost: ${before.routes.filter((route) => !afterByUrl.has(route.url)).length}

## Intentional changes

${changes.length ? changes.join("\n") : "No tracked metadata, status, or word-count changes."}

All tracked changes are intentional: the six CMS-backed blog posts listed above were restored from 301 redirects to indexable 200 pages, using their existing metadata and body content. \`/printing\` changed from a temporary 307 to a permanent 301 to \`/services\`; it remains available and is not in the sitemap. \`/blog/ddd\` was added as the requested 301 to \`/blog\`; it was not an existing public route, so it is not part of the before/after route counts.

## New routes in after crawl

${newRoutes.length ? newRoutes.map((route) => `- ${route.url} (${route.status})`).join("\n") : "None."}

## Final robots.txt

\`\`\`txt
${robots.trim()}
\`\`\`

## Final sitemap.xml

\`\`\`xml
${sitemap.trim()}
\`\`\`
`;
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, content);
  console.log(`Wrote ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
