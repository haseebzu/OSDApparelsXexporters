import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const baseUrl = process.env.SEO_CRAWL_BASE_URL || "http://127.0.0.1:3000";
const publicOrigin = "https://www.osdapparels.com";
const outputPath = process.argv[2];

const explicitRedirectRoutes = ["/printing", "/blog/ddd"];

function decodeEntities(value) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function text(value) {
  return decodeEntities(value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
}

function match(html, expressions) {
  for (const expression of expressions) {
    const result = html.match(expression);
    if (result) return text(result[1]);
  }
  return null;
}

function getMetadata(html) {
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] || "";
  const visibleText = text(body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " "));
  const internalLinkCount = [...html.matchAll(/<a\s+[^>]*href=["']([^"']*)["']/gi)]
    .filter((entry) => entry[1].startsWith("/") || entry[1].startsWith(publicOrigin))
    .length;

  return {
    title: match(html, [/<title[^>]*>([\s\S]*?)<\/title>/i]),
    description: match(html, [
      /<meta\s+[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i,
      /<meta\s+[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i,
    ]),
    canonical: match(html, [
      /<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>/i,
      /<link\s+[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["'][^>]*>/i,
    ]),
    h1: match(html, [/<h1[^>]*>([\s\S]*?)<\/h1>/i]),
    robots: match(html, [
      /<meta\s+[^>]*name=["']robots["'][^>]*content=["']([^"']*)["'][^>]*>/i,
      /<meta\s+[^>]*content=["']([^"']*)["'][^>]*name=["']robots["'][^>]*>/i,
    ]),
    wordCount: visibleText ? visibleText.split(" ").length : 0,
    internalLinkCount,
  };
}

async function main() {
  const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
  if (!sitemapResponse.ok) throw new Error(`Could not fetch sitemap: ${sitemapResponse.status}`);
  const sitemap = await sitemapResponse.text();
  const sitemapPaths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((entry) => new URL(entry[1]).pathname);
  const paths = [...new Set([...sitemapPaths, ...explicitRedirectRoutes])].sort();
  const routes = await Promise.all(paths.map(async (path) => {
    const response = await fetch(`${baseUrl}${path}`, { redirect: "manual" });
    const contentType = response.headers.get("content-type") || "";
    const html = contentType.includes("text/html") ? await response.text() : "";
    return {
      url: `${publicOrigin}${path}`,
      status: response.status,
      ...getMetadata(html),
      location: response.headers.get("location"),
      xRobotsTag: response.headers.get("x-robots-tag"),
    };
  }));

  const result = { generatedAt: new Date().toISOString(), baseUrl: publicOrigin, routes };
  const json = `${JSON.stringify(result, null, 2)}\n`;
  if (outputPath) {
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, json);
  }
  process.stdout.write(json);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
