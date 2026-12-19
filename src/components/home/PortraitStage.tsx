import Image from "next/image";
import { Bot, Code2, TrendingUp } from "lucide-react";
import { site } from "@/content/site";
import portrait from "../../../public/images/portrait.webp";

const orbitLogos = [
  { src: "/logos/react.webp", name: "React" },
  { src: "/logos/n8n-mark.webp", name: "n8n" },
  { src: "/logos/nextjs.webp", name: "Next.js" },
  { src: "/logos/python-mark.webp", name: "Python" },
  { src: "/logos/make-mark.webp", name: "Make.com" },
  { src: "/logos/figma.webp", name: "Figma" },
  { src: "/logos/typescript.webp", name: "TypeScript" },
];

/**
 * The hero's signature moment: Abdul's cut-out portrait standing in a rotating gradient ring,
 * tech badges orbiting behind him and three cards in front.
 * On phones the badges orbit just outside the ring and the cards sit below the photo, so nothing covers his face.
 * Every moving part is a transform on its own layer, so it stays smooth on ordinary laptops.
 */
export function PortraitStage({ projectCount }: { projectCount: number }) {
  return (
    <div className="relative mx-auto w-full max-w-[min(88vw,540px)]">
      <div className="relative aspect-square [container-type:inline-size]">
        {/* Soft colour glow behind everything (static) */}
        <div
          aria-hidden
          className="soft-blob absolute inset-[2%] rounded-full bg-[conic-gradient(from_90deg,#2f5bff,#a855f7,#06b6d4,#2f5bff)] opacity-35"
        />

        {/* Dashed outer orbit line */}
        <div
          aria-hidden
          className="absolute inset-[1%] rounded-full border-2 border-dashed border-cobalt/20"
        />

        {/* Orbiting tech badges (behind the portrait) */}
        <div
          aria-hidden
          className="orbit [--orbit-r:48cqw] sm:[--orbit-r:46cqw]"
          style={{ "--dur": "46s" } as React.CSSProperties}
        >
          {orbitLogos.map((logo, i) => (
            <div
              key={logo.name}
              className="orbit-item"
              style={
                {
                  "--a": `${(360 / orbitLogos.length) * i}deg`,
                  "--r": "var(--orbit-r)",
                } as React.CSSProperties
              }
            >
              <div className="-ml-[4.5cqw] -mt-[4.5cqw] grid h-[9cqw] w-[9cqw] place-items-center rounded-xl bg-white shadow-soft ring-1 ring-line sm:-ml-[5.5cqw] sm:-mt-[5.5cqw] sm:h-[11cqw] sm:w-[11cqw] sm:rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt=""
                  className="h-[60%] w-[60%] object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Gradient ring + disc */}
        <div
          aria-hidden
          className="absolute inset-[9%] rounded-full bg-[conic-gradient(from_0deg,#2f5bff,#a855f7,#06b6d4,#10b981,#2f5bff)] animate-spin-slow [will-change:transform]"
        />
        <div
          aria-hidden
          className="absolute inset-[calc(9%+0.9cqw)] rounded-full bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#eef2ff_45%,#e4dcff_100%)]"
        />

        {/* Portrait: head rises above the ring, shoulders stay inside it */}
        <div className="portrait-mask absolute inset-0">
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            priority
            sizes="(min-width: 1024px) 430px, 72vw"
            className="absolute bottom-[9%] left-1/2 h-auto w-[72%] -translate-x-1/2"
          />
        </div>
      </div>

      {/* Cards: in a row under the photo on phones, floating in front of it from sm up */}
      <div className="pointer-events-none mt-4 flex flex-wrap justify-center gap-2 sm:absolute sm:inset-0 sm:mt-0 sm:block">
        <div className="glass flex sm:animate-float sm:absolute sm:left-[-4%] sm:top-[16%] items-center gap-1.5 rounded-2xl px-2 py-1.5 sm:gap-2.5 shadow-lift sm:px-4 sm:py-3">
          <span className="grid h-6 w-6 place-items-center rounded-lg sm:rounded-xl bg-signal text-white sm:h-9 sm:w-9">
            <Bot className="h-3.5 w-3.5 sm:h-5 sm:w-5" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="flex items-center gap-1.5 text-[0.7rem] font-medium text-signal sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse-ring" />
              Running
            </span>
            <span className="block text-[0.78rem] font-semibold text-ink sm:text-sm">
              n8n + Make.com
            </span>
          </span>
        </div>

        <div className="glass hidden sm:flex sm:animate-float sm:absolute sm:right-[-3%] sm:top-[44%] items-center gap-1.5 rounded-2xl px-2 py-1.5 sm:gap-2.5 shadow-lift [animation-delay:-2s] sm:px-4 sm:py-3">
          <span className="grid h-6 w-6 place-items-center rounded-lg sm:rounded-xl bg-brand text-white sm:h-9 sm:w-9">
            <Code2 className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-bold text-ink sm:text-lg">
              {projectCount}
            </span>
            <span className="block text-[0.7rem] text-slate sm:text-xs">
              projects shipped
            </span>
          </span>
        </div>

        <div className="glass flex sm:animate-float sm:absolute sm:bottom-[3%] sm:left-[4%] items-center gap-1.5 rounded-2xl px-2 py-1.5 sm:gap-2.5 shadow-lift [animation-delay:-4s] sm:px-4 sm:py-3">
          <span className="grid h-6 w-6 place-items-center rounded-lg sm:rounded-xl bg-sun text-white sm:h-9 sm:w-9">
            <TrendingUp className="h-3.5 w-3.5 sm:h-5 sm:w-5" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.78rem] font-semibold text-ink sm:text-sm">
              SEO, AEO and GEO
            </span>
            <span className="block text-[0.7rem] text-slate sm:text-xs">
              growth built in
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
