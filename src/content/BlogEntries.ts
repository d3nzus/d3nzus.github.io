import rustExperience from "public-raw:blog_content/rust_experience.txt";
import type { BlogEntry } from "../types";

export const Posts: BlogEntry[] = [
  {
    display_img: "/blog-images/rust_experience.png",
    title: "Should you join the Rustaceans?",
    date: "December 13, 2026",
    short_description: "My thoughts on the Rust Programming Language after 5 months of learning the language",
    entry: rustExperience,
  },
];
