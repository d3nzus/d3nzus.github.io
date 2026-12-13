import type { Project } from "../types";
import { Arrow } from "./Icons";

function ProjectCard({ project }: { project: Project }) {
  const { name, image, tags, description, gitLink, pageLink } = project;
  return (
    <article className="project">
      <img className="project-preview" src={image} alt={`${name} screenshot`}
        width="1920" height="1080" loading="lazy" decoding="async" />
      <h3>{name}</h3>
      <p>{description}</p>
      <ul aria-label="Technologies">
        {tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
      <div className="flex flex-wrap gap-x-6">
        {pageLink && (
          <a className="text-link" href={pageLink} target="_blank" rel="noopener noreferrer">
            View Site<span className="sr-only"> for {name}</span> <Arrow />
          </a>
        )}
        <a className="text-link" href={gitLink} target="_blank" rel="noopener noreferrer">
          View Repository<span className="sr-only"> for {name}</span> <Arrow />
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
