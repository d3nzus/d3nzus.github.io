import { useLayoutEffect } from "react";
import Achievements from "../blocks/Achievements";
import Education from "../blocks/Education";
import IntroBlock from "../blocks/IntroBlock";
import LatestPost from "../blocks/LatestPost";
import Project from "../blocks/Project";
import Header from "../components/Header";
import { Arrow } from "../components/Icons";

function Home() {
  useLayoutEffect(() => {
    document.title = "Renz Frederick P. Bañas — Student Web Developer";
    // On a direct visit, the browser can look for the fragment before React renders it.
    const target = window.location.hash.slice(1);
    if (target) document.getElementById(target)?.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div id="home">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <IntroBlock />
        <LatestPost />
        <Project />
        <Achievements />
        <Education />
      </main>
      <footer className="wrap footer-line">
        <small>© {new Date().getFullYear()} Renz Frederick P. Bañas</small>
        <a href="#home">Back to top <Arrow className="arrow-up" /></a>
      </footer>
    </div>
  );
}

export default Home;
