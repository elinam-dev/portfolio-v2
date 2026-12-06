import type { Block, Link as L, Project } from "@/content/site";
import { AccraClock, Reveal, ScrollCard, SiteShot, TextRotate } from "./Motion";

const ext = (href: string) => href.startsWith("http");
const pad = (n: number) => String(n).padStart(2, "0");

function A({ l, className }: { l: L; className?: string }) {
  return (
    <a href={l.href} className={className} {...(ext(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {l.label}
      {ext(l.href) && <span aria-hidden="true"> ↗</span>}
    </a>
  );
}

function Intro({ b }: { b: Extract<Block, { type: "intro" }> }) {
  return (
    <header className="intro wrap">
      <div className="topbar mono">
        <span>
          <span className="dot" aria-hidden="true" /> {b.status}
        </span>
        <span className="hide-sm">5.60° N, 0.19° W · Accra · <AccraClock /></span>
      </div>
      <h1 className="name">{b.name}</h1>
      <div className="intro-mid">
        <p className="line">
          {b.before} <TextRotate words={b.words} /> <br className="hide-sm" />
          {b.after}
        </p>
        <dl className="facts">
          <div><dt className="mono">Shipping since</dt><dd>2020</dd></div>
          <div><dt className="mono">Live products</dt><dd>4+</dd></div>
          <div><dt className="mono">Based in</dt><dd>Accra</dd></div>
        </dl>
      </div>
      <div className="intro-foot">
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

function Tags({ p }: { p: Project }) {
  return (
    <ul className="tags mono" aria-label="Built with">
      {p.stack.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

function Featured({ p }: { p: Project }) {
  const site = p.links[0];
  return (
    <ScrollCard
      after={
        <div className="feat-body">
          <p>{p.built}</p>
          <Tags p={p} />
          <p className="p-links">{p.links.map((l) => <A key={l.href} l={l} />)}</p>
        </div>
      }
      title={
        <div className="feat-head">
          <p className="mono label">01 · Featured · {p.kind}, {p.year}</p>
          <h3 className="feat-name">{p.name}</h3>
          <p className="feat-problem">{p.problem}</p>
        </div>
      }
    >
      <div className="browser">
        <div className="chrome mono" aria-hidden="true">
          <span className="lights"><i /><i /><i /></span>
          <span className="addr">{site.href.replace("https://", "")}</span>
        </div>
        <SiteShot
          url={site.href}
          label={p.name}
          fallback={
            <div className="spec">
              <p className="mono">Live store · {site.href.replace("https://", "")}</p>
              <p className="spec-big">{p.name}</p>
              <ul className="spec-list mono">
                {["Paystack: MoMo + card", "Nationwide delivery", "Pay on delivery, Accra", "Loyalty points", "Referrals", "Promo codes", "Back-in-stock alerts", "Repair requests", "Admin dashboard"].map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          }
        />
      </div>
    </ScrollCard>
  );
}

function Work({ b }: { b: Extract<Block, { type: "work" }> }) {
  const featured = b.projects.find((p) => p.featured);
  const rest = b.projects.filter((p) => !p.featured);
  return (
    <section id={b.id} className="section" aria-labelledby={`${b.id}-h`}>
      <div className="wrap sec-head">
        <h2 id={`${b.id}-h`}>{b.heading}</h2>
        <p className="lead">{b.lead}</p>
      </div>
      {featured && (
        <div className="wrap">
          <Featured p={featured} />
        </div>
      )}
      <ol className="wrap projects">
        {rest.map((p, i) => (
          <Reveal as="li" key={p.name} className="project">
            <p className="mono num">{pad(i + (featured ? 2 : 1))}</p>
            <div className="p-head">
              <h3>{p.name}</h3>
              <p className="mono p-kind">
                {p.kind} · {p.year}
              </p>
            </div>
            <div className="p-body">
              <p className="p-problem">{p.problem}</p>
              <p>{p.built}</p>
              <Tags p={p} />
              {p.links.length > 0 && <p className="p-links">{p.links.map((l) => <A key={l.href} l={l} />)}</p>}
            </div>
          </Reveal>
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
        {b.roles.map((r, i) => (
          <Reveal as="li" key={r.title} className="role" delay={i * 0.05}>
            <p className="mono r-when">{r.when}</p>
            <div>
              <h3>{r.title}</h3>
              <p className="r-org">{r.org}</p>
              <ul className="r-points">
                {r.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function Stack({ b }: { b: Extract<Block, { type: "stack" }> }) {
  const all = b.groups.flatMap((g) => g.items);
  return (
    <section id={b.id} className="section stack-sec" aria-labelledby={`${b.id}-h`}>
      <div className="wrap">
        <h2 id={`${b.id}-h`}>{b.heading}</h2>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[...all, ...all].map((s, i) => (
            <span key={i}>{s}<b>✦</b></span>
          ))}
        </div>
      </div>
      <dl className="wrap stack">
        {b.groups.map((g) => (
          <div key={g.label}>
            <dt className="mono">{g.label}</dt>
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
        <p className="mono label light">{b.heading}</p>
        <h2 id={`${b.id}-h`} className="big">Let&rsquo;s build something people use.</h2>
        <p className="lead">{b.line}</p>
        {b.email && (
          <a className="email" href={`mailto:${b.email}`}>
            {b.email} <span aria-hidden="true">→</span>
          </a>
        )}
        <p className="c-links">{b.links.map((l) => <A key={l.href} l={l} />)}</p>
        <p className="mono small">© {new Date().getFullYear()} Katey Elinam · Built with Next.js and Motion · Accra, Ghana</p>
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
