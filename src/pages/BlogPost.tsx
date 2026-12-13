import { useLayoutEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import { Arrow } from "../components/Icons";
import { findPost, publicAsset } from "../lib/blog";
import { NotFound } from "./ErrorPage";
import "../styles/blog.css";

function BlogPost() {
  const { slug = "" } = useParams();
  const post = findPost(slug);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  useLayoutEffect(() => {
    document.title = post
      ? `${post.title} — Renz Frederick P. Bañas`
      : "Post not found — Renz Frederick P. Bañas";
  }, [post]);

  if (!post) {
    return (
      <div className="blog-page">
        <Header />
        <NotFound />
      </div>
    );
  }

  return (
    <div className="blog-page">
      {post.display_img && (
        <div
          className="blog-post-bg"
          aria-hidden="true"
          style={{ backgroundImage: `url("${publicAsset(post.display_img)}")` }}
        />
      )}
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" className="wrap">
        <article className="blog-post">
          <Link className="blog-back" to="/posts">
            <span aria-hidden="true">←</span> All posts
          </Link>
          <h1>{post.title}</h1>
          <p>{post.short_description}</p>
          <p className="blog-date"><time>{post.date}</time></p>
          
          {/* Content is authored locally in src/content/BlogEntries.ts. */}
          <div className="blog-content" dangerouslySetInnerHTML={{ __html: post.entry }} />
        </article>
      </main>
      <footer className="wrap footer-line">
        <small>© {new Date().getFullYear()} Renz Frederick P. Bañas</small>
        <Link to="/posts">More posts <Arrow /></Link>
      </footer>
    </div>
  );
}

export default BlogPost;
