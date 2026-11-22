import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import { blogPosts as fallbackBlogPosts } from "@/data/site";
import { isRetiredBlogSlug } from "@/lib/retired-blog-routes";

let cachedPublicClient;

function getPublicBlogClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  if (!cachedPublicClient) {
    cachedPublicClient = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }

  return cachedPublicClient;
}

function normalizeContent(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  return String(value || "")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function mapStaticPost(post) {
  return {
    id: post.slug,
    slug: post.slug,
    title: post.title,
    category: post.category,
    excerpt: post.excerpt,
    content: post.content,
    cover_image: "",
    published: true,
    published_at: post.date,
  };
}

export const getPublishedBlogPosts = cache(async function getPublishedBlogPosts() {
  const supabase = getPublicBlogClient();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("published", true)
        .order("published_at", { ascending: false, nullsFirst: false });

      if (!error && data?.length) {
        return data
          .filter((post) => !isRetiredBlogSlug(post.slug))
          .map((post) => ({
            ...post,
            content: normalizeContent(post.content),
          }));
      }
    } catch (error) {
      console.error("Falling back to static blog posts:", error);
    }
  }

  return fallbackBlogPosts.map(mapStaticPost).filter((post) => !isRetiredBlogSlug(post.slug));
});

export async function getPublishedBlogPostBySlug(slug) {
  const posts = await getPublishedBlogPosts();
  const post = posts.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  return post;
}
