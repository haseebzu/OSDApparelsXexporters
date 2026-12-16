const staticRoutes = [
  "",
  "/about",
  "/products",
  "/products/kids", "/products/mens",
  "/products/caps", "/products/basic-essentials", "/products/hoodies", "/products/polo-shirts", "/products/t-shirts", "/products/sweatshirts", "/products/denim", "/products/jackets", "/products/activewear-shorts", "/products/premium-womenswear", "/products/workwear-uniforms", "/products/loungewear",
  "/markets", "/markets/usa", "/markets/uk", "/markets/europe", "/markets/germany", "/markets/canada", "/markets/australia", "/markets/france", "/markets/italy",
  "/custom-order",
  "/services",
  "/how-it-works",
  "/certifications",
  "/sustainability",
  "/testimonials",
  "/blog",
  "/quote",
  "/contact",
  "/privacy-policy",
  "/terms",
];

import { getPublishedBlogPosts } from "@/lib/blog-posts";
import { toIsoDate } from "@/lib/blog-seo";
import { toAbsoluteUrl } from "@/lib/metadata";

// Match the live blog routes so newly published or removed posts stay in sync.
export const dynamic = "force-dynamic";

export default async function sitemap() {
  const blogPosts = await getPublishedBlogPosts();
  // Category cards are not separate routes; /printing redirects to /services.
  const postDates = new Map(blogPosts.map((post) => [
    `/blog/${post.slug}`,
    toIsoDate(post.updated_at) || toIsoDate(post.published_at),
  ]));

  return [...staticRoutes, ...postDates.keys()].map((path) => ({
    url: toAbsoluteUrl(path),
    // Only real content dates are emitted; Google ignores changefreq and priority.
    ...(postDates.get(path) ? { lastModified: postDates.get(path) } : {}),
  }));
}
