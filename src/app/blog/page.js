import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { getPublishedBlogPosts } from "@/lib/blog-posts";
import { createMetadata, buildBreadcrumbSchema, brand, organizationId } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Apparel Sourcing & Manufacturing Guides | OSD Apparels",
  description:
    "Practical guides to private label clothing, garment sourcing from Pakistan, production planning, quality checks and export for fashion brands worldwide.",
  path: "/blog",
  keywords: [
    "garment manufacturing blog",
    "private label clothing insights",
    "fashion production guide",
  ],
});

export const revalidate = 3600;

const postImages = {
  "private-label-clothing-manufacturing-pakistan": "/images/factory-overview.png",
  "coord-sets-trend-guide-2026": "/images/hero-menswear.png",
  "kidswear-manufacturing-guide-pakistan": "/images/hero-kidswear.png",
};

const fallbackImages = [
  "/images/hero-factory.png",
  "/images/CottonLinen.png",
  "/images/streetwear.jpeg",
  "/images/Outfits.png",
  "/images/Jackets.png",
  "/images/Kids.png",
];

function getPostImage(post, index) {
  if (post.cover_image) return post.cover_image;
  return postImages[post.slug] || fallbackImages[index % fallbackImages.length];
}

export default async function BlogPage() {
  const blogPosts = await getPublishedBlogPosts();
  const posts = blogPosts.map((post, index) => ({
    ...post,
    visual: getPostImage(post, index),
  }));
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${brand.name} Blog`,
    url: `${brand.siteUrl}/blog`,
    description:
      "Educational apparel manufacturing content for buyers, founders, retailers, and private-label brands.",
    publisher: {
      "@type": "Organization",
      "@id": organizationId,
      name: brand.name,
      logo: {
        "@type": "ImageObject",
        url: `${brand.siteUrl}${brand.defaultImage}`,
      },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema).replace(/</g, "\\u003c") }} />
      <PageHero
        eyebrow="Blog"
        title="Apparel sourcing and manufacturing guides for fashion brands."
        text="Practical guides on private label clothing, garment sourcing from Pakistan, production planning and export for fashion brands."
      />
      <section className="section">
        <div className="container blog-grid">
          <h2 className="visually-hidden">Latest apparel manufacturing articles</h2>
          {posts.map((post, index) => (
            <Reveal className="blog-card" delay={index * 0.05} key={post.slug}>
              <div className="blog-card__media">
                <Image
                  src={post.visual}
                  alt={post.title}
                  fill
                  sizes="(max-width: 720px) 100vw, (max-width: 1080px) 50vw, 33vw"
                  className="blog-card__image"
                />
              </div>
              <p className="section-eyebrow">{post.category}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link className="button button--outline button--compact" href={`/blog/${post.slug}`}>
                Read Full Article
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
