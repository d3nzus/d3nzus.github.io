import { Link } from "react-router-dom";
import BlogCard from "../components/BlogCard";
import { Arrow } from "../components/Icons";
import { Posts } from "../content/BlogEntries";
import "../styles/blog.css";

function LatestPost() {
  const [latestPost] = Posts;

  return (
    <section id="blog" aria-labelledby="blog-title" className="section wrap">
      <div className="section-heading">
        <div>
          <h2 id="blog-title">Latest post<span>:</span></h2>
          <p>Random thoughts of an aspiring Software Engineer</p>
        </div>
        <Link className="text-link" to="/posts">
          All posts <Arrow />
        </Link>
      </div>
      {latestPost ? (
        <div className="latest-post">
          <BlogCard post={latestPost} />
        </div>
      ) : (
        <p className="blog-empty">No posts yet. Check back soon.</p>
      )}
    </section>
  );
}

export default LatestPost;
