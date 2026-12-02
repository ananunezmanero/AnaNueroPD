"use client";

import { useState } from "react";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const email = "ana.nunez.manero@gmail.com";

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <footer className="border-t border-[#E5E5E5]">
      <div className="mx-auto flex min-h-24 max-w-[1120px] flex-col gap-5 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <p className="text-sm text-[#767676]">© 2026 Ana Núñez</p>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={copyEmail} className="min-h-11 rounded-full border border-[#111111] px-4 text-sm transition-colors hover:bg-[#111111] hover:text-white">
            {copied ? "Email copied" : "Copy email"}
          </button>
          <a className="flex min-h-11 items-center rounded-full px-4 text-sm underline underline-offset-4" href="https://www.linkedin.com/in/ana-nunez-manero-b31786ba/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>
    </footer>
  );
}
