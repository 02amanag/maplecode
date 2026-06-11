import type { SVGProps } from "react";

/**
 * Premium outline icons that stroke with the global brand gradient
 * (`#brandGrad`, injected once in layout.tsx). Lightweight and crisp.
 */
function Base({ children, ...props }: SVGProps<SVGSVGElement> & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="url(#brandGrad)"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

type P = SVGProps<SVGSVGElement>;

export const IconAI = (p: P) => (
  <Base {...p}>
    <path d="M9.5 3.5a3 3 0 00-3 3v.2a3 3 0 00-1.5 2.6 3 3 0 000 5.4 3 3 0 002.8 4 3 3 0 003.2 1.3V6.5a3 3 0 00-1.5-3z" />
    <path d="M14.5 3.5a3 3 0 013 3v.2a3 3 0 011.5 2.6 3 3 0 010 5.4 3 3 0 01-2.8 4 3 3 0 01-3.2 1.3" />
    <path d="M9 9h1.5M9 13h1.5M15 9h-1.5M15 15h-1.5" />
  </Base>
);

export const IconCloud = (p: P) => (
  <Base {...p}>
    <path d="M7 18a4 4 0 01-.5-7.97 5 5 0 019.6-1.45A3.5 3.5 0 0117 18H7z" />
    <path d="M12 14v-3m0 0l-1.5 1.5M12 11l1.5 1.5" />
  </Base>
);

export const IconApp = (p: P) => (
  <Base {...p}>
    <path d="M9 8l-3 4 3 4M15 8l3 4-3 4M13 6l-2 12" />
  </Base>
);

export const IconShield = (p: P) => (
  <Base {...p}>
    <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </Base>
);

export const IconChart = (p: P) => (
  <Base {...p}>
    <path d="M4 20V4M4 20h16" />
    <path d="M8 16v-3M12 16V9M16 16v-6M20 16v-9" />
  </Base>
);

export const IconTransform = (p: P) => (
  <Base {...p}>
    <path d="M4 8h11l-2.5-2.5M4 8l2.5 2.5M20 16H9l2.5 2.5M20 16l-2.5-2.5" />
  </Base>
);

export const IconQuality = (p: P) => (
  <Base {...p}>
    <path d="M12 3l2.2 1.6 2.7-.2 1 2.5 2.3 1.5-.8 2.6.8 2.6-2.3 1.5-1 2.5-2.7-.2L12 21l-2.2-1.6-2.7.2-1-2.5L3.8 15.6l.8-2.6-.8-2.6 2.3-1.5 1-2.5 2.7.2L12 3z" />
    <path d="M9.5 12l1.8 1.8L15 10" />
  </Base>
);

export const IconServer = (p: P) => (
  <Base {...p}>
    <rect x="4" y="4" width="16" height="6" rx="1.5" />
    <rect x="4" y="14" width="16" height="6" rx="1.5" />
    <path d="M7.5 7h.01M7.5 17h.01" />
  </Base>
);

export const IconClock = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 1.8" />
  </Base>
);

export const IconSwap = (p: P) => (
  <Base {...p}>
    <path d="M4 8h13l-3-3M20 16H7l3 3" />
  </Base>
);

export const IconSparkles = (p: P) => (
  <Base {...p}>
    <path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6L12 4z" />
    <path d="M18 15l.7 1.8L20.5 17.5 18.7 18.2 18 20l-.7-1.8L15.5 17.5l1.8-.7L18 15z" />
  </Base>
);

export const IconTrendDown = (p: P) => (
  <Base {...p}>
    <path d="M4 7l6 6 3-3 7 7M20 17v-4M20 17h-4" />
  </Base>
);

export const IconTrendUp = (p: P) => (
  <Base {...p}>
    <path d="M4 17l6-6 3 3 7-7M20 7v4M20 7h-4" />
  </Base>
);

export const IconRocket = (p: P) => (
  <Base {...p}>
    <path d="M14 4c3 1 5 4 5 8 0 1.5-.5 3-1.5 4l-2-2M14 4c-2.5.5-5 2-7 5l-1.5 4.5L9 11" />
    <path d="M9.5 14.5L6 18M7 13l-2 1 1 3 3 1 1-2" />
    <circle cx="14.5" cy="9.5" r="1.2" />
  </Base>
);

export const IconLayers = (p: P) => (
  <Base {...p}>
    <path d="M12 4l8 4-8 4-8-4 8-4z" />
    <path d="M4 12l8 4 8-4M4 16l8 4 8-4" />
  </Base>
);

export const IconMobile = (p: P) => (
  <Base {...p}>
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 18h2" />
  </Base>
);

export const IconDatabase = (p: P) => (
  <Base {...p}>
    <ellipse cx="12" cy="6" rx="7" ry="3" />
    <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
  </Base>
);

export const IconApi = (p: P) => (
  <Base {...p}>
    <path d="M8 7L4 12l4 5M16 7l4 5-4 5" />
    <circle cx="12" cy="12" r="1.4" />
  </Base>
);

/** Lookup used by the templated pages. */
export const serviceIconList = [
  IconAI, IconCloud, IconApp, IconShield, IconChart, IconTransform,
  IconQuality, IconServer, IconLayers, IconApi, IconDatabase, IconMobile,
];
