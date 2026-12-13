import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { experiments, projects } from "./projects";
import type { Kind, Project } from "./projects";
import { ProjectModal } from "./ProjectModal";
import { ExternalIcon } from "./icons";

type Filter = "all" | Kind;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "work", label: "Work" },
  { id: "play", label: "Play" },
];

const resume = `${import.meta.env.BASE_URL}files/James_Carmichael_-_Resume.pdf`;

const idFromHash = () => {
  const id = window.location.hash.slice(1);
  return projects.some((p) => p.id === id) ? id : null;
};

export function App() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(idFromHash);

  // The open project lives in the URL hash, so links work and Back closes the modal.
  useEffect(() => {
    const sync = () => setOpen(idFromHash());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const openProject = (id: string) => {
    history.pushState({ modal: true }, "", `#${id}`);
    setOpen(id);
  };

  const closeProject = () => {
    if (history.state?.modal) history.back();
    else history.replaceState(null, "", window.location.pathname + window.location.search);
    setOpen(null);
  };

  const visible = projects.filter((p) => filter === "all" || p.kind === filter);
  const count = (f: Filter) => projects.filter((p) => f === "all" || p.kind === f).length;
  const current = projects.find((p) => p.id === open) ?? null;

  return (
    <div className="page">
      <nav className="topnav" aria-label="Links">
        <a href="#about">About</a>
        <a href={resume} target="_blank" rel="noopener">Résumé</a>
        <a href="https://github.com/updownupdown" target="_blank" rel="noopener">GitHub</a>
        <a href="https://www.linkedin.com/in/james-carmichael-2796b3b6/" target="_blank" rel="noopener">LinkedIn</a>
      </nav>

      <header className="hero">
        <h1>James Carmichael</h1>
        <p className="hero__title">Sr. UX Designer &amp; Developer</p>
        <p className="hero__city">Kitchener, Ontario</p>
        <p className="hero__tagline">Thoughtful designs, from requirements to build.</p>
      </header>

      <main>
        <div className="filter" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label} <span className="filter__count">{count(f.id)}</span>
            </button>
          ))}
        </div>

        <section className="grid" aria-label="Projects">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => openProject(p.id)} />
          ))}
        </section>

        {filter !== "work" && (
          <section className="experiments" aria-labelledby="experiments-heading">
            <h2 id="experiments-heading">Earlier experiments</h2>
            <div className="experiments__list">
              {experiments.map((e) => (
                <a key={e.name} href={e.url} target="_blank" rel="noopener" className="experiment">
                  <img src={e.thumb} alt="" loading="lazy" width={72} height={54} />
                  {e.name}
                  <ExternalIcon />
                </a>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer id="about" className="about">
        <h2>About</h2>
        <div className="about__body">
          <p>
            I own UX for surgical planning and navigation software at Intellijoint Surgical, from the first
            conversation with surgeons to the React code that ships. Before that: product design at Texada, and ten
            years of freelance web design and development.
          </p>
          <p>
            I build games and tools on the side, directing AI coding tools through specs, design studies and review.
            Away from the screen: cycling, hiking, gardening, cooking and music.
          </p>
          <a href="mailto:jamescarmichael519@gmail.com">jamescarmichael519@gmail.com</a>
        </div>
      </footer>

      {current && <ProjectModal key={current.id} project={current} onClose={closeProject} />}
    </div>
  );
}

function ProjectCard({ project: p, onOpen }: { project: Project; onOpen: () => void }) {
  const style = { "--bg": p.bg, "--accent": p.accent } as CSSProperties;
  return (
    <article id={p.id} className="card" style={style}>
      <button type="button" className="card__button" aria-haspopup="dialog" onClick={onOpen}>
        <div className="card__media">
          <Cover project={p} />
        </div>
        <div className="card__head">
          <div>
            <span className="card__kicker">{p.kicker}</span>
            <span className="card__name">{p.name}</span>
          </div>
          <span className="card__chevron" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </button>
    </article>
  );
}

function Cover({ project: p }: { project: Project }) {
  const c = p.cover;
  if (c.frame === "phone") {
    return (
      <div className="cover cover--phone">
        <div className="phone"><img src={c.src} alt={c.alt} width={c.w} height={c.h} /></div>
      </div>
    );
  }
  return (
    <div className="cover cover--screen">
      <img src={c.src} alt={c.alt} width={c.w} height={c.h} />
    </div>
  );
}
