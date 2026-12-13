import { siGithub, siInstagram } from "simple-icons";
import { BrandIcon } from "./Icons";

const profiles = [
  { name: "GitHub", href: "https://github.com/d3nzus", icon: siGithub.path },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/renz-banas",
    icon: "M2 1h20a1 1 0 0 1 1 1v20a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Zm2.2 8v10.8h3.3V9Zm1.66-5.5a1.95 1.95 0 1 0 0 3.9 1.95 1.95 0 0 0 0-3.9ZM10 9v10.8h3.3v-5.35c0-1.4.26-2.7 2-2.7 1.7 0 1.75 1.55 1.75 2.8v5.25h3.3v-5.94c0-2.92-.65-5.11-3.99-5.11-1.61 0-2.71.89-3.16 1.74h-.05V9Z",
  },
  { name: "Instagram", href: "https://www.instagram.com/d3nzus", icon: siInstagram.path },
];

function Socials() {
  return (
    <ul className="socials" aria-label="Contact Renz">
      <li>
        <a href="mailto:d3nzus@gmail.com" aria-label="Email Renz" title="d3nzus@gmail.com">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="m3 6 9 7 9-7" />
          </svg>
        </a>
      </li>
      {profiles.map(({ name, href, icon }) => (
        <li key={name}>
          <a aria-label={name} title={name} href={href} target="_blank" rel="noopener noreferrer">
            <BrandIcon path={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default Socials;
