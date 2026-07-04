"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const isLoggedIn = false;

// ─── Icons ───────────────────────────────────────────────────────────────────

const ArrowRight = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="18"
    height="18"
    viewBox="0 0 16 16"
    fill="none"
  >
    <path
      d="M3.33331 8H12.6666"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 3.33334L12.6667 8.00001L8 12.6667"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Check = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
  >
    <path
      d="M3.33331 8.00001L6.66665 11.3333L13.3333 4.66667"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Users = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M14.1666 17.5V15.8333C14.1666 14.9493 13.8154 14.1014 13.1903 13.4763C12.5652 12.8512 11.7173 12.5 10.8333 12.5H4.16665C3.28259 12.5 2.43474 12.8512 1.80962 13.4763C1.1845 14.1014 0.833313 14.9493 0.833313 15.8333V17.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.49998 9.16667C9.34092 9.16667 10.8333 7.67428 10.8333 5.83333C10.8333 3.99238 9.34092 2.5 7.49998 2.5C5.65903 2.5 4.16665 3.99238 4.16665 5.83333C4.16665 7.67428 5.65903 9.16667 7.49998 9.16667Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19.1666 17.5V15.8333C19.166 15.0948 18.9203 14.3773 18.4678 13.7936C18.0153 13.2099 17.3818 12.793 16.6666 12.6083"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.3333 2.60833C14.0503 2.79186 14.6858 3.32899 15.1396 3.79359C15.5935 4.37819 15.8397 5.09725 15.8397 5.8375C15.8397 6.57775 15.5935 7.29681 15.1396 7.88141C14.6858 8.46602 14.0503 8.88314 13.3333 9.06667"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrendingUp = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M19.1666 5L11.25 12.9167L7.08331 8.75L0.833313 15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.1667 5H19.1667V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BookOpen = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M2.5 3.75H7.5C8.16304 3.75 8.79893 4.01339 9.26777 4.48223C9.73661 4.95107 10 5.58696 10 6.25V16.25C10 15.7554 9.80357 15.2811 9.45533 14.9329C9.10714 14.5847 8.63281 14.375 8.125 14.375H2.5V3.75Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.5 3.75H12.5C11.837 3.75 11.2011 4.01339 10.7322 4.48223C10.2634 4.95107 10 5.58696 10 6.25V16.25C10 15.7554 10.1964 15.2811 10.5447 14.9329C10.8929 14.5847 11.3672 14.375 11.875 14.375H17.5V3.75Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Share2 = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M15 6.66667C16.3807 6.66667 17.5 5.54738 17.5 4.16667C17.5 2.78596 16.3807 1.66667 15 1.66667C13.6193 1.66667 12.5 2.78596 12.5 4.16667C12.5 5.54738 13.6193 6.66667 15 6.66667Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5 12.5C6.38071 12.5 7.5 11.3807 7.5 10C7.5 8.61929 6.38071 7.5 5 7.5C3.61929 7.5 2.5 8.61929 2.5 10C2.5 11.3807 3.61929 12.5 5 12.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 18.3333C16.3807 18.3333 17.5 17.214 17.5 15.8333C17.5 14.4526 16.3807 13.3333 15 13.3333C13.6193 13.3333 12.5 14.4526 12.5 15.8333C12.5 17.214 13.6193 18.3333 15 18.3333Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.15833 11.2583L12.85 14.575"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.8417 5.425L7.15833 8.74167"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Compass = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 14.6024 5.39763 18.3333 10 18.3333Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.3333 6.66667L11.6667 11.6667L6.66667 13.3333L8.33333 8.33333L13.3333 6.66667Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Target = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 14.6024 5.39763 18.3333 10 18.3333Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 13.3333C11.841 13.3333 13.3333 11.841 13.3333 10C13.3333 8.15906 11.841 6.66667 10 6.66667C8.15906 6.66667 6.66667 8.15906 6.66667 10C6.66667 11.841 8.15906 13.3333 10 13.3333Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 1.66667V3.33334M10 16.6667V18.3333M18.3333 10H16.6667M3.33333 10H1.66667"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Zap = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M10.8333 1.66667L2.5 11.6667H9.16667L9.16667 18.3333L17.5 8.33334H10.8333L10.8333 1.66667Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MessageCircle = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M17.5 9.58336C17.5029 10.6832 17.2459 11.7683 16.75 12.7501C16.162 13.9265 15.2581 14.916 14.1395 15.6078C13.021 16.2995 11.7319 16.6662 10.4167 16.6667C9.31678 16.6696 8.23176 16.4126 7.24998 15.9167L2.5 17.5001L4.08333 12.7501C3.58744 11.7683 3.33047 10.6833 3.33333 9.58336C3.33384 8.26816 3.70051 6.97907 4.39227 5.86048C5.08402 4.7419 6.07356 3.838 7.24998 3.25003C8.23176 2.75414 9.31678 2.49717 10.4167 2.50003H10.8333C12.5703 2.59585 14.2109 3.32899 15.4409 4.55907C16.671 5.78915 17.4042 7.42973 17.5 9.16669V9.58336Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Globe = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 14.6024 5.39763 18.3333 10 18.3333Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1.66667 10H18.3333"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 1.66667C12.0437 3.85706 13.2693 6.87071 13.3333 10C13.2693 13.1293 12.0437 16.1429 10 18.3333C7.9563 16.1429 6.73073 13.1293 6.66667 10C6.73073 6.87071 7.9563 3.85706 10 1.66667Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Lock = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M15.8333 9.16667H4.16667C3.24619 9.16667 2.5 9.91286 2.5 10.8333V16.6667C2.5 17.5871 3.24619 18.3333 4.16667 18.3333H15.8333C16.7538 18.3333 17.5 17.5871 17.5 16.6667V10.8333C17.5 9.91286 16.7538 9.16667 15.8333 9.16667Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.83333 9.16667V5.83334C5.83333 4.72827 6.27232 3.66847 7.05372 2.88707C7.83512 2.10566 8.89493 1.66667 10 1.66667C11.1051 1.66667 12.1649 2.10566 12.9463 2.88707C13.7277 3.66847 14.1667 4.72827 14.1667 5.83334V9.16667"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BarChart = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M18.3333 17.5H1.66667M15 17.5V10.8333M11.6667 17.5V6.66667M8.33333 17.5V12.5M5 17.5V2.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Heart = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M17.3667 3.84166C16.9411 3.41583 16.4357 3.07803 15.8795 2.84757C15.3233 2.6171 14.7271 2.49847 14.125 2.49847C13.5229 2.49847 12.9267 2.6171 12.3705 2.84757C11.8143 3.07803 11.309 3.41583 10.8833 3.84166L10 4.725L9.11667 3.84166C8.25697 2.98196 7.09088 2.49892 5.87501 2.49892C4.65913 2.49892 3.49304 2.98196 2.63334 3.84166C1.77364 4.70136 1.29059 5.86745 1.29059 7.08333C1.29059 8.29921 1.77364 9.4653 2.63334 10.325L3.51668 11.2083L10 17.6917L16.4833 11.2083L17.3667 10.325C17.7925 9.89937 18.1303 9.39401 18.3608 8.83779C18.5912 8.28158 18.7099 7.6854 18.7099 7.08333C18.7099 6.48126 18.5912 5.88508 18.3608 5.32887C18.1303 4.77265 17.7925 4.26729 17.3667 3.84166Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Layout = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <rect
      x="1.5"
      y="1.5"
      width="17"
      height="17"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M1.5 7H18.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M7 7V18.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const ExternalLink = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
  >
    <path
      d="M5.25 2.625H2.625C2.00368 2.625 1.5 3.12868 1.5 3.75V11.375C1.5 11.9963 2.00368 12.5 2.625 12.5H10.25C10.8713 12.5 11.375 11.9963 11.375 11.375V8.75"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 1.5H12.5V5.5"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.5 1.5L6.5 7.5"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Sparkles = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </svg>
);

