import Link from "next/link";
import Image from "next/image";

type Project = {
  title: string;
  tag: string;
  href: string;
  externalHref?: string;
  liveUrl?: string;
  image?: string;
  status: string;
  summary: string;
  visual: string;
  caption: string;
  imageCaption?: string;
  schematic?: "commerce" | "devices";
  external?: boolean;
};

const projects: Project[] = [
  { title: "Telefónica", tag: "Telefónica · International OTT & STB", href: "/work/telefonica", status: "NDA protected", summary: "Unified multi-device TV experience across international deployments—EPG, concurrency, monetization, and authentication.", visual: "tv", caption: "Global OTT · EPG · SVOD / TVOD", image: "/images/telefonica.jpg", imageCaption: "Telefónica · OTT & STB" },
  { title: "Hogami", tag: "Leroy Merlin · Two-Sided Service Marketplace", href: "/work/hogami", externalHref: "https://hogami.leroymerlin.es/", status: "Live product", summary: "A transactional chat and booking engine with structured quotes, counter-offers, scheduling, and protected checkout.", visual: "home", caption: "Homeowners ↔ Professionals · Marketplace", image: "/images/hogami.jpg", imageCaption: "Leroy Merlin · Service Marketplace" },
  { title: "Mediaset", tag: "Mediaset · Spain × Italy OTT", href: "/work/mediaset", status: "NDA protected", summary: "Cross-border product convergence migrating Mitele into Infinity+ across Spain and Italy.", visual: "stream", caption: "Spain × Italy · Platform migration" },
  { title: "Evolver", tag: "Evolver · B2B Editorial SaaS", href: "/work/evolver", status: "Shipped · B2B", summary: "B2B editorial publishing platform streamlining high-density workflows for power users.", visual: "editorial", caption: "Editorial · Workflow platform" },
  { title: "Sorbos", tag: "Sorbos · Global B2B & D2C E-Commerce", href: "/work/sorbos", liveUrl: "https://wearesorbos.com/", status: "Live product", summary: "International e-commerce experience uniting custom B2B wholesale funnels and direct-to-consumer retail.", visual: "home", caption: "B2B Wholesale ↔ D2C Retail · Dual funnel", schematic: "commerce" },
  { title: "Zapi TV", tag: "Zapi TV · Multi-Device OTT", href: "/work/zapi-tv", liveUrl: "https://ver.zapitv.com/", status: "Live product", summary: "Live TV, catch-up, and VOD streaming platform across Smart TV (10-foot UI), web, and mobile.", visual: "tv", caption: "Live TV · Catch-up · VOD", schematic: "devices" },
];

const advantages = [
  ["01", "Real multi-platform prototypes, faster", "Interactive Web, mobile, and 10-foot TV prototypes built from Figma designs to validate complex states, focus navigation, and edge cases before engineering commits."],
  ["02", "Zero-drift design systems", "Automated token audits, component version diffs, and release changelogs that eliminate manual specs, protect system consistency, and accelerate handoff."],
  ["03", "Automated visual & accessibility QA", "Cross-breakpoint build-versus-design verification with WCAG 2.2 AA and native screen-reader checks—catching UI regressions before they reach production."],
  ["04", "Evidence-backed product alignment", "Source-traceable research and documentation workflows that cut onboarding time, preserve team context, and ground every design decision in verified user insights."],
];

function ProjectArtwork({ visual, caption, schematic, image, imageCaption }: { visual: string; caption: string; schematic?: "commerce" | "devices"; image?: string; imageCaption?: string }) {
  const imageSrc = image ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${image}` : undefined;

  return (
    <div className={`project-visual project-visual--${visual}`} aria-hidden="true">
      {imageSrc ? (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${imageSrc}")` }}
        />
      ) : (
        <div className="visual-card">
          <div className="visual-card-top"><span>AN / Product design</span><span>2026</span></div>
          {schematic === "commerce" ? (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="border border-white/20 p-2 text-[8px] uppercase tracking-[.08em] text-white/75">
                <span className="text-white/45">B2B · Wholesale</span>
                <p className="mt-2">Catalog → Quote → Order</p>
              </div>
              <div className="border border-white/20 p-2 text-[8px] uppercase tracking-[.08em] text-white/75">
                <span className="text-white/45">D2C · Retail</span>
                <p className="mt-2">Browse → Cart → Pay</p>
              </div>
            </div>
          ) : schematic === "devices" ? (
            <div className="mt-4">
              <div className="flex justify-between gap-1 text-[8px] uppercase tracking-[.08em] text-white/75">
                <span className="border border-white/20 px-2 py-1">Smart TV</span>
                <span className="border border-white/20 px-2 py-1">Web</span>
                <span className="border border-white/20 px-2 py-1">Mobile</span>
              </div>
              <div className="mt-2 border border-white/20 p-2 text-[8px] uppercase tracking-[.08em] text-white/75">
                Live TV · Catch-up · VOD
              </div>
            </div>
          ) : (
            <div className="visual-card-lines"><span /><span /></div>
          )}
        </div>
      )}
      <div className="visual-caption"><span>{caption}</span><span>{imageCaption ?? "Visual placeholder"}</span></div>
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
            From global OTT platforms to high-converting e-commerce and B2B tools, I shape scalable products for major brands—combining senior UX strategy with custom AI tooling that compresses prototyping, automates QA and documentation, and multiplies team velocity.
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
          <p className="mono-label">BEYOND THE SCREEN</p>
          <h2 id="motion-title">Simple moments, global perspective.</h2>
          <p>
            Outside of product flows and design systems, I’m someone who genuinely appreciates the simple things in life—slow mornings, quality time with family and friends, and long walks with my dog. I love traveling to explore new cultures and occasionally trading calm for a healthy dose of adrenaline, like jumping out of a plane.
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
            {projects.map((project) => {
              const content = (
                <>
                  <ProjectArtwork visual={project.visual} caption={project.caption} schematic={project.schematic} image={project.image} imageCaption={project.imageCaption} />
                  <div className="project-meta">
                    <div>
                      <p>{project.tag}</p>
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                    </div>
                    <span className="project-status">{project.status} ↗</span>
                  </div>
                </>
              );

              return project.external ? (
                <a key={project.title} href={project.href} target="_blank" rel="noreferrer" className="project-link group">
                  {content}
                </a>
              ) : (
                <div key={project.title} className="project-link group">
                  <Link href={project.href} className="block">
                    {content}
                  </Link>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-status">
                      Live product ↗
                    </a>
                  )}
                </div>
              );
            })}
          </div>
          <Link className="hero-actions mt-10 inline-flex" href="#capabilities">Discover how I work ↓</Link>
        </div>
      </section>

      <section id="capabilities" className="capabilities-section">
        <div className="home-section-inner">
          <p className="mono-label">02 / The AI advantage</p>
          <h2 className="section-title mt-3 max-w-3xl">How I multiply team velocity</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#aaa79f]">
            Custom AI workflows proven in enterprise production—eliminating handoff friction, compressing validation cycles, and raising shipping quality.
          </p>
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

    </>
  );
}
