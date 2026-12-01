"use client";

import { useEffect, useRef } from "react";
import type { CTAContent } from "./types";

interface Props {
  content: CTAContent;
  ctaHref?: string;
}

export function CTAVariant({ content, ctaHref = "#contact" }: Props) {
  const href = content.ctaHref ?? ctaHref;
  if (content.layout === "split") {
    return <SplitCTA content={content} href={href} />;
  }

  return (
    <section
      className="section_cta"
      style={{
        backgroundColor: "#EFEFEF",
        padding: "0 clamp(20px, 5vw, 60px) clamp(40px, 8vw, 80px)",
        maxWidth: "1440px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: "clamp(12px, 3vw, 20px)",
          overflow: "hidden",
          minHeight: "clamp(350px, 50vw, 500px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #17181B 0%, #2A2B3D 100%)",
        }}
      >
        <video
          aria-hidden="true"
          key={content.videoSrc ?? "/videos/cta-background.mp4"}
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            zIndex: 0,
          }}
        >
          <source
            src={content.videoSrc ?? "/videos/cta-background.mp4"}
            type="video/mp4"
          />
        </video>

        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(0,0,0,${content.overlayOpacity ?? 0.4})`,
            zIndex: 1,
          }}
        />

        <div
          className="grid-bg-dark"
          style={{
            zIndex: 2,
            borderRadius: "20px",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 3,
            textAlign: "center",
            color: "white",
            padding: "clamp(40px, 8vw, 80px) clamp(20px, 5vw, 80px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "clamp(16px, 3vw, 24px)",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(28px, 7vw, 80px)",
              fontFamily: "var(--font-darker-grotesque)",
              fontWeight: 500,
              color: "white",
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            {content.headlineLine1}
            <br />
            <span style={{ color: "#D3F463" }}>{content.headlineLine2}</span>
          </h2>

          <p
            style={{
              fontSize: "clamp(14px, 3vw, 20px)",
              color: "rgba(255,255,255,0.7)",
              margin: 0,
              maxWidth: "600px",
              lineHeight: 1.6,
            }}
          >
            {content.description}
          </p>

          <a
            href={href}
            style={{
              backgroundColor: "#D3F463",
              color: "#17181B",
              borderRadius: "8px",
              padding: "clamp(14px, 3vw, 20px) clamp(24px, 5vw, 40px)",
              fontSize: "clamp(14px, 3vw, 18px)",
              fontWeight: 700,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            {content.ctaLabel} ↗
          </a>
        </div>
      </div>
    </section>
  );
}

/**
 * Video on the right that fades into solid black, with the copy on the left.
 * On small screens the video stacks on top and fades down into the copy.
 * Playback starts from JS so reduced-motion visitors only ever see the poster.
 */
function SplitCTA({ content, href }: { content: CTAContent; href: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSrc = content.videoSrc ?? "/videos/cta-background.mp4";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) {
        video.pause();
      } else {
        video.play().catch(() => {
          /* Autoplay blocked; the poster stays visible. */
        });
      }
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <section className="section_cta mx-auto max-w-[1440px] bg-cp-body-bg px-5 pb-10 sm:px-[clamp(20px,5vw,60px)] sm:pb-20">
      <div className="relative overflow-hidden rounded-xl bg-black sm:rounded-[20px] md:flex md:min-h-[520px] md:items-center">
        <div
          aria-hidden="true"
          className="relative aspect-video w-full md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[64%]"
        >
          <video
            ref={videoRef}
            key={videoSrc}
            muted
            loop
            playsInline
            preload="metadata"
            poster={content.posterSrc}
            tabIndex={-1}
            className="absolute inset-0 size-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
          {/* Mobile: fade the bottom of the video into the copy below. */}
          <div className="absolute inset-x-0 -bottom-0.5 h-4/5 bg-linear-to-t from-black from-15% via-black/75 via-45% to-transparent md:hidden" />
          {/* Desktop: fade the left edge of the video into the black copy column. */}
          <div className="absolute inset-y-0 -left-0.5 hidden w-[70%] bg-linear-to-r from-black from-5% via-black/70 via-35% to-transparent md:block" />
        </div>

        <div className="relative z-10 -mt-10 flex flex-col items-start gap-5 px-6 pb-10 text-white sm:px-10 sm:pb-14 md:mt-0 md:w-[50%] md:gap-6 md:py-20 md:pl-16 md:pr-0 lg:pl-20">
          <h2 className="m-0 font-heading text-[clamp(36px,5.2vw,72px)] font-medium leading-[1.02] text-white">
            {content.headlineLine1}
            <br />
            <span className="text-cp-lime">{content.headlineLine2}</span>
          </h2>
          <p className="m-0 max-w-[460px] text-base leading-7 text-white/75 sm:text-lg">
            {content.description}
          </p>
          <a
            href={href}
            className="inline-flex items-center rounded-lg bg-cp-lime px-7 py-4 text-base font-bold text-cp-dark no-underline transition hover:opacity-85 sm:px-9 sm:text-lg"
          >
            {content.ctaLabel} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
