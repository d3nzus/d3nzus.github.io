import { useEffect, useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import BlogCard from "../components/BlogCard";
import Header from "../components/Header";
import { Arrow } from "../components/Icons";
import { Posts } from "../content/BlogEntries";
import "../styles/blog.css";

function BlogBrowse() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    document.title = "Blog — Renz Frederick P. Bañas";
  }, []);

  return (
    <div className="blog-page">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" className="wrap blog-main">
        <div className="blog-hero">
          <h1>Blog<span>:</span></h1>
          <p>Random thoughts of a 20 year old software developer</p>
        </div>
        <section aria-label="All posts">
          {Posts.length === 0 ? (
            <p className="blog-empty">No posts yet. Check back soon.</p>
          ) : (
            <ul className="blog-grid">
              {Posts.map((post) => (
                <li key={post.title}>
                  <BlogCard post={post} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <footer className="wrap footer-line">
        <small>© {new Date().getFullYear()} Renz Frederick P. Bañas</small>
        <Link to="/">Back home <Arrow className="arrow-up" /></Link>
      </footer>
    </div>
  );
}

export default BlogBrowse;
