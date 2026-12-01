import Link from "next/link";
import Image from "next/image";

const projects = [
  { title: "Telefónica", type: "OTT · 10-foot UI", href: "/work/telefonica", status: "NDA protected", company: "Telefónica", visual: "tv", caption: "Global OTT · Product systems" },
  { title: "Mediaset", type: "Cross-border migration", href: "/work/mediaset", status: "NDA protected", company: "Mediaset", visual: "stream", caption: "Spain × Italy · Platform migration" },
  { title: "Hogami", type: "Marketplace", href: "/work/hogami", status: "In production · Live product", company: "Leroy Merlin", visual: "home", caption: "Home services · Marketplace" },
  { title: "Evolver", type: "B2B SaaS", href: "/work/evolver", status: "Shipped · B2B", company: "Evolver", visual: "editorial", caption: "Editorial · Workflow platform" },
];

const advantages = [
  ["01", "Figma-to-multiplatform prototyping", "Interactive Web, mobile and 10-foot TV prototypes to validate real states, focus behavior and edge cases before engineering commits."],
  ["02", "Zero-drift design systems", "Automated token audits, component version diffs and release changelogs that protect consistency and remove manual handoff friction."],
  ["03", "Visual parity & accessibility QA", "Cross-breakpoint build-versus-design checks with WCAG 2.2 AA and screen-reader verification before launch."],
  ["04", "Evidence-backed decisions", "Source-traceable research synthesis that improves team context, shortens onboarding and aligns decisions to real user needs."],
];

function ProjectArtwork({ visual, caption }: { visual: string; caption: string }) {
  return (
    <div className={`project-visual project-visual--${visual}`} aria-hidden="true">
      <div className="visual-card">
        <div className="visual-card-top"><span>AN / Product design</span><span>2026</span></div>
        <div className="visual-card-lines"><span /><span /></div>
      </div>
      <div className="visual-caption"><span>{caption}</span><span>Visual placeholder</span></div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-inner">
          <p className="mono-label">Senior Product Designer · Madrid / International</p>
          <h1 className="hero-name">Ana Núñez</h1>
          <p className="hero-summary">
            I shape multi-platform OTT ecosystems, complex transactional products, and AI-accelerated design workflows.
          </p>
          <div className="hero-actions">
            <Link href="#work">Explore selected work ↓</Link>
            <a href="mailto:hello@ananunez.design">Start a project ↗</a>
          </div>
        </div>
      </section>

      <section className="editorial-media" aria-labelledby="motion-title">
        <div className="phone-wrap">
          <div className="phone-frame">
            <div className="phone-screen">
              <span className="phone-island" />
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/sobremi.gif`}
                alt="Ana Núñez — personal moments"
                fill
                unoptimized
                sizes="(max-width: 760px) 62vw, 290px"
                className="phone-gif"
              />
            </div>
          </div>
        </div>
        <div className="media-copy">
          <p className="mono-label">A little about my practice</p>
          <h2 id="motion-title">Ideas should feel real before they ship.</h2>
          <p>
            I bring strategy and hands-on craft together to help teams explore complexity, test the details, and make confident product decisions.
          </p>
        </div>
      </section>

      <section id="work" className="work-section">
        <div className="home-section-inner">
          <div className="work-heading">
            <div>
              <p className="mono-label">01 / Selected work</p>
              <h2>Selected projects</h2>
            </div>
            <p className="mono-label hidden sm:block">Ownership · Trade-offs · Outcomes</p>
          </div>
          <div className="work-grid">
            {projects.map((project) => (
              <Link key={project.title} href={project.href} className="project-link group">
                <ProjectArtwork visual={project.visual} caption={project.caption} />
                <div className="project-meta">
                  <div>
                    <p>{project.company} · {project.type}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="project-status">{project.status} ↗</span>
                </div>
              </Link>
            ))}
          </div>
          <Link className="hero-actions mt-10 inline-flex" href="#capabilities">Discover how I work ↓</Link>
        </div>
      </section>

      <section id="capabilities" className="capabilities-section">
        <div className="home-section-inner">
          <p className="mono-label">02 / The AI advantage</p>
          <h2 className="section-title mt-3 max-w-3xl">How I multiply team velocity</h2>
          <div className="capability-grid">
            {advantages.map(([number, title, copy]) => (
              <div key={title} className="capability-item">
                <p className="mono-label">{number}</p>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="production-section">
        <div className="home-section-inner">
          <p className="mono-label">03 / Selected shipped products</p>
          <h2 className="section-title mt-3">In the world</h2>
          <div className="production-grid">
            {[
              ["Hogami", "Home-services marketplace connecting homeowners with vetted professionals.", "https://hogami.leroymerlin.es/"],
              ["Zapi TV", "Live TV, catch-up and VOD across Smart TV, web and mobile.", "https://ver.zapitv.com/"],
              ["Sorbos", "Global B2B and D2C e-commerce for an edible-straw brand.", "https://wearesorbos.com/"],
            ].map(([name, copy, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" className="production-link">
                <div><h3>{name}</h3><p>{copy}</p></div><span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
