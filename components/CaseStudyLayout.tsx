import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  title: string;
  company: string;
  status: string;
  role: string;
  scope: string;
  platforms: string;
  impact: string;
  liveUrl?: string;
  children: ReactNode;
  nextTitle: string;
  nextHref: string;
};

export default function CaseStudyLayout({ title, company, status, role, scope, platforms, impact, liveUrl, children, nextTitle, nextHref }: Props) {
  return (
    <article>
      <header className="border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <p className="mono-label">{company} · Case study</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">{title}</h1>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#E5E5E5] px-3 py-1.5 text-xs font-medium">{status}</span>
            {liveUrl && <a className="rounded-full bg-[#111111] px-4 py-2.5 text-xs font-medium text-white" href={liveUrl} target="_blank" rel="noreferrer">View live product ↗</a>}
          </div>
        </div>
      </header>

      <section className="border-b border-[#E5E5E5]">
        <dl className="mx-auto grid max-w-[1120px] grid-cols-1 divide-y divide-[#E5E5E5] px-5 sm:grid-cols-2 sm:divide-x sm:px-8 lg:grid-cols-4 lg:px-12">
          {[["Role", role], ["Ownership & scope", scope], ["Platforms", platforms], ["Core impact", impact]].map(([label, value], index) => (
            <div key={label} className={`py-6 ${index % 2 === 0 ? "sm:pr-6" : "sm:pl-6"} lg:px-6 ${index === 0 ? "lg:pl-0" : ""}`}>
              <dt className="mono-label">{label}</dt>
              <dd className="mt-3 text-sm leading-6">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-12">{children}</div>

      <footer className="border-t border-[#E5E5E5]">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 py-10 sm:px-8 lg:px-12">
          <span className="mono-label">Next project</span>
          <Link className="text-lg font-semibold underline decoration-[#B8B8B8] underline-offset-8" href={nextHref}>{nextTitle} ↗</Link>
        </div>
      </footer>
    </article>
  );
}
