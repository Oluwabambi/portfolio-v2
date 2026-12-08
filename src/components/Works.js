import { data } from "./WorksList";

const Works = () => {
  return (
    <main className="page works-sect">
      <div className="title-sect reveal">
        <span className="about-line" aria-hidden="true" />
        <h1 className="about-title">Selected Work</h1>
      </div>
      <p className="section-lead reveal delay-1">
        A few projects I’ve shipped as a fullstack developer — product interfaces,
        APIs, marketing sites, and tools built with care for performance and clarity.
      </p>

      <div className="works">
        {data.map((work, index) => (
          <article
            key={work.id}
            className="work"
            data-aos="fade-up"
            data-aos-delay={Math.min(index * 80, 240)}
          >
            <div className="work-img">
              <img src={work.src} alt={`${work.name} preview`} />
            </div>
            <div className="work-info">
              <h5>{work.name}</h5>
              <p>{work.summary}</p>
              <div className="work-tools">
                {work.tools.map((tool) => (
                  <span key={tool.id} className="badge-bg">
                    {tool.name}
                  </span>
                ))}
              </div>
              <a
                href={work.link}
                rel="noreferrer"
                target="_blank"
                className="site-link"
              >
                Visit site
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Works;
