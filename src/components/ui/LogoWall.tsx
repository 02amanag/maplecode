import Image from "next/image";
import Marquee from "./Marquee";
import type { AssetImage } from "@/types/content";

/** Auto-scrolling wall of client / partner logos with edge fades. */
export default function LogoWall({
  logos,
  reverse = false,
}: {
  logos: AssetImage[];
  reverse?: boolean;
}) {
  if (!logos.length) return null;
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-paper to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-paper to-transparent md:w-32" />
      <Marquee reverse={reverse}>
        {logos.map((logo, i) => (
          <div
            key={`${logo.src}-${i}`}
            className="mx-5 flex h-24 w-40 shrink-0 items-center justify-center md:mx-7 md:w-44"
          >
            <Image
              src={logo.src}
              alt={logo.alt || "Client logo"}
              width={176}
              height={64}
              className="max-h-32 w-auto object-contain opacity-90 transition-all duration-500 hover:scale-105 hover:opacity-100"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
}