const Play = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const Shield = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

// ─── Falling Leaves Effect ────────────────────────────────────────────────────

const LeafShape = ({ color }: { color: string }) => (
  <svg viewBox="0 0 112 115" width="100%" height="100%" fill="none">
    <path
      d="M93.2931 74.8102C79.2032 54.4729 44.4558 19.7354 18.1857 43.4835C18.2641 57.3888 33.3954 83.1216 93.2931 74.8102Z"
      fill={color}
    />
    <path
      d="M93.5041 72.0563C79.4142 51.719 44.6668 16.9815 18.3966 40.7295C18.4751 54.6349 33.6064 80.3677 93.5041 72.0563Z"
      stroke="#018554"
      strokeWidth="2.74833"
    />
    <path
      d="M19.502 40.5214C34.4384 44.4346 55.343 51.8057 70.7771 64.2983"
      stroke="#018554"
      strokeWidth="2.74833"
    />
  </svg>
);

interface LeafConfig {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  rotateDeg: number;
  sway: number;
  opacity: number;
}

const LEAF_COLORS = ["#CCFF00", "#D4FF33", "#C8DC00", "#BFEB00", "#E0FF66"];

const FallingLeaves = () => {
  const [leaves] = useState<LeafConfig[]>(() => {
    const count = 14;
    return Array.from({ length: count }, (_, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      return {
        id: i,
        left: Math.random() * 100,
        size: 16 + Math.random() * 22,
        duration: 16 + Math.random() * 14,
        delay: Math.random() * 22,
        color: LEAF_COLORS[i % LEAF_COLORS.length],
        rotateDeg: dir * (320 + Math.random() * 120),
        sway: (40 + Math.random() * 60) * dir,
        opacity: 0.5 + Math.random() * 0.4,
      } as LeafConfig;
    });
  });

  return (
    <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute leaf-fall"
          style={
            {
              left: `${leaf.left}%`,
              top: "-12%",
              width: `${leaf.size}px`,
              height: `${leaf.size}px`,
              opacity: leaf.opacity,
              animationDuration: `${leaf.duration}s`,
              animationDelay: `-${leaf.delay}s`,
              "--leaf-sway": `${leaf.sway}px`,
              "--leaf-rotate": `${leaf.rotateDeg}deg`,
            } as React.CSSProperties
          }
        >
          <LeafShape color={leaf.color} />
        </div>
      ))}
    </div>
  );
};

