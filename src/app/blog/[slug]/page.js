import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { getPublishedBlogPostBySlug, getPublishedBlogPosts } from "@/lib/blog-posts";
import { brand, buildBreadcrumbSchema, createMetadata, organizationId, toAbsoluteUrl } from "@/lib/metadata";

import { getBlogSeo, toIsoDate } from "@/lib/blog-seo";
import { defaultBlogRelatedLinks, relatedLinksByBlogSlug } from "@/lib/related-links";

export const revalidate = 3600;
export const dynamicParams = true;

function formatArticleDate(value) {
  if (!value) return undefined;

  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(value));
}

const contextualLinkTargets = [
  { phrase: "private label clothing", href: "/custom-order" },
  { phrase: "private-label", href: "/custom-order" },
  { phrase: "school uniforms", href: "/products/kids" },
  { phrase: "kidswear", href: "/products/kids" },
  { phrase: "activewear", href: "/products/activewear-shorts" },
  { phrase: "workwear", href: "/products/workwear-uniforms" },
  { phrase: "loungewear", href: "/products/loungewear" },
  { phrase: "hoodies", href: "/products/hoodies" },
  { phrase: "hoodie", href: "/products/hoodies" },
  { phrase: "t-shirts", href: "/products/t-shirts" },
  { phrase: "t-shirt", href: "/products/t-shirts" },
  { phrase: "denim", href: "/products/denim" },
  { phrase: "jackets", href: "/products/jackets" },
  { phrase: "jacket", href: "/products/jackets" },
  { phrase: "caps", href: "/products/caps" },
  { phrase: "MOQs", href: "/blog/understanding-moq-clothing-manufacturing" },
  { phrase: "MOQ", href: "/blog/understanding-moq-clothing-manufacturing" },
  { phrase: "tech pack", href: "/blog/how-to-write-a-tech-pack-guide" },
  { phrase: "screen printing", href: "/blog/embroidery-vs-screen-printing-corporate-uniforms" },
  { phrase: "embroidery", href: "/blog/embroidery-vs-screen-printing-corporate-uniforms" },
  { phrase: "sublimation", href: "/blog/dye-sublimation-printing-explained" },
  { phrase: "OEM", href: "/blog/oem-vs-odm-vs-private-label-apparel" },
  { phrase: "ODM", href: "/blog/oem-vs-odm-vs-private-label-apparel" },
];

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function linkArticleText(text, slug, linkedDestinations) {
  const targets = contextualLinkTargets
    .filter((target) => target.href !== `/blog/${slug}`)
    .sort((left, right) => right.phrase.length - left.phrase.length);
  const matcher = new RegExp(`\\b(?:${targets.map((target) => escapeRegExp(target.phrase)).join("|")})\\b`, "gi");
  const nodes = [];
  let cursor = 0;

  for (const match of text.matchAll(matcher)) {
    const target = targets.find((item) => item.phrase.toLowerCase() === match[0].toLowerCase());
    if (!target || linkedDestinations.has(target.href)) continue;

    nodes.push(text.slice(cursor, match.index));
    nodes.push(<Link href={target.href} key={`${target.href}-${match.index}`}>{match[0]}</Link>);
    linkedDestinations.add(target.href);
    cursor = match.index + match[0].length;
  }

  return nodes.length ? <>{nodes}{text.slice(cursor)}</> : text;
}

function ArticleContent({ content, slug }) {
  const linkedDestinations = new Set();

  return content.map((block, index) => {
    const heading = String(block).match(/^(#{2,3})\s+(.+?)\s*#*$/);
    const key = `${index}-${block}`;

    if (heading?.[1] === "##") return <h2 key={key}>{heading[2]}</h2>;
    if (heading?.[1] === "###") return <h3 key={key}>{heading[2]}</h3>;

    return <p key={key}>{linkArticleText(String(block), slug, linkedDestinations)}</p>;
  });
}

export async function generateStaticParams() {
  const posts = await getPublishedBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const posts = await getPublishedBlogPosts();
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) return {};

  const image = post.cover_image || "/images/osd-logo.png";
  const publishedTime = toIsoDate(post.published_at);
  const modifiedTime = toIsoDate(post.updated_at) || publishedTime;

  return createMetadata({
    ...getBlogSeo(post),
    path: `/blog/${post.slug}`,
    type: "article",
    images: [image],
    category: post.category,
    publishedTime,
    modifiedTime,
    keywords: [post.category, "garment manufacturing", "private label clothing"],
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);
  const relatedPages = relatedLinksByBlogSlug[post.slug] || defaultBlogRelatedLinks;
  const coverImage = post.cover_image || "/images/osd-logo.png";
  const publishedTime = toIsoDate(post.published_at);
  const modifiedTime = toIsoDate(post.updated_at) || publishedTime;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [toAbsoluteUrl(coverImage)],
    author: {
      "@type": "Organization",
      "@id": organizationId,
      name: brand.name,
      url: brand.siteUrl,
    },
    datePublished: publishedTime,
    dateModified: modifiedTime,
    articleSection: post.category,
    mainEntityOfPage: toAbsoluteUrl(`/blog/${post.slug}`),
    publisher: {
      "@type": "Organization",
      "@id": organizationId,
      name: brand.name,
      logo: {
        "@type": "ImageObject",
        url: toAbsoluteUrl(brand.defaultImage),
      },
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <PageHero eyebrow={post.category} title={post.title} text={post.excerpt} highlights={["Insight Article", "Brand Education", "Commercial Context"]} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }]} />
      <section className="section">
        <div className="container two-col-grid">
          <article className="detail-card">
            <p>
              By {brand.name}
              {publishedTime ? (
                <>
                  {" · Published "}
                  <time dateTime={publishedTime}>{formatArticleDate(publishedTime)}</time>
                </>
              ) : null}
            </p>
            <ArticleContent content={post.content} slug={post.slug} />
            <section className="detail-card"><h2>Related pages</h2><ul>{relatedPages.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul></section>
          </article>
          <Reveal className="side-panel">
            <h3>Ready to manufacture?</h3>
            <p>Ready to manufacture? Share your tech pack and quantity and we will send a quotation.</p>
            <Link className="button button--gold button--compact" href="/quote">
              Request a Quote
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
