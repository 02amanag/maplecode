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

const slides: Slide[] = [
  {
    left: {
      quote:
        "It is when things don't go perfectly that you can tell the caliber of the team that you are working with; and this team they rose to the occasion to solve the challenges that came up.",
      name: "AnnMarie Stephens",
      role: "CEO at Precise Portions",
      avatar: "https://assets.goodfirms.co/profile/thumb/4352-annmarie-stephens.jpg",
      initials: "AS",
    },
    center: { name: "Simmi Walia", role: "CEO at Realesta", youtubeId: "x_gFSniaoZ4", avatar: "/thumbnails/Simmi-walia.png" },
    right: {
      quote:
        "If Seasia Infotech wasn't helping me, the business would definitely not be where it is today. They have been able to implement every project that was asked of them to a very high standard.",
      name: "Y. Chung",
      role: "Founder, Online Estate Directory",
      avatar: "/images/ychung.webp",
      initials: "YC",
    },
  },
  {
    left: {
      quote:
        "The app helped us reach a larger customer base, resulting in an increase in their business. Exhibiting a high level of professionalism and punctuality throughout the project.",
      name: "Mohamed El-Ayoubi",
      role: "Director (Air Gifter)",
      avatar: "/images/mohmad.png",
      initials: "ME",
    },
    center: { name: "An Esteemed Client", role: "New York, USA", youtubeId: "pbH-kN5R4dg", avatar: "/thumbnails/client2.png" },
    right: {
      quote:
        "Working with Seasia Infotech has been an incredible experience from start to finish. What began as a vision for a centralized real estate marketplace became a full reality.",
      name: "Vish Walia",
      role: "CEO at Realesta",
      avatar: "https://assets.goodfirms.co/profile/thumb/d83ea06ea6c27a68d1bc752d77e019fb.jpg",
      initials: "VW",
    },
  },
  {
    left: {
      quote:
        "Seasia understood how the app was supposed to behave and function. What really cemented the relationship were several visits to Seasia's offices in Chandigarh.",
      name: "Gary Colins",
      role: "Director, Drivermatics Limited",
      avatar: "/images/gary-collins.png",
      initials: "GC",
    },
    center: { name: "Mrs. Arshpreet Kaur", role: "Director, WELRM", youtubeId: "OICbuXJgdsg", avatar: "/thumbnails/client3.png" },
    right: {
      quote:
        "I have access to a full resource package at the click of a button. After finishing beta testing, the launched app will likely attract up to 10,000 downloads.",
      name: "Aemal Sayer",
      role: "CEO, 24Geeks",
      avatar: "/images/aemal-sayer.png",
      initials: "AS",
    },
  },
  {
    left: {
      quote:
        "We noticed a significant increase in user engagement and registrations. The Seasia team delivered milestones on time, communicated transparently, and exceeded expectations.",
      name: "Veena Kaul",
      role: "VP, Dublin Technology Center",
      avatar: "/images/veena-kaul.jpg",
      initials: "VK",
    },
    center: { name: "Nigel Teags", role: "CEO - TrackNinja", youtubeId: "xttC2XMm3EE", avatar: "/thumbnails/client4.png" },
    right: {
      quote:
        "Seasia Infotech's work resulted in increased user activity and interaction and high App Store ratings. The team delivered timely items, responded to needs quickly.",
      name: "George Chrysochou",
      role: "CEO, Sociobright Ltd",
      avatar: "/images/george-chrysochou.jpg",
      initials: "GC",
    },
  },
];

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
