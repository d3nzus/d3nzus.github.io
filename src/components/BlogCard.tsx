import { Link } from "react-router-dom";
import type { BlogEntry } from "../types";
import { postSlug } from "../lib/blog";
import { Arrow } from "./Icons";

function BlogCard({ post }: { post: BlogEntry }) {
  const { display_img, title, date, short_description } = post;

  return (
    <article className="blog-card">
      <p className="blog-date"><time>{date}</time></p>
      <img src={display_img}/>
      <h3>
        <Link className="blog-card-link" to={`/posts/${postSlug(post)}`}>
          {title}
        </Link>
      </h3>
      
      <p className="blog-card-summary">{short_description}</p>
      <span className="blog-more" aria-hidden="true">
        Read post <Arrow />
      </span>
    </article>
  );
}

export default BlogCard;
