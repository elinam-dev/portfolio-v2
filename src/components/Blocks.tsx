import type { Block, Link as L } from "@/content/site";
import { Terrain } from "./Terrain";

const ext = (href: string) => href.startsWith("http");

function A({ l, className }: { l: L; className?: string }) {
  return (
    <a href={l.href} className={className} {...(ext(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {l.label}
    </a>
  );
}

function Intro({ b }: { b: Extract<Block, { type: "intro" }> }) {
  return (
    <header className="intro">
      <Terrain />
      <div className="wrap intro-text">
        <p className="who">{b.name}</p>
        <h1>{b.line}</h1>
        <p className="detail">{b.detail}</p>
        <nav className="intro-links" aria-label="Contact and profiles">
          {b.links.map((l, i) => (
            <A key={l.href} l={l} className={i === 0 ? "btn" : "plain"} />
          ))}
        </nav>
      </div>
    </header>
  );
}

function Work({ b }: { b: Extract<Block, { type: "work" }> }) {
  return (
    <section id={b.id} className="wrap section" aria-labelledby={`${b.id}-h`}>
      <h2 id={`${b.id}-h`}>{b.heading}</h2>
      <p className="lead">{b.lead}</p>
      <ol className="projects">
        {b.projects.map((p) => (
          <li key={p.name} className="project">
            <div className="p-head">
              <h3>{p.name}</h3>
              <p className="p-kind">
                {p.kind}, {p.year}
              </p>
            </div>
            <div className="p-body">
              <p>{p.problem}</p>
              <p>{p.built}</p>
              <ul className="tags" aria-label="Built with">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {p.links.length > 0 && (
                <p className="p-links">
                  {p.links.map((l) => (
                    <A key={l.href} l={l} />
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Experience({ b }: { b: Extract<Block, { type: "experience" }> }) {
  return (
    <section id={b.id} className="wrap section" aria-labelledby={`${b.id}-h`}>
      <h2 id={`${b.id}-h`}>{b.heading}</h2>
      <ul className="roles">
        {b.roles.map((r) => (
          <li key={r.title} className="role">
            <p className="r-when">{r.when}</p>
            <div>
              <h3>{r.title}</h3>
              <p className="r-org">{r.org}</p>
              <ul className="r-points">
                {r.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Stack({ b }: { b: Extract<Block, { type: "stack" }> }) {
  return (
    <section id={b.id} className="wrap section" aria-labelledby={`${b.id}-h`}>
      <h2 id={`${b.id}-h`}>{b.heading}</h2>
      <dl className="stack">
        {b.groups.map((g) => (
          <div key={g.label}>
            <dt>{g.label}</dt>
            <dd>{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Contact({ b }: { b: Extract<Block, { type: "contact" }> }) {
  return (
    <footer id={b.id} className="contact" aria-labelledby={`${b.id}-h`}>
      <div className="wrap">
        <h2 id={`${b.id}-h`}>{b.heading}</h2>
        <p className="lead">{b.line}</p>
        <a className="email" href={`mailto:${b.email}`}>
          {b.email}
        </a>
        <p className="c-links">
          {b.links.map((l) => (
            <A key={l.href} l={l} />
          ))}
        </p>
        <p className="small">Built with Next.js and Three.js. Accra, Ghana.</p>
      </div>
    </footer>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    switch (b.type) {
      case "intro":
        return <Intro key={i} b={b} />;
      case "work":
        return <Work key={i} b={b} />;
      case "experience":
        return <Experience key={i} b={b} />;
      case "stack":
        return <Stack key={i} b={b} />;
      case "contact":
        return <Contact key={i} b={b} />;
    }
  });
}
