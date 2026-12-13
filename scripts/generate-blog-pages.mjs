/**
 * Generate static HTML pages for every blog post after `vite build`.
 *
 * The site is a client-rendered SPA, so social crawlers (Discord, Slack,
 * iMessage, X, Facebook) never see meta tags added by React. This script
 * rewrites the built index.html into dist/posts/<slug>/index.html with the
 * post's display_img, title, and description in the Open Graph/Twitter tags.
 * GitHub Pages serves those files directly, and the SPA boots normally on
 * top of them.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

const SITE_URL = "https://d3nzus.github.io";
const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const PUBLIC = path.join(ROOT, "public");
const AUTHOR = "Renz Frederick P. Bañas";

const MONTHS = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function setTitle(html, title) {
  return html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
}

function setCanonical(html, url) {
  return html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
  );
}

/** Replace a meta tag by attribute + key, or append it when missing. */
function setMeta(html, attr, key, content) {
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`;
  const pattern = new RegExp(`<meta\\b[^>]*\\b${attr}="${key}"[^>]*>`);
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function removeMeta(html, attr, key) {
  return html.replace(new RegExp(`\\s*<meta\\b[^>]*\\b${attr}="${key}"[^>]*>`), "");
}

/** ISO date (UTC) from the human-readable post date, e.g. "December 13, 2026". */
function isoDate(value) {
  const match = value.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (!match) return undefined;
  const month = MONTHS[match[1].toLowerCase()];
  if (month === undefined) return undefined;
  return new Date(Date.UTC(Number(match[3]), month, Number(match[2])))
    .toISOString()
    .slice(0, 10);
}

/** Read intrinsic dimensions for the preview image so crawlers can render it. */
async function imageSize(publicPath) {
  let buffer;
  try {
    buffer = await readFile(path.join(PUBLIC, publicPath.replace(/^\/+/, "")));
  } catch {
    return undefined;
  }

  if (buffer.length > 24 && buffer.toString("ascii", 1, 4) === "PNG") {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }

  if (buffer.length > 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buffer[offset + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        offset += 2;
        continue;
      }
      const length = buffer.readUInt16BE(offset + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return {
          height: buffer.readUInt16BE(offset + 5),
          width: buffer.readUInt16BE(offset + 7),
        };
      }
      offset += 2 + length;
    }
    return undefined;
  }

  if (
    buffer.length > 30 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    const format = buffer.toString("ascii", 12, 16);
    if (format === "VP8X") {
      return {
        width: 1 + buffer.readUIntLE(24, 3),
        height: 1 + buffer.readUIntLE(27, 3),
      };
    }
    if (format === "VP8 ") {
      return {
        width: buffer.readUInt16LE(26) & 0x3fff,
        height: buffer.readUInt16LE(28) & 0x3fff,
      };
    }
    if (format === "VP8L") {
      const bits = buffer.readUInt32LE(21);
      return {
        width: (bits & 0x3fff) + 1,
        height: ((bits >> 14) & 0x3fff) + 1,
      };
    }
  }

  return undefined;
}

/** Relative asset URLs (base: "") must become root-relative on nested pages. */
function rootRelative(html) {
  return html.replace(/(href|src)="\.\//g, '$1="/');
}

async function buildPostPage(template, post, slug, publicAsset) {
  const url = `${SITE_URL}/posts/${slug}`;
  const imagePath = post.display_img
    ? publicAsset(post.display_img)
    : "/project-images/portfolio.jpg";
  const image = `${SITE_URL}${imagePath}`;
  const title = `${post.title} — ${AUTHOR}`;
  const imageAlt = `${post.title} cover image`;
  const size = await imageSize(imagePath);

  // The portrait preload only applies to the home page and would 404 at this depth.
  let html = template.replace(/\s*<link\s+rel="preload"[\s\S]*?\/>/, "");
  html = setTitle(html, title);
  html = setCanonical(html, url);
  html = setMeta(html, "name", "description", post.short_description);

  html = setMeta(html, "property", "og:type", "article");
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", post.short_description);
  html = setMeta(html, "property", "og:image", image);
  html = setMeta(html, "property", "og:image:alt", imageAlt);

  html = setMeta(html, "name", "twitter:card", "summary_large_image");
  html = setMeta(html, "name", "twitter:title", title);
  html = setMeta(html, "name", "twitter:description", post.short_description);
  html = setMeta(html, "name", "twitter:image", image);
  html = setMeta(html, "name", "twitter:image:alt", imageAlt);

  if (size) {
    html = setMeta(html, "property", "og:image:width", String(size.width));
    html = setMeta(html, "property", "og:image:height", String(size.height));
  } else {
    html = removeMeta(html, "property", "og:image:width");
    html = removeMeta(html, "property", "og:image:height");
  }

  return rootRelative(html);
}

async function updateSitemap(posts) {
  const file = path.join(DIST, "sitemap.xml");
  let xml;
  try {
    xml = await readFile(file, "utf8");
  } catch {
    return;
  }

  const entries = posts
    .map(({ slug, lastmod }) => ({
      loc: `${SITE_URL}/posts/${slug}`,
      lastmod,
    }))
    .filter(({ loc }) => !xml.includes(`<loc>${loc}</loc>`));

  if (entries.length === 0) return;

  const block = entries
    .map(
      ({ loc, lastmod }) =>
        `  <url>\n    <loc>${loc}</loc>\n` +
        (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : "") +
        "    <changefreq>yearly</changefreq>\n    <priority>0.8</priority>\n  </url>",
    )
    .join("\n");

  await writeFile(file, xml.replace("</urlset>", `${block}\n</urlset>`));
}

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

let posts;
let postSlug;
let publicAsset;
try {
  ({ postSlug, publicAsset } = await server.ssrLoadModule("/src/lib/blog.ts"));
  ({ Posts: posts } = await server.ssrLoadModule("/src/content/BlogEntries.ts"));
} finally {
  await server.close();
}

const template = await readFile(path.join(DIST, "index.html"), "utf8");
const sitemapPosts = [];

for (const post of posts) {
  const slug = postSlug(post);
  const html = await buildPostPage(template, post, slug, publicAsset);
  const outDir = path.join(DIST, "posts", slug);
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, "index.html"), html);
  sitemapPosts.push({ slug, lastmod: isoDate(post.date) });
  console.log(`generated posts/${slug}/index.html`);
}

await updateSitemap(sitemapPosts);
