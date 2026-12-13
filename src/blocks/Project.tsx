import { Arrow } from "../components/Icons";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../content/Projects";
import "../styles/projects.css";

function Project() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section wrap">
      <div className="section-heading">
        <div>
          <h2 id="projects-title">Projects<span>:</span></h2>
          <p>Stuff I'm proud of</p>
        </div>
        <a className="text-link" href="https://github.com/d3nzus?tab=repositories"
          target="_blank" rel="noopener noreferrer">
          More on GitHub <Arrow />
        </a>
      </div>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-y-20">
        {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  );
}

export default Project;
