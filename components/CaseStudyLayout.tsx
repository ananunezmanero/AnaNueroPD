import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  title: string;
  company: string;
  eyebrow?: string;
  status: string;
  role: string;
  scope: string;
  platforms: string;
  impact: string;
  liveUrl?: string;
  children: ReactNode;
  nextTitle: string;
  nextHref: string;
  dark?: boolean;
};

export default function CaseStudyLayout({ title, company, eyebrow, status, role, scope, platforms, impact, liveUrl, children, nextTitle, nextHref, dark = false }: Props) {
  const borderColor = dark ? "border-[#1A1A1A]" : "border-[#E5E5E5]";

  return (
    <article className={dark ? "bg-[#0B0B0B] text-[#F4F1EA]" : ""}>
      <header className={`border-b ${borderColor}`}>
        <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <p className="mono-label">{eyebrow ?? `${company} · Case study`}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">{title}</h1>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className={`rounded-full border ${borderColor} px-3 py-1.5 text-xs font-medium ${dark ? "text-[#D0CDC6]" : ""}`}>{status}</span>
            {liveUrl && <a className={`rounded-full px-4 py-2.5 text-xs font-medium ${dark ? "border border-[#353432] text-[#F4F1EA] hover:bg-[#171717]" : "bg-[#111111] text-white"}`} href={liveUrl} target="_blank" rel="noreferrer">View live product ↗</a>}
          </div>
        </div>
      </header>

      <section className={`border-b ${borderColor}`}>
        <dl className={`mx-auto grid max-w-[1120px] grid-cols-1 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-12 ${dark ? `border-b ${borderColor}` : `divide-y ${borderColor} sm:divide-x`}`}>
          {[["Role", role], ["Ownership & scope", scope], ["Platforms", platforms], ["Core impact", impact]].map(([label, value], index) => (
            <div key={label} className={`${dark ? `border-b ${borderColor} py-6 sm:pr-6 lg:border-b-0 lg:border-r ${index === 3 ? "lg:border-r-0" : ""} ${index % 2 === 1 ? "sm:pl-6" : ""} ${index > 1 ? "lg:pl-6" : ""} ${index === 0 ? "lg:pl-0" : ""}` : `py-6 ${index % 2 === 0 ? "sm:pr-6" : "sm:pl-6"} lg:px-6 ${index === 0 ? "lg:pl-0" : ""}`}`}>
              <dt className="mono-label">{label}</dt>
              <dd className={`mt-3 text-sm leading-6 ${dark ? "text-[#D0CDC6]" : ""}`}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-12">{children}</div>

      <footer className={`border-t ${borderColor}`}>
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 py-10 sm:px-8 lg:px-12">
          <span className="mono-label">Next project</span>
          <Link className={`text-lg font-semibold underline ${dark ? "decoration-[#555550]" : "decoration-[#B8B8B8]"} underline-offset-8`} href={nextHref}>{nextTitle} ↗</Link>
        </div>
      </footer>
    </article>
  );
}