// ─── Data ────────────────────────────────────────────────────────────────────

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Platform", href: "#platform" },
];

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How it Works", href: "#how-it-works" },
    { label: "Pricing", href: "/pricing" },
    { label: "Changelog", href: "/changelog" },
  ],
  Platform: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Create Journey", href: "/journeys/create" },
    { label: "Feed", href: "/feed" },
    { label: "Explore", href: "/explore" },
  ],
  Account: [
    { label: "Sign In", href: "/auth" },
    { label: "Get Started", href: "/register" },
    { label: "Settings", href: "/settings" },
  ],
  Legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

const platformCards = [
  {
    title: "Get Started",
    description:
      "Create your account and begin your first learning journey in under 60 seconds.",
    href: "/register",
    icon: Zap,
    accent: true,
  },
  {
    title: "Sign In",
    description: "Already have an account? Jump right back into your progress.",
    href: "/auth",
    icon: Lock,
    accent: false,
  },
  {
    title: "Dashboard",
    description:
      "View all your journeys, track milestones, and see your growth at a glance.",
    href: "/dashboard",
    icon: Layout,
    accent: false,
  },
  {
    title: "Community Feed",
    description:
      "Discover what others are learning, get inspired, and grow together.",
    href: "/feed",
    icon: Globe,
    accent: false,
  },
  {
    title: "Create Journey",
    description:
      "Design structured learning paths with milestones, resources, and deadlines.",
    href: "/journeys/create",
    icon: Compass,
    accent: false,
  },
];

const features = [
  {
    title: "Build Learning Journeys",
    description:
      "Structure your growth with custom paths, milestones, and resources. Turn vague goals into actionable roadmaps.",
    icon: BookOpen,
    tag: "Journey",
  },
  {
    title: "Track Real Progress",
    description:
      "See your growth over time with visual progress tracking. Celebrate every milestone and stay motivated.",
    icon: TrendingUp,
    tag: "Analytics",
  },
  {
    title: "Share Updates",
    description:
      "Post journey updates, reflect on learnings, and document your growth story. Your progress becomes your portfolio.",
    icon: Share2,
    tag: "Community",
  },
  {
    title: "Follow & Learn",
    description:
      "Discover how others grow, follow their journeys, and learn from their paths. Growth is better together.",
    icon: Users,
    tag: "Network",
  },
];

const steps = [
  {
    number: "01",
    title: "Create Your Journey",
    description:
      "Define what you want to learn. Set milestones, deadlines, and resources. Transform abstract goals into structured plans.",
    icon: Target,
  },
  {
    number: "02",
    title: "Track Progress Daily",
    description:
      "Log your progress, mark milestones complete, and watch your growth curve climb. Consistency compounds into mastery.",
    icon: BarChart,
  },
  {
    number: "03",
    title: "Share & Grow Together",
    description:
      "Post updates, follow fellow learners, and build a community around your growth. Inspiration flows both ways.",
    icon: MessageCircle,
  },
];

