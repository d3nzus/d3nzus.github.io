import { Posts } from "../content/BlogEntries";
import type { BlogEntry } from "../types";

/** Turn a post title into a URL-friendly slug. */
export function slugify(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function postSlug(post: BlogEntry) {
  return slugify(post.title);
}

export function findPost(slug: string) {
  return Posts.find((post) => postSlug(post) === slug);
}

/** Public assets are served from the site root; content may write "public/...". */
export function publicAsset(path: string) {
  return path.replace(/^\/?public\//, "/");
}
