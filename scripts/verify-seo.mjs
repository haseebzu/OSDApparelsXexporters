import { readFile } from "node:fs/promises";

const baseUrl = process.env.SEO_CRAWL_BASE_URL || "http://127.0.0.1:3000";
const canonicalOrigin = "https://www.osdapparels.com";
const baselinePath = process.argv[2] || "seo-baseline/baseline.json";
const addedRedirects = ["/printing", "/blog/ddd"];

function value(html, expressions) {
  for (const expression of expressions) {
    const match = html.match(expression);
    if (match) return match[1].trim();
  }
  return null;
}

function expectedCanonical(path) {
  return path === "/" ? new Set([canonicalOrigin, `${canonicalOrigin}/`]) : new Set([`${canonicalOrigin}${path}`]);
}

function errorsForHtml(path, response, html) {
  const errors = [];
  const robots = value(html, [
    /<meta\s+[^>]*name=["']robots["'][^>]*content=["']([^"']*)["'][^>]*>/i,
    /<meta\s+[^>]*content=["']([^"']*)["'][^>]*name=["']robots["'][^>]*>/i,
  ]);
  const canonical = value(html, [
    /<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>/i,
    /<link\s+[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["'][^>]*>/i,
  ]);

  if ((robots || "").toLowerCase().includes("noindex") || (response.headers.get("x-robots-tag") || "").toLowerCase().includes("noindex")) {
    errors.push(`${path}: must not be noindex`);
  }
  if (!canonical || !expectedCanonical(path).has(canonical)) {
    errors.push(`${path}: canonical must self-reference exactly once`);
  }
  if ((html.match(/<link\s+[^>]*rel=["']canonical["']/gi) || []).length !== 1) {
    errors.push(`${path}: must have exactly one canonical`);
  }

  const schemas = [...html.matchAll(/<script\s+[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  let organizationCount = 0;
  for (const schema of schemas) {
    try {
      const json = JSON.parse(schema[1]);
      const entries = Array.isArray(json) ? json : [json];
      organizationCount += entries.filter((entry) => entry?.["@type"] === "Organization").length;
    } catch {
      errors.push(`${path}: contains invalid JSON-LD`);
    }
  }
  if (organizationCount !== 1) errors.push(`${path}: must contain exactly one Organization schema`);
  return errors;
}

async function main() {
  const baseline = JSON.parse(await readFile(baselinePath, "utf8"));
  const robotsResponse = await fetch(`${baseUrl}/robots.txt`);
  const robots = await robotsResponse.text();
  const errors = [];
  if (!robotsResponse.ok) errors.push("robots.txt is unavailable");
  if (/user-agent:\s*\*[\s\S]*?disallow:\s*\//i.test(robots)) errors.push("robots.txt blocks the site with Disallow: /");

  const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
  const sitemap = await sitemapResponse.text();
  const sitemapPaths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((entry) => new URL(entry[1]).pathname);
  const baselinePaths = baseline.routes.map((route) => new URL(route.url).pathname);
  const paths = [...new Set([...baselinePaths, ...addedRedirects])].sort();

  for (const path of paths) {
    const response = await fetch(`${baseUrl}${path}`, { redirect: "manual" });
    const isSitemapUrl = sitemapPaths.includes(path);
    if (isSitemapUrl && response.status !== 200) errors.push(`${path}: sitemap URL must return 200, got ${response.status}`);
    if (response.status === 200) {
      const html = await response.text();
      errors.push(...errorsForHtml(path, response, html));
      if (isSitemapUrl && /noindex/i.test(html)) errors.push(`${path}: noindex URL is in sitemap`);
    } else if (![301].includes(response.status)) {
      errors.push(`${path}: expected 200 or deliberate 301, got ${response.status}`);
    } else {
      const location = response.headers.get("location");
      if (!location || addedRedirects.includes(location)) errors.push(`${path}: redirect must be single-hop`);
    }
  }

  if (errors.length) throw new Error(`SEO verification failed:\n${errors.join("\n")}`);
  console.log(`SEO verification passed for ${paths.length} routes; sitemap has ${sitemapPaths.length} canonical 200 URLs.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
