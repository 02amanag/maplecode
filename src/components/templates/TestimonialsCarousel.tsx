"use client";

import { useState } from "react";

interface TextCard {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
  initials: string;
}

interface VideoCard {
  name: string;
  role: string;
  youtubeId: string;
  avatar: string;
}

interface Slide {
  left: TextCard;
  center: VideoCard;
  right: TextCard;
}

// Populate only with testimonials given to Maplecode directly, and only where the
// client has agreed in writing to their name, likeness and video being published.
const slides: Slide[] = [];

function Avatar({ avatar, initials }: { avatar?: string; initials: string }) {
  if (avatar) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={avatar}
        alt={initials}
        className="h-12 w-12 shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#337bff] to-[#06b6d4] text-sm font-semibold text-white">
      {initials}
    </span>
  );
}

function TextTestimonial({ card }: { card: TextCard }) {
  return (
    <div className="flex h-100 flex-col bg-[#242424] p-6 md:p-8" style={{ borderTop: "3px solid #337bff" }}>
      {/* decorative quote mark */}
      <div className="mb-3 text-6xl font-serif leading-none text-[#337bff]/40 select-none">&ldquo;</div>
      <div className="grow overflow-hidden">
        <p className="text-base italic leading-relaxed text-white/90">
          {card.quote}
        </p>
      </div>
      <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
        <Avatar avatar={card.avatar} initials={card.initials} />
        <div className="min-w-0">
          <h4 className="truncate text-base font-semibold text-white">{card.name}</h4>
          <p className="truncate text-sm text-white/60">{card.role}</p>
        </div>
      </div>
    </div>
  );
}

function VideoCard({ card }: { card: VideoCard }) {
  const [playing, setPlaying] = useState(false);
  const embedUrl = `https://www.youtube-nocookie.com/embed/${card.youtubeId}?autoplay=1&rel=0`;

  return (
    <div className="relative h-100 cursor-pointer overflow-hidden border border-gray-800">
      {playing ? (
        <iframe
          src={embedUrl}
          title={`${card.name} testimonial`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <>
          {/* local portrait as background */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.avatar}
            alt={card.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-black/80" />

          {/* play button */}
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <button
              onClick={() => setPlaying(true)}
              className="flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-md transition-transform hover:scale-110"
              aria-label={`Play testimonial from ${card.name}`}
            >
              <svg
                className="ml-1 h-10 w-10 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>

          {/* person info at bottom */}
          <div className="absolute inset-x-0 bottom-0 z-10 p-5">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.avatar}
                alt={card.name}
                className="h-12 w-12 shrink-0 rounded-full object-cover object-top"
              />
              <div>
                <h4 className="truncate text-lg font-semibold text-white">{card.name}</h4>
                <p className="truncate text-sm text-white/70">{card.role}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function TestimonialsCarousel() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  const slide = slides[active];
  if (!slide) return null;

  return (
    <section className="relative bg-[#1B1B1B] py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#337bff]">Client Voices</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">What They Say</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-linear-to-r from-[#337bff] to-[#06b6d4]" />
        </div>

        <div className="relative px-6 sm:px-10">
          {/* prev arrow */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/70 p-2 transition hover:bg-white/40"
            aria-label="Previous testimonial"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* slide */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="order-2 lg:order-1">
              <TextTestimonial card={slide.left} />
            </div>
            <div className="order-1 lg:order-2">
              <VideoCard key={active} card={slide.center} />
            </div>
            <div className="order-3">
              <TextTestimonial card={slide.right} />
            </div>
          </div>

          {/* next arrow */}
          <button
            onClick={next}
            className="absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/70 p-2 transition hover:bg-white/40"
            aria-label="Next testimonial"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* dots */}
        <div className="mt-8 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === active ? "w-8 bg-white" : "w-2.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
