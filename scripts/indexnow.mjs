// Tells IndexNow (Bing, Yandex, Seznam, Naver and others) which live pages changed. Google does not use IndexNow.
//   npm run indexnow               submit pages whose content changed since the last run
//   npm run indexnow -- --dry-run  show them without submitting
//   npm run indexnow -- --all      submit every sitemap URL
//   npm run indexnow -- /products/kids /markets/usa   submit these pages
// Changes are found by fingerprinting each live page, so Supabase blog edits are caught too.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const origin = "https://www.osdapparels.com";
const key = "be280e01afb36eeaf20195469cc73e19"; // Public by design: IndexNow checks it against /<key>.txt on the site.
const stateFile = ".indexnow-state.json";
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const submitAll = args.includes("--all");
const requested = args.filter((arg) => !arg.startsWith("--")).map((arg) => new URL(arg, origin).href);

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000), headers: { "Cache-Control": "no-cache" } });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.text();
}

function fingerprint(html) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "";
  const description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1] || "";
  const main = (html.match(/<main[\s\S]*?<\/main>/i)?.[0] || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<(?!\/?a\b)[^>]+>/gi, " ")
    .replace(/<a\b[^>]*?href="([^"]*)"[^>]*>/gi, " $1 ")
    .replace(/\s+/g, " ");
  if (!title || !main) throw new Error("page has no title or main content");
  return createHash("sha256").update(`${title}|${description}|${main}`).digest("hex").slice(0, 16);
}

async function fingerprintPages(urls) {
  const result = {};
  const queue = [...urls];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const url = queue.shift();
      result[url] = fingerprint(await get(url));
    }
  }));
  return result;
}

async function submit(urlList) {
  const { host } = new URL(origin);
  if (urlList.some((url) => new URL(url).host !== host)) throw new Error(`Only ${host} URLs can be submitted.`);
  if ((await get(`${origin}/${key}.txt`)).trim() !== key) throw new Error("The live key file does not match.");
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList }),
    signal: AbortSignal.timeout(30_000),
  });
  if (![200, 202].includes(response.status)) throw new Error(`IndexNow returned ${response.status}: ${await response.text()}`);
  console.log(`Submitted ${urlList.length} URL(s). IndexNow returned ${response.status}.`);
}

if (requested.length) {
  console.log(requested.join("\n"));
  if (!dryRun) await submit(requested);
} else {
  const sitemap = await get(`${origin}/sitemap.xml`);
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (!urls.length) throw new Error("The sitemap has no URLs.");

  let previous = null;
  try {
    previous = JSON.parse(await readFile(stateFile, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (!previous) console.log("No earlier snapshot found, so every page counts as changed.");

  const current = await fingerprintPages(urls);
  const changed = urls.filter((url) => submitAll || previous?.[url] !== current[url]);
  // Removed pages are submitted too, so search engines notice the redirect or 404.
  const removed = Object.keys(previous || {}).filter((url) => !current[url]);
  const list = [...changed, ...removed];
  console.log(list.length ? list.join("\n") : "No changed pages.");

  if (!dryRun) {
    if (list.length) await submit(list);
    await writeFile(stateFile, `${JSON.stringify(current, null, 2)}\n`);
  }
}