const stats = [
  { value: "10K+", label: "Active Journeys" },
  { value: "50K+", label: "Milestones Reached" },
  { value: "2,400+", label: "Daily Updates" },
  { value: "98%", label: "Retention Rate" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [animatedStats, setAnimatedStats] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for stats animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimatedStats(true);
        }
      },
      { threshold: 0.3 },
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-rotate features on mobile
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased overflow-x-hidden">
      {/* ── Global Animations ── */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes count-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes leaf-fall {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(0deg);
          }
          25% {
            transform: translate3d(var(--leaf-sway), 27.5vh, 0) rotate(calc(var(--leaf-rotate) * 0.25));
          }
          50% {
            transform: translate3d(calc(var(--leaf-sway) * -1), 65vh, 0) rotate(calc(var(--leaf-rotate) * 0.5));
          }
          75% {
            transform: translate3d(var(--leaf-sway), 92.5vh, 0) rotate(calc(var(--leaf-rotate) * 0.75));
          }
          100% {
            transform: translate3d(0, 120vh, 0) rotate(var(--leaf-rotate));
          }
        }
        .leaf-fall {
          animation-name: leaf-fall;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float 6s ease-in-out 2s infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-slide-up { animation: slide-up 0.6s ease-out forwards; }
        .animate-count-up { animation: count-up 0.8s ease-out forwards; }
      `,
        }}
      />

      {/* ── Falling Leaves Overlay (transparent, page-wide) ── */}
      <FallingLeaves />

      {/* ── Navbar ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-black/8 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0 transition-transform duration-300 hover:scale-[1.02]"
            >
              <div className="relative w-[120px] h-[36px] sm:w-[140px] sm:h-[42px] lg:w-[160px] lg:h-[48px]">
                <Image
                  src="/logo.png"
                  alt="Growevo Logo"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-sm font-medium text-black/60 hover:text-black transition-all duration-300 group"
                >
                  {link.label}

                  <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#15803D] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/auth"
                className="px-4 py-2 text-sm font-medium text-black/60 hover:text-black rounded-xl hover:bg-black/[0.04] transition-all duration-300"
              >
                Sign In
              </Link>

              <Link
                href={isLoggedIn ? "/dashboard" : "/auth"}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#16A34A] rounded-xl transition-all duration-300 hover:bg-[#15803D] hover:-translate-y-0.5 shadow-md hover:shadow-lg"
              >
                {isLoggedIn ? "Dashboard" : "Get Started"}
              </Link>
            </div>

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center p-2 rounded-xl text-black/60 hover:text-black hover:bg-black/[0.04] transition-all"
              aria-label="Toggle menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="bg-white/97 backdrop-blur-xl border-b border-black/8 shadow-xl px-5 py-5 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-[15px] font-semibold text-black/70 hover:text-black py-3 px-4 rounded-xl hover:bg-black/5 transition-all"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-black/6 space-y-2.5">
              <Link
                href="/auth"
                className="block text-[15px] font-semibold text-black/60 hover:text-black py-3 px-4 rounded-xl hover:bg-black/5 transition-all"
              >
                Sign In
              </Link>
              <Link
                href={isLoggedIn ? "/dashboard" : "/auth"}
                className="block text-[15px] font-bold text-white bg-[#16A34A] px-4 py-3.5 rounded-xl text-center hover:bg-[#22C55E] transition-all shadow-lg shadow-[#16A34A]/20"
              >
                {isLoggedIn ? "Dashboard" : "Get Started Free"}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative bg-[#F0FDF4] pt-28 pb-20 lg:pt-44 lg:pb-32 overflow-hidden"
      >
        {/* Animated ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-225 h-600 rounded-full bg-[#16A34A]/25 blur-[120px] animate-pulse-glow" />
          <div className="absolute bottom-0 right-[-10%] w-400 h-100 rounded-full bg-[#16A34A]/20 blur-[80px] animate-float" />
          <div className="absolute top-[30%] left-[-5%] w-300 h-300 rounded-full bg-[#16A34A]/20 blur-[100px] animate-float-delayed" />
        </div>

        {/* Grid texture overlay */}
        <div
          className="absolute inset-0 z-0 opacity-[0.08]"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-[#16A34A]/40 animate-float"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${4 + i}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Badge */}
          <div
            className="flex justify-center mb-8 animate-slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#16A34A]/30 bg-[#16A34A]/10 text-[#15803D] text-xs font-semibold tracking-wide uppercase backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
              Now open to all builders & learners
            </div>
          </div>

          {/* Headline */}
          <div className="max-w-4xl mx-auto text-center">
            <h1
              className="text-[2.6rem] leading-[1.08] sm:text-6xl lg:text-[76px] font-black tracking-tight text-black mb-6 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              The platform for{" "}
              <span className="text-[#15803D] relative">
                human potential.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 400 12"
                  fill="none"
                >
                  <path
                    d="M2 8C50 2 150 2 200 8C250 14 350 14 398 8"
                    stroke="#15803D"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                </svg>
              </span>
            </h1>
            <p
              className="text-base sm:text-xl text-black/50 leading-relaxed mb-10 max-w-2xl mx-auto font-medium animate-slide-up"
              style={{ animationDelay: "0.3s" }}
            >
              Create structured growth journeys, track real progress, and
              connect with a community of builders turning ambition into
              achievement.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Link
                href={isLoggedIn ? "/dashboard" : "/auth"}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-base font-bold text-white bg-[#16A34A] hover:bg-[#22C55E] transition-all duration-300 px-8 py-4 rounded-xl shadow-xl shadow-[#16A34A]/20 hover:shadow-[#16A34A]/40 hover:-translate-y-0.5"
              >
                {isLoggedIn ? "Go to Dashboard" : "Sign In & Get Started"}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                href="/auth"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-base font-semibold text-black/70 hover:text-black border border-black/15 hover:border-black/30 hover:bg-black/5 transition-all duration-300 px-8 py-4 rounded-xl"
              >
                <Play className="w-4 h-4" />
                Sign In
              </Link>
            </div>

            {/* Social proof micro */}
            <div
              className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-black/30 text-xs sm:text-sm font-medium animate-slide-up"
              style={{ animationDelay: "0.5s" }}
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#15803D]/50" />
                10K+ active journeys
              </span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-black/20" />
              <span>50K+ milestones reached</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-black/20" />
              <span>98% retention rate</span>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F0FDF4] to-transparent z-10" />
      </section>

      {/* ── Product Preview ── */}
      <section className="py-16 lg:py-24 relative">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Dashboard Preview */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-black/8 shadow-2xl shadow-black/10 overflow-hidden hover:shadow-3xl hover:shadow-black/15 transition-shadow duration-500">
                {/* Browser chrome */}
                <div className="bg-[#F5F5F5] border-b border-black/6 px-5 py-3 flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#28CA41]" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="bg-white rounded-md px-4 py-1 text-xs text-black/30 font-medium border border-black/6">
                      growevo.app/dashboard
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Dashboard header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-base font-bold text-black">
                        Your Dashboard
                      </h3>
                      <p className="text-xs text-black/40 mt-0.5">
                        Monday, June 15, 2026
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#16A34A]/15 border border-[#16A34A]/30 flex items-center justify-center">
                        <TrendingUp className="w-3.5 h-3.5 text-[#15803D]" />
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-5">
                    {[
                      {
                        label: "Active Journeys",
                        value: "4",
                        sub: "+2 this month",
                        trend: "up",
                      },
                      {
                        label: "Milestones",
                        value: "23",
                        sub: "3 this week",
                        trend: "up",
                      },
                      {
                        label: "Day Streak",
                        value: "12",
                        sub: "Personal best",
                        trend: "fire",
                      },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="bg-white rounded-xl p-4 border border-black/5 hover:border-[#16A34A]/50 hover:bg-[#16A34A]/5 transition-all duration-300 group"
                      >
                        <div className="text-2xl font-black text-black mb-0.5 group-hover:scale-105 transition-transform">
                          {stat.value}
                        </div>
                        <div className="text-[10px] font-semibold text-black/40 uppercase tracking-wide">
                          {stat.label}
                        </div>
                        <div className="text-[10px] text-[#15803D] font-medium mt-1 flex items-center gap-1">
                          {stat.trend === "up" && "↑"}
                          {stat.trend === "fire" && "🔥"}
                          {stat.sub}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Journey list */}
                  <div className="space-y-2.5">
                    {[
                      {
                        title: "Full-Stack Engineering",
                        progress: 72,
                        color: "#16A34A",
                      },
                      {
                        title: "Machine Learning Fundamentals",
                        progress: 45,
                        color: "#15803D",
                      },
                      {
                        title: "Product Design Mastery",
                        progress: 30,
                        color: "#15803D",
                      },
                    ].map((journey, i) => (
                      <div
                        key={journey.title}
                        className="bg-white border border-black/6 rounded-xl p-4 hover:border-black/12 hover:shadow-md transition-all duration-300 group cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-black group-hover:text-[#15803D] transition-colors">
                            {journey.title}
                          </span>
                          <span
                            className="text-xs font-bold"
                            style={{ color: i === 0 ? "#15803D" : "#666" }}
                          >
                            {journey.progress}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-black/5 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-1000 ease-out group-hover:brightness-110"
                            style={{
                              width: `${journey.progress}%`,
                              backgroundColor: i === 0 ? "#16A34A" : "#E0E0E0",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Side cards */}
            <div className="lg:col-span-5 space-y-5">
              {/* Journey Card */}
              <div className="bg-white rounded-2xl overflow-hidden border border-[#16A34A]/30 shadow-xl shadow-black/20 hover:shadow-2xl hover:shadow-black/30 transition-all duration-300 hover:-translate-y-1">
                <div className="border-b border-[#16A34A]/20 px-5 py-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
                  <span className="text-xs font-bold text-black/60 uppercase tracking-widest">
                    Active Journey
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-black mb-0.5">
                    React Advanced Patterns
                  </h4>
                  <p className="text-xs text-black/40 mb-5">
                    12 milestones · 8 completed · 67%
                  </p>
                  <div className="space-y-2.5">
                    {[
                      { label: "Custom Hooks", done: true },
                      { label: "Compound Components", done: true },
                      { label: "Render Props Pattern", done: true },
                      { label: "State Machines", done: false },
                      { label: "Performance Optimization", done: false },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 group cursor-pointer"
                      >
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-all duration-300 ${
                            item.done
                              ? "bg-[#16A34A] text-white"
                              : "border border-[#16A34A]/30 bg-[#16A34A]/5 group-hover:border-[#16A34A]/70"
                          }`}
                        >
                          {item.done && <Check className="w-3 h-3" />}
                        </div>
                        <span
                          className={`text-sm font-medium transition-colors ${item.done ? "text-black/40 line-through" : "text-black/80 group-hover:text-black"}`}
                        >
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Community Feed Card */}
              <div className="bg-white rounded-2xl border border-black/8 shadow-lg shadow-black/5 p-5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-linear-to-br from-[#16A34A] to-[#15803D] flex items-center justify-center text-black text-xs font-black shrink-0 shadow-md">
                    AP
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-black">
                        Aisha Patel
                      </span>
                      <span className="text-xs text-black/30">2h ago</span>
                    </div>
                    <p className="text-xs text-black/40">
                      Completed milestone in ML Fundamentals
                    </p>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-black/5">
                  <p className="text-sm text-black/70 leading-relaxed">
                    Just finished the gradient descent module! The visual
                    intuition finally clicked. Next up: neural networks
                    architecture. 🧠
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-3">
                  <button className="flex items-center gap-1.5 text-xs font-semibold text-black/40 hover:text-[#FF4757] hover:scale-105 transition-all">
                    <Heart className="w-4 h-4" />
                    24
                  </button>
                  <button className="flex items-center gap-1.5 text-xs font-semibold text-black/40 hover:text-black hover:scale-105 transition-all">
                    <MessageCircle className="w-4 h-4" />8
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section
        id="features"
        className="py-20 lg:py-28 bg-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-125 h-125 bg-[#16A34A]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative">
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#15803D] bg-[#16A34A]/20 px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
              <Sparkles className="w-3 h-3" />
              Core Features
            </div>
            <h2 className="text-[2rem] sm:text-5xl font-black tracking-tight text-black leading-tight">
              Everything you need to grow.
            </h2>
            <p className="text-lg text-black/50 mt-4 font-medium">
              Four core pillars designed to turn your ambitions into measurable
              outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                onMouseEnter={() => setActiveFeature(i)}
                className={`group relative rounded-2xl p-5 sm:p-7 border transition-all duration-500 cursor-pointer ${
                  i === 0 || activeFeature === i
                    ? "bg-[#16A34A] border-transparent shadow-xl shadow-[#16A34A]/30 scale-[1.02]"
                    : "bg-white border-black/6 hover:border-black/12 hover:shadow-lg hover:-translate-y-1"
                }`}
              >
                <div
                  className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-5 ${
                    i === 0 || activeFeature === i
                      ? "bg-white/20 text-white"
                      : "bg-black/5 text-black/40"
                  }`}
                >
                  {feature.tag}
                </div>
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                    i === 0 || activeFeature === i
                      ? "bg-black text-[#16A34A] scale-110"
                      : "bg-black/5 text-black/60 group-hover:bg-[#16A34A]/20 group-hover:text-[#15803D]"
                  }`}
                >
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3
                  className={`text-base font-bold mb-2 transition-colors ${i === 0 || activeFeature === i ? "text-white" : "text-black"}`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed transition-colors ${i === 0 || activeFeature === i ? "text-white/80" : "text-black/50"}`}
                >
                  {feature.description}
                </p>

                <div
                  className={`absolute bottom-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    i === 0 || activeFeature === i
                      ? "bg-white/20 text-white opacity-100"
                      : "bg-black/5 text-black/20 opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section
        id="how-it-works"
        className="py-20 lg:py-28 bg-white relative overflow-hidden"
      >
        <div className="absolute bottom-0 left-0 w-100 h-100 bg-[#16A34A]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#15803D] bg-[#16A34A]/20 px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
              <Target className="w-3 h-3" />
              How it works
            </div>
            <h2 className="text-[2rem] sm:text-5xl font-black tracking-tight text-black leading-tight">
              Three steps to mastery.
            </h2>
            <p className="text-lg text-black/50 mt-4 font-medium">
              A simple system that turns intention into transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative group">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[55%] right-[-20%] z-10">
                    <div className="h-px border-t-2 border-dashed border-[#16A34A]/30" />
                  </div>
                )}
                <div className="bg-white rounded-2xl border border-black/5 p-6 sm:p-8 hover:border-[#16A34A]/40 hover:bg-[#F0FDF4] transition-all duration-500 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 group/card">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center group-hover/card:scale-110 transition-transform duration-300 shadow-lg">
                      <step.icon className="w-5 h-5 text-[#16A34A]" />
                    </div>
                    <span className="text-4xl font-black text-black/6 group-hover/card:text-[#16A34A]/20 transition-colors">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3 group-hover/card:text-[#15803D] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-black/50 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Bar (replaced testimonials) ── */}
      <section
        ref={statsRef}
        className="py-20 lg:py-28 bg-[#F0FDF4] relative overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#16A34A]/20 rounded-full blur-[120px] animate-pulse-glow" />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#15803D] bg-[#16A34A]/10 px-3 py-1 rounded-full mb-4 uppercase tracking-wide border border-[#16A34A]/20">
              <TrendingUp className="w-3 h-3" />
              Impact
            </div>
            <h2 className="text-[2rem] sm:text-5xl font-black tracking-tight text-black leading-tight">
              Numbers that speak.
            </h2>
            <p className="text-lg text-black/40 mt-4 font-medium max-w-xl mx-auto">
              Real growth, real progress, real community. Here is what we have
              built together.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`relative group p-6 rounded-2xl bg-white border border-[#16A34A]/10 hover:border-[#16A34A]/50 hover:bg-[#16A34A]/5 transition-all duration-500 hover:-translate-y-1 ${
                  animatedStats ? "animate-count-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#15803D] mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-black/40 uppercase tracking-widest">
                  {stat.label}
                </div>
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#16A34A]/20 group-hover:bg-[#16A34A]/50 transition-colors" />
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-black/20 text-sm">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#15803D]" />
              <span>Free forever plan</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#15803D]" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#15803D]" />
              <span>Open source community</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#15803D]" />
              <span>GDPR compliant</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Platform Nav Section ── */}
      <section
        id="platform"
        className="py-20 lg:py-28 bg-[#F0FDF4] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#16A34A]/15 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative">
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#15803D] bg-[#16A34A]/10 px-3 py-1 rounded-full mb-4 uppercase tracking-wide border border-[#16A34A]/20">
              <Compass className="w-3 h-3" />
              Platform
            </div>
            <h2 className="text-[2rem] sm:text-5xl font-black tracking-tight text-black leading-tight">
              Start using Growevo now.
            </h2>
            <p className="text-lg text-black/40 mt-4 font-medium">
              No waiting. No email lists. Jump in directly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {platformCards.map((card, i) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group relative rounded-2xl p-5 sm:p-7 border transition-all duration-500 hover:-translate-y-1 overflow-hidden ${
                  card.accent
                    ? "bg-[#16A34A] border-transparent hover:bg-[#22C55E] hover:shadow-xl hover:shadow-[#16A34A]/30"
                    : "bg-white border-[#16A34A]/20 hover:bg-[#16A34A]/5 hover:border-white/15 hover:shadow-xl hover:shadow-black/20"
                }`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div
                    className={`absolute inset-0 ${card.accent ? "bg-gradient-to-br from-[#22C55E]/20 to-transparent" : "bg-gradient-to-br from-white/5 to-transparent"}`}
                  />
                </div>

                <div className="relative z-10">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 ${
                      card.accent ? "bg-black/15" : "bg-[#16A34A]/10"
                    }`}
                  >
                    <card.icon
                      className={`w-5 h-5 ${card.accent ? "text-white" : "text-black/60"}`}
                    />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3
                      className={`text-base font-bold ${card.accent ? "text-white" : "text-black"}`}
                    >
                      {card.title}
                    </h3>
                    <ExternalLink
                      className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${card.accent ? "text-white/60" : "text-black/40"}`}
                    />
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${card.accent ? "text-white/80" : "text-black/40"}`}
                  >
                    {card.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="relative rounded-[32px] border border-black/5 bg-gradient-to-b from-[#F8FFF9] to-white p-8 lg:p-16 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute -top-24 right-0 w-96 h-96 bg-[#C8DC00]/20 blur-3xl rounded-full" />
            <div className="absolute -bottom-24 left-0 w-96 h-96 bg-[#00C950]/10 blur-3xl rounded-full" />

            <div className="relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00C950]/20 bg-[#00C950]/5 text-[#00A63E] text-sm font-semibold mb-8">
                🚀 Your Evolution Starts Today
              </div>

              <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-black mb-6 max-w-4xl mx-auto leading-tight">
                Meet the person
                <br />
                you'll become in
                <span className="text-[#00C950]"> 365 days.</span>
              </h2>

              <p className="max-w-2xl mx-auto text-lg text-black/60 leading-relaxed mb-12">
                Every habit completed. Every goal achieved. Every small action
                compounds into a completely different version of you.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
                <div className="rounded-2xl border border-black/5 bg-white p-6">
                  <div className="text-3xl font-black text-black">365</div>
                  <div className="text-sm text-black/50 mt-1">
                    Days of Progress
                  </div>
                </div>

                <div className="rounded-2xl border border-black/5 bg-white p-6">
                  <div className="text-3xl font-black text-black">1000+</div>
                  <div className="text-sm text-black/50 mt-1">
                    Better Decisions
                  </div>
                </div>

                <div className="rounded-2xl border border-black/5 bg-white p-6">
                  <div className="text-3xl font-black text-[#00C950]">1</div>
                  <div className="text-sm text-black/50 mt-1">
                    Better Version
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href={isLoggedIn ? "/dashboard" : "/register"}
                  className="
              px-8 py-4
              rounded-2xl
              bg-[#00C950]
              text-white
              font-bold
              shadow-[0_15px_50px_rgba(0,201,80,0.25)]
              hover:-translate-y-1
              transition-all
            "
                >
                  Start Your Evolution
                </Link>

                <Link
                  href="/auth"
                  className="
              px-8 py-4
              rounded-2xl
              border
              border-black/10
              text-black/70
              hover:bg-black/[0.03]
              transition-all
            "
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-white border-t border-[#16A34A]/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 lg:gap-12">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2.5 mb-5 group">
                <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-[#16A34A]/20 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/favicon/icon-192x192.png"
                    alt="Growevo Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="text-lg font-black text-black tracking-tight">
                  Growevo
                </span>
              </Link>
              <p className="text-sm text-black/40 leading-relaxed max-w-xs font-medium">
                Structure your growth. Track real progress. Build a community
                around your learning.
              </p>
            </div>

            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-xs font-bold text-black/60 uppercase tracking-widest mb-4">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-black/40 hover:text-black/80 transition-colors font-medium"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#16A34A]/10 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-sm text-black/25 font-medium">
              &copy; 2026 Growevo. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              {["/privacy", "/terms", "/status"].map((href) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-black/25 hover:text-black/50 transition-colors font-medium capitalize"
                >
                  {href.replace("/", "")}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
