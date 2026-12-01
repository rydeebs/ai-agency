import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "../Footer";
import { ToolHeader } from "../tools/ToolHeader";

interface Crumb {
  name: string;
  href: string;
}

interface ContentPageProps {
  eyebrow: string;
  title: string;
  introduction?: string;
  breadcrumbs: Crumb[];
  meta?: ReactNode;
  children: ReactNode;
}

const bookingUrl = "https://calendar.app.google/fvAx1yvcih4jMp346";

/** Shell for crawlable, text-first pages: industries, resources, and hubs. */
export function ContentPage({ eyebrow, title, introduction, breadcrumbs, meta, children }: ContentPageProps) {
  return (
    <main className="min-h-screen bg-cp-body-bg">
      <div className="p-2 sm:p-3">
        <div className="relative overflow-hidden rounded-xl bg-cp-dark">
          <div className="grid-bg-dark" />
          <ToolHeader />
          <header className="relative z-10 mx-auto max-w-[1120px] px-5 pb-10 pt-6 text-white sm:px-8 sm:pb-16 sm:pt-12">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-white/45">
                <li>
                  <Link className="-my-3.5 inline-flex min-h-11 items-center hover:text-white" href="/">
                    Home
                  </Link>
                </li>
                {breadcrumbs.map((crumb, index) => (
                  <li key={crumb.href} className="flex items-center gap-2">
                    <span aria-hidden="true">/</span>
                    {index === breadcrumbs.length - 1 ? (
                      <span aria-current="page" className="text-white/70">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link className="-my-3.5 inline-flex min-h-11 items-center hover:text-white" href={crumb.href}>
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-cp-lime">{eyebrow}</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[0.98] text-white sm:text-6xl">{title}</h1>
            {introduction ? (
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">{introduction}</p>
            ) : null}
            {meta ? <div className="mt-6 text-sm text-white/45">{meta}</div> : null}
          </header>
        </div>
      </div>

      <article className="legal-content mx-auto max-w-[840px] px-5 py-10 sm:px-8 sm:py-16">{children}</article>

      <section className="mx-auto max-w-[840px] px-5 pb-12 sm:px-8 sm:pb-16">
        <div className="rounded-2xl bg-cp-dark px-6 py-8 text-white sm:px-10 sm:py-10">
          <h2 className="text-3xl font-medium leading-tight text-white sm:text-4xl">Start with one workflow.</h2>
          <p className="mt-3 max-w-xl text-white/65">
            Tell us where leads, quotes, or handoffs get stuck. We will tell you what we would build first and how we
            would measure it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              className="rounded-lg bg-cp-lime px-5 py-3 text-sm font-bold text-cp-dark transition hover:opacity-85"
              href="/contact"
            >
              Contact NewRevGen
            </Link>
            <a
              className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/50"
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
            >
              Book a 20-min call ↗
            </a>
            <Link
              className="rounded-lg px-5 py-3 text-sm font-semibold text-white/70 underline-offset-4 hover:text-white hover:underline"
              href="/tools"
            >
              Try a free assessment
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
