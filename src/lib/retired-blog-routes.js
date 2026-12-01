export const retiredBlogRedirects = {};

export function isRetiredBlogSlug(slug) {
  return Object.hasOwn(retiredBlogRedirects, slug);
}
