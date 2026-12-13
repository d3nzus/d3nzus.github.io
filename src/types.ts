export type Project = {
  name: string;
  description: string;
  image: string;
  gitLink: string;
  pageLink?: string;
  tags: string[];
};

export type BlogEntry = {
  display_img: string;
  title: string;
  date: string;
  short_description: string; // displayed on the blog browse card
  entry: string; // intended to be in HTML
};

