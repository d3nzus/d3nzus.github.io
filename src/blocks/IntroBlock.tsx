import {
  siC, siCss, siDotnet, siFigma, siGithub, siHtml5, siIntel, siLinux, siMysql,
  siNestjs, siNextdotjs, siOpenjdk, siPython, siReact, siRust, siScikitlearn,
  siSupabase, siTailwindcss, siTypescript, siVite,
} from "simple-icons";
import HeroNet from "../components/HeroNet";
import { Arrow, BrandIcon } from "../components/Icons";
import Socials from "../components/Socials";
import "../styles/intro.css";

const technologies = {
  Languages: [
    siTypescript, siRust, siHtml5, { path: siCss.path, title: "CSS3" }, siPython, siC,
    { path: siDotnet.path, title: "C#" }, { path: siOpenjdk.path, title: "Java" },
    { path: siMysql.path, title: "SQL" }, { path: siIntel.path, title: "x86 Assembly" },
  ],
  "Frameworks & Libraries": [
    siReact, siNextdotjs, siNestjs, siVite, siTailwindcss,
    { path: siPython.path, title: "Tkinter" }, siScikitlearn,
  ],
  Tools: [siFigma, siGithub, siSupabase, { path: siLinux.path, title: "WSL" }],
};

function IntroBlock() {
  return (
    <section aria-labelledby="intro-title">
      <HeroNet />
      <div className="hero wrap">
        <picture className="portrait">
          <source
            type="image/webp"
            srcSet="/portrait-320.webp 320w, /portrait-480.webp 480w, /portrait-640.webp 640w, /portrait-960.webp 960w, /portrait-1146.webp 1146w"
            sizes="(min-width: 1500px) 700px, (min-width: 800px) 47vw, (min-width: 520px) 480px, 94vw"
          />
          <img
            src="/portrait-960.png"
            alt="Portrait of Renz Frederick P. Bañas"
            width="1146"
            height="1382"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <h1 id="intro-title">Renz <span>Bañas</span></h1>
        <div className="hero-role">
          <p className="location">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.75" />
            </svg>
            Iloilo City, Philippines
          </p>
          <p className="role">Software <br />Developer</p>
          <Socials />
        </div>
        <div className="hero-bio">
          <p>
            I'm Renz. I care about building accessible, open-source technology and using computer science to benefit people.
          </p>
          <a className="button" href="#projects">
            View projects <span><Arrow className="arrow-down" /></span>
          </a>
        </div>
      </div>
      <section className="technologies wrap" aria-label="Technologies I use">
        {Object.entries(technologies).map(([category, items]) => (
          <div className="tech-group" key={category}>
            <h2>{category}</h2>
            <ul className="tech-list">
              {items.map(({ title, path }) => (
                <li key={title}><BrandIcon path={path} />{title}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </section>
  );
}

export default IntroBlock;
