import { useState } from "react";
import { data } from "../components/Experiences";
import ExperienceSection from "./ExperienceSection";
import SkillsSection from "./SkillsSection";

const About = () => {
  const [clicked, setClicked] = useState(1);

  const toggle = (section) => {
    setClicked((current) => (current === section ? null : section));
  };

  return (
    <main className="page about-sect">
      <div className="title-sect reveal">
        <span className="about-line" aria-hidden="true" />
        <h1 className="about-title">About Me</h1>
      </div>

      <h2 className="about-greeting reveal delay-1">
        Hello, I’m <span className="about-name">Awe Oluwabambi</span>
      </h2>
      <p className="about-summ reveal delay-2">
        I’m a fullstack developer with industry experience building responsive,
        well-functional web applications end to end. Based in Lagos, Nigeria, I
        focus on creating interactive digital experiences for brands and
        industry leaders — with clarity, craft, and attention to detail.
      </p>

      <div className="xp-sect reveal delay-3">
        <div className={`accordion-panel${clicked === 1 ? " open" : ""}`}>
          <button
            className="a-title"
            type="button"
            aria-expanded={clicked === 1}
            onClick={() => toggle(1)}
          >
            Experience
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
          <div
            className={clicked === 1 ? "items show" : "items"}
            aria-hidden={clicked !== 1}
          >
            {data.map((item) => (
              <ExperienceSection key={item.id} {...item} />
            ))}
          </div>
        </div>

        <div className={`accordion-panel${clicked === 2 ? " open" : ""}`}>
          <button
            className="a-title"
            type="button"
            aria-expanded={clicked === 2}
            onClick={() => toggle(2)}
          >
            Skills
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
          <div
            className={clicked === 2 ? "items show" : "items"}
            aria-hidden={clicked !== 2}
          >
            <SkillsSection />
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
