"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Check,
  Clock,
  CreditCard,
  FileText,
  Headphones,
  Kanban,
  MessageCircle,
  Minus,
  Plus,
  Rocket,
  Server,
  Settings2,
  Target,
  Users,
  Workflow,
  X,
} from "lucide-react";

export interface CrmPageProps {
  onNavigateContact?: (serviceName?: string, category?: string) => void;
}

interface CrmTier {
  id: string;
  title: string;
  pricePerUser?: number;
  audience: string;
  recommended?: boolean;
  custom?: boolean;
  features: string[];
}

const CRM_TIERS: CrmTier[] = [
  {
    id: "starter",
    title: "Starter",
    pricePerUser: 249,
    audience: "For small teams and individuals",
    features: [
      "Leads management",
      "Follow-ups management",
      "Team management",
      "Task management",
      "Standard cloud included",
      "Maintenance included",
    ],
  },
  {
    id: "professional",
    title: "Professional",
    pricePerUser: 649,
    audience: "For growing sales and billing teams",
    recommended: true,
    features: [
      "Everything in Starter",
      "Invoice & bills generation",
      "Quotation maker",
      "Accounting",
      "Standard cloud included",
      "Maintenance included",
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise",
    pricePerUser: 849,
    audience: "For established, multi-department teams",
    features: [
      "Everything in Professional",
      "Departments management system",
      "Standard cloud included",
      "Maintenance included",
    ],
  },
  {
    id: "custom",
    title: "Corporate",
    custom: true,
    audience: "For businesses with unique requirements",
    features: [
      "Custom modules and workflows",
      "Custom user limits and pricing",
      "Custom hosting and deployment",
      "Custom integrations and APIs",
      "Custom reports and dashboards",
      "Dedicated onboarding and support",
    ],
  },
];

const HOSTING_OPTIONS = [
  {
    id: "standard",
    title: "Standard Managed Cloud",
    subtitle:
      "Shared VPS with a separate CRM installation and database. Storage depends on your plan.",
    summaryLabel: "Standard Managed Cloud & maintenance",
    monthlyPrice: 0,
    priceLabel: "Included",
  },
  {
    id: "dedicated",
    title: "Dedicated Cloud",
    subtitle: "Exclusive managed VPS with 8 GB RAM and 50 GB usable data.",
    summaryLabel: "Dedicated Cloud",
    monthlyPrice: 1300,
    priceLabel: "₹1,300/mo",
  },
  {
    id: "high-perf",
    title: "High Performance Dedicated Cloud",
    subtitle: "Exclusive managed VPS with 16 GB RAM and 100 GB usable data.",
    summaryLabel: "High Performance Dedicated Cloud",
    monthlyPrice: 2600,
    priceLabel: "₹2,600/mo",
  },
] as const;

const BILLING_PERIODS = [
  {
    months: 1,
    label: "1 month",
    sublabel: "List pricing",
    periodText: "month",
  },
  { months: 12, label: "1 year", sublabel: "Recommended", periodText: "year" },
  {
    months: 24,
    label: "2 years",
    sublabel: "Approval required",
    periodText: "2 years",
  },
] as const;

const COMPARISON_ROWS: {
  feature: string;
  values: [string, string, string, string];
}[] = [
  {
    feature: "Price per user / month",
    values: ["₹249", "₹649", "₹849", "On quote"],
  },
  { feature: "Leads management", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Follow-ups management", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Team management", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Task management", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Invoice & bills generation", values: ["—", "✓", "✓", "✓"] },
  { feature: "Quotation maker", values: ["—", "✓", "✓", "✓"] },
  { feature: "Accounting", values: ["—", "✓", "✓", "✓"] },
  { feature: "Departments management system", values: ["—", "—", "✓", "✓"] },
  { feature: "Custom modules & integrations", values: ["—", "—", "—", "✓"] },
  { feature: "Standard cloud hosting", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Routine maintenance & backups", values: ["✓", "✓", "✓", "✓"] },
];

const FEATURE_BAR_ITEMS = [
  { label: "Lead management", icon: Target },
  { label: "Customer management", icon: Users },
  { label: "Quotations & proposals", icon: FileText },
  { label: "Sales pipeline", icon: Kanban },
  { label: "Reports & analytics", icon: BarChart3 },
];

const INDUSTRIES = [
  {
    title: "Retail & eCommerce",
    image:
      "https://i.pinimg.com/736x/f7/77/9e/f7779e324ea2a4b957f6a8a9947d0cd0.jpg",
    alt: "Retail business",
  },
  {
    title: "Agencies & services",
    image:
      "https://i.pinimg.com/1200x/2d/b9/1b/2db91b6c0a38576e28d9916b1e764769.jpg",
    alt: "Agency team",
  },
  {
    title: "Sales & trading",
    image:
      "https://i.pinimg.com/1200x/b3/d7/d2/b3d7d2e07ebdfefa00fa3ae96bef9a18.jpg",
    alt: "Sales professional",
  },
  {
    title: "Manufacturing & distributors",
    image:
      "https://i.pinimg.com/1200x/9c/ec/44/9cec44d41f4512d4e7a2ac77e0a40c7d.jpg",
    alt: "Manufacturing professional",
  },
  {
    title: "Traders & Wholesalers",
    image:
      "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Wholesale warehouse and inventory",
  },
  {
    title: "Makeup Artists",
    image:
      "https://i.pinimg.com/736x/10/10/39/101039d0c3d291f4a1de1c3c05583883.jpg",
    alt: "Professional makeup artist applying makeup",
  },
  {
    title: "Real Estate",
    image:
      "https://i.pinimg.com/736x/9d/5e/c8/9d5ec80d53b02af14c7a3d1a3a8e83a9.jpg",
    alt: "Real estate professional discussing property",
  },
  {
    title: "Education",
    image:
      "https://images.pexels.com/photos/5212325/pexels-photo-5212325.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Teacher conducting a classroom lesson",
  },
  {
    title: "Hospitals & Clinics",
    image:
      "https://i.pinimg.com/736x/f2/5f/7d/f25f7d8551c7dbac82809ea8ccd0dc95.jpg",
    alt: "Healthcare professional in a clinic",
  },
  {
    title: "Gyms & Fitness Centers",
    image:
      "https://i.pinimg.com/1200x/46/f8/e6/46f8e6392825fa8fda1e76fac53053e0.jpg",
    alt: "Fitness trainer in a modern gym",
  },
];

// Only the top feature strip still uses the CSS marquee.
// The Industries carousel is driven by JS so it can be swiped and dragged.
const CRM_MARQUEE_CSS = `
@keyframes crm-marquee {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}
.crm-marquee-track { animation: crm-marquee 24s linear infinite; will-change: transform; }
.crm-marquee:hover .crm-marquee-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .crm-marquee-track { animation: none; }
}
`;

const ONBOARDING_STEPS = [
  {
    title: "Complete your purchase",
    text: "Choose your plan and pay securely.",
    icon: CreditCard,
  },
  {
    title: "Connect with your tech expert",
    text: "Our expert will reach out right after payment. Please keep yourself available.",
    icon: Headphones,
  },
  {
    title: "We set up your CRM",
    text: "Configured around your business needs and selected package.",
    icon: Settings2,
  },
  {
    title: "Go live",
    text: "Start managing your business with confidence.",
    icon: Rocket,
  },
];

const OWNERSHIP_CARDS = [
  {
    icon: Users,
    title: "Lead and customer records",
    text: "Every enquiry and customer in one place with notes, history and ownership.",
  },
  {
    icon: Workflow,
    title: "Custom pipelines",
    text: "Stages that match your sales process, with simple drag-and-drop movement.",
  },
  {
    icon: Bell,
    title: "Follow-up reminders",
    text: "Never miss a call back. Tasks and reminders reach the right person on time.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp and email",
    text: "Message customers from the CRM and keep the full conversation on record.",
  },
  {
    icon: BarChart3,
    title: "Reports and dashboards",
    text: "See team performance, conversions and revenue without exporting to Excel.",
  },
  {
    icon: Server,
    title: "Your server, your data",
    text: "Hosted under your name with role-based access and full code handover.",
  },
];

// Replace with your WhatsApp number (country code + number, digits only),
// or swap this helper for your existing shared `waLink` import.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";
const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const CTA_NAME = "CRM";
const CTA_CATEGORY = "Get Your CRM";

const EXTRA_STORAGE_PRICE_PER_BLOCK = 599;
const CUSTOM_WORKFLOW_PRICE = 25000;

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
const formatMoney = (n: number) =>
  "₹" +
  n.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

/* Shared style tokens */
const card = "rounded-2xl border border-[#e2e6dc] bg-white";
const h2 = "text-3xl font-semibold tracking-tight text-[#14241c] sm:text-4xl";
const muted = "text-[#5b6a62]";
const primaryBtn =
  "inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#174a30] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#123e2a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174a30]";
const secondaryBtn =
  "inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#cfd6c8] bg-white px-5 py-2.5 text-sm font-semibold text-[#14241c] transition-colors hover:bg-[#f3f5ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174a30]";
const stepBtn =
  "flex h-9 w-9 cursor-pointer items-center justify-center bg-[#f3f5ef] text-[#174a30] transition-colors hover:bg-[#e6ebdd] disabled:cursor-not-allowed disabled:opacity-40";
const numInput =
  "h-9 w-16 bg-white text-center text-sm font-semibold text-[#14241c] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

export const CrmPage: React.FC<CrmPageProps> = ({ onNavigateContact }) => {
  const [users, setUsers] = useState(1);
  const [selectedTierId, setSelectedTierId] = useState<string | null>(null);
  const [billingMonths, setBillingMonths] = useState<1 | 12 | 24>(12);
  const [hostingId, setHostingId] = useState<string>("standard");
  const [extraStorageBlocks, setExtraStorageBlocks] = useState(0);
  const [customWorkflow, setCustomWorkflow] = useState(false);
  const [additionalModule, setAdditionalModule] = useState(false);
  const [apiIntegration, setApiIntegration] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const configRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  // Industries carousel (swipe / drag + auto-scroll)
  const industriesRef = useRef<HTMLDivElement>(null);
  const industriesPaused = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0 });

  const pauseIndustries = () => {
    industriesPaused.current = true;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  };

  const resumeIndustries = (delay = 1500) => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      industriesPaused.current = false;
    }, delay);
  };

  useEffect(() => {
    const el = industriesRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const SPEED = 40; // px per second
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;

    // Content is rendered twice, so wrapping at half the width is seamless
    const wrap = () => {
      const half = el.scrollWidth / 2;
      if (half <= 0) return;
      if (el.scrollLeft >= half) el.scrollLeft -= half;
      else if (el.scrollLeft <= 0) el.scrollLeft += half;
    };

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (industriesPaused.current || reduceMotion) {
        pos = el.scrollLeft; // stay in sync with user scrolling
      } else {
        pos += (SPEED * dt) / 1000; // keep float position (scrollLeft rounds)
        el.scrollLeft = pos;
        wrap();
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };

    el.addEventListener("scroll", wrap, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", wrap);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    };
  }, []);

  // Mouse drag (touch uses native swipe scrolling)
  const onIndustriesPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pauseIndustries();
    if (e.pointerType !== "mouse") return;
    const el = industriesRef.current;
    if (!el) return;
    drag.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
    };
    el.setPointerCapture(e.pointerId);
  };

  const onIndustriesPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = industriesRef.current;
    if (!drag.current.active || !el) return;
    el.scrollLeft =
      drag.current.startScroll - (e.clientX - drag.current.startX);
  };

  const onIndustriesPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current.active = false;
    if (e.pointerType === "mouse") {
      industriesRef.current?.releasePointerCapture?.(e.pointerId);
    }
    resumeIndustries(e.pointerType === "mouse" ? 300 : 1500);
  };

  useEffect(() => {
    const el = heroVideoRef.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.play().catch((err) => console.log("Hero video blocked:", err));
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!helpOpen && !quoteModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHelpOpen(false);
        setQuoteModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [helpOpen, quoteModalOpen]);

  const selectedTier = CRM_TIERS.find((t) => t.id === selectedTierId) ?? null;
  const selectedHosting =
    HOSTING_OPTIONS.find((h) => h.id === hostingId) ?? HOSTING_OPTIONS[0];
  const selectedPeriod =
    BILLING_PERIODS.find((b) => b.months === billingMonths) ??
    BILLING_PERIODS[1];

  const handleUserInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setUsers(Number.isNaN(val) ? 1 : Math.min(10000, Math.max(1, val)));
  };

  const handleStorageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setExtraStorageBlocks(
      Number.isNaN(val) ? 0 : Math.min(500, Math.max(0, val)),
    );
  };

  const handleConfigurePlan = (tierId: string) => {
    setSelectedTierId(tierId);
    setTimeout(() => {
      configRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  // Order summary calculations
  const crmSubtotal = selectedTier
    ? round2((selectedTier.pricePerUser ?? 0) * users * billingMonths)
    : 0;
  const hostingTotal = round2(selectedHosting.monthlyPrice * billingMonths);
  const storageTotal = round2(
    extraStorageBlocks * EXTRA_STORAGE_PRICE_PER_BLOCK * billingMonths,
  );
  const workflowTotal = customWorkflow ? CUSTOM_WORKFLOW_PRICE : 0;
  const subtotal = round2(
    crmSubtotal + hostingTotal + storageTotal + workflowTotal,
  );
  const gst = round2(subtotal * 0.18);
  const estimatedPayable = round2(subtotal + gst);
  const renewalEstimate = round2(
    (crmSubtotal + hostingTotal + storageTotal) * 1.18,
  );

  const handleProceedToContact = () => {
    setQuoteModalOpen(false);
    if (!selectedTier) return;
    const summaryLabel = `CRM ${selectedTier.title} (${users} user${users > 1 ? "s" : ""}, ${selectedPeriod.label})`;
    onNavigateContact?.(summaryLabel, "Get Your CRM");
  };

  return (
    <div className="min-h-screen w-full bg-[#f7f8f4] pb-16 pt-24 text-[#14241c] selection:bg-[#c4f21b] selection:text-[#14241c]">
      <style>{CRM_MARQUEE_CSS}</style>
      <main className="mx-auto max-w-[95vw] px-4 pt-4 sm:px-6">
        {/* Hero */}
        <section
          id="top"
          className="grid overflow-hidden rounded-[28px] border border-[#e2e6dc] bg-[#FEFEFE] text-[#0f2a1d] lg:grid-cols-[2fr_2.5fr]"
        >
          <div className="flex flex-col justify-center px-7 py-12 sm:px-10 lg:px-12 lg:py-20">
            <h1 className="max-w-[640px] text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[56px]">
              A smarter CRM for Indian businesses.
            </h1>
            <p className="mt-5 max-w-[500px] text-base leading-relaxed text-[#0f2a1d]/75 sm:text-lg">
              Manage leads, customers, quotations, proposals and your sales
              pipeline in one place.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center rounded-lg bg-[#0f2a1d] px-6 py-3 text-sm font-semibold text-[#FEFEFE] transition-colors hover:bg-[#174a30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2a1d]"
              >
                Get started
              </a>
              <a
                href="#features"
                className="inline-flex items-center rounded-lg border border-[#0f2a1d]/30 px-6 py-3 text-sm font-semibold text-[#0f2a1d] transition-colors hover:bg-[#0f2a1d]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2a1d]"
              >
                Explore features
              </a>
            </div>
            <ul className="mt-10 flex flex-col gap-2.5 border-t border-[#0f2a1d]/15 pt-6 text-sm text-[#0f2a1d]/80 sm:flex-row sm:flex-wrap sm:gap-x-8">
              {[
                "Cloud hosting included",
                "Maintenance and backups included",
                "Full code handover",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#174a30]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Video: edge-to-edge, 3px cropped from right and bottom */}
          <div className="relative aspect-[4/4] w-full sm:aspect-video lg:aspect-auto lg:min-h-[520px]">
            <video
              ref={heroVideoRef}
              poster="/solutions/crm_hero.jpeg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              className="absolute -bottom-[3px] -right-[3px] left-0 top-0 h-[calc(100%+3px)] w-[calc(100%+3px)] max-w-none object-cover"
            >
              <source src="/crm/crm-hero.mp4" type="video/mp4" />
            </video>
          </div>
        </section>

        {/* Capability strip (endless carousel) */}
        <div className="crm-marquee relative mt-6 overflow-hidden border-y border-[#111111]/10 bg-white py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
          <div className="crm-marquee-track flex w-max items-center">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 || undefined}
                className="flex shrink-0 items-center gap-14 pr-14"
              >
                {FEATURE_BAR_ITEMS.map(({ label, icon: Icon }) => (
                  <span
                    key={`${dup}-${label}`}
                    className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-sm font-semibold text-[#111111]"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#111111] text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    {label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Value propositions */}
        <section id="features" className="pt-20">
          <div className="max-w-2xl">
            <h2 className={h2}>Everything your sales team needs.</h2>
            <p className={`mt-3 text-base ${muted}`}>
              From the first enquiry to the signed quotation, keep your whole
              sales process in one CRM.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Turn more leads into paying customers",
                text: "Track every enquiry from first contact to closed deal, with clear ownership and follow-ups.",
                src: "/crm/closing-deal.jpg",
                alt: "Sales professional",
                pos: "object-center",
              },
              {
                title: "Run your team from one dashboard",
                text: "Leads, tasks, follow-ups and reports together, so nothing slips between tools.",
                src: "/crm/crm.jpg",
                alt: "VisitingLink CRM dashboard",
                pos: "object-center",
              },
              {
                title: "Create quotations and proposals in minutes",
                text: "Prepare and send professional documents without leaving the CRM.",
                src: "/crm/create-qoutation.png",
                alt: "Quotation builder",
                pos: "object-top",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#e2e6dc] bg-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`aspect-[16/10] w-full object-cover ${item.pos}`}
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold leading-snug tracking-tight">
                    {item.title}
                  </h3>
                  <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Industries (swipe / drag + auto-scroll) */}
        <section className="pt-20">
          <div className="max-w-2xl">
            <h2 className={h2}>Works for every Indian business.</h2>
            <p className={`mt-3 text-base ${muted}`}>
              A flexible CRM that adapts to your industry, team and sales
              process.
            </p>
          </div>

          <div
            className="relative mt-10 overflow-hidden py-1"
            onMouseEnter={pauseIndustries}
            onMouseLeave={() => resumeIndustries(300)}
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f7f8f4] to-transparent sm:w-16" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f7f8f4] to-transparent sm:w-16" />

            <div
              ref={industriesRef}
              onPointerDown={onIndustriesPointerDown}
              onPointerMove={onIndustriesPointerMove}
              onPointerUp={onIndustriesPointerEnd}
              onPointerCancel={onIndustriesPointerEnd}
              onTouchEnd={() => resumeIndustries()}
              className="flex cursor-grab select-none overflow-x-auto overscroll-x-contain active:cursor-grabbing [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div className="flex w-max items-stretch">
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1 || undefined}
                    className="flex shrink-0 items-stretch gap-5 pr-5"
                  >
                    {INDUSTRIES.map((ind) => (
                      <article
                        key={`${dup}-${ind.title}`}
                        className="relative h-[300px] w-[240px] shrink-0 overflow-hidden rounded-3xl sm:w-[280px] md:w-[320px]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={ind.image}
                          alt={dup === 0 ? ind.alt : ""}
                          draggable={false}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a1d]/85 via-[#0f2a1d]/10 to-transparent" />
                        <h3 className="absolute inset-x-0 bottom-0 p-5 text-base font-semibold text-white">
                          {ind.title}
                        </h3>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#e2e6dc] bg-[#FEFEFE] text-[#0f2a1d] lg:grid-cols-[1fr_1.2fr] mt-16">
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-12 lg:p-14">
            <div>
              <h2 className="max-w-md text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl">
                Build stronger customer relationships.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#0f2a1d]/75">
                Give your team one place to follow up, collaborate and measure
                what works, so every customer gets a faster and better response.
              </p>
            </div>
            <div>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f2a1d] px-6 py-3 text-sm font-semibold text-[#FEFEFE] transition-colors hover:bg-[#174a30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2a1d]"
              >
                View pricing
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <ul className="divide-y divide-[#0f2a1d]/10 border-t border-[#0f2a1d]/10 lg:border-l lg:border-t-0">
            {[
              {
                icon: Clock,
                title: "Save time",
                text: "Automate reminders and repeat work so your team spends time selling, not chasing.",
              },
              {
                icon: Users,
                title: "Work together",
                text: "Share leads, notes and tasks across the team with clear ownership on every deal.",
              },
              {
                icon: BarChart3,
                title: "Decide with data",
                text: "See conversions, revenue and team performance at a glance, without spreadsheets.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="flex items-start gap-5 p-7 transition-colors hover:bg-[#0f2a1d]/[0.03] sm:p-9"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#0f2a1d] text-[#FEFEFE]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#0f2a1d]/75">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Onboarding */}
        <section
          id="support"
          aria-labelledby="onboarding-title"
          className="mt-16"
        >
          <div className="flex flex-wrap items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icon.png"
              alt="Visitinglink"
              className="h-12 w-12 object-contain"
            />
            <h2 id="onboarding-title" className={h2}>
              From purchase to going live.
            </h2>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ONBOARDING_STEPS.map(({ title, text, icon: Icon }, i) => (
              <li key={title} className={`${card} flex flex-col gap-3 p-5`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#eef3e6] text-[#174a30]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-[#9aa59f]">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold leading-snug">
                  {title}
                </h3>
                <p className={`text-sm leading-relaxed ${muted}`}>{text}</p>
              </li>
            ))}
          </ol>

          <div
            className={`${card} mt-5 flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm`}
          >
            <span>Need assistance? Raise a support ticket.</span>
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className={secondaryBtn}
            >
              Get help
            </button>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mt-20 scroll-mt-24">
          <div className="text-center">
            <h2 className={h2}>Pay only for the users you add.</h2>
            <p className={`mt-3 text-base ${muted}`}>
              Pick a plan, set your team size and see the exact price. Hosting
              and maintenance are already included.
            </p>

            <div className="mx-auto mt-6 flex w-fit flex-wrap items-center justify-center gap-3 rounded-full bg-[#174a30] px-10 py-1.5">
              <label
                htmlFor="crm-users-input"
                className="text-sm font-medium text-white"
              >
                Number of CRM users
              </label>
              <div className="inline-flex items-center overflow-hidden rounded-lg border border-[#cfd6c8] bg-white">
                <button
                  type="button"
                  aria-label="Remove user"
                  disabled={users <= 1}
                  onClick={() => setUsers((u) => Math.max(1, u - 1))}
                  className={stepBtn}
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  id="crm-users-input"
                  type="number"
                  min={1}
                  max={10000}
                  value={users}
                  onChange={handleUserInput}
                  className={numInput}
                />
                <button
                  type="button"
                  aria-label="Add user"
                  onClick={() => setUsers((u) => Math.min(10000, u + 1))}
                  className={stepBtn}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <span className="flex items-center text-xs text-white">
                You pay only for CRM users.
              </span>
            </div>
          </div>

          <div className="mx-auto mt-10 grid max-w-[95vw] grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
            {CRM_TIERS.map((tier) => {
              const isCustom = Boolean(tier.custom);
              const isSelected = selectedTierId === tier.id;
              const isRecommended = Boolean(tier.recommended);
              const monthlyTotal = round2((tier.pricePerUser ?? 0) * users);

              return (
                <article
                  key={tier.id}
                  className={`relative flex flex-col rounded-2xl bg-white p-7 transition-shadow ${
                    isRecommended
                      ? "border-2 border-[#174a30] shadow-[0_10px_30px_rgba(23,74,48,0.10)]"
                      : "border border-[#e2e6dc]"
                  } ${
                    isSelected
                      ? "ring-2 ring-[#174a30] ring-offset-2 ring-offset-[#f7f8f4]"
                      : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold">{tier.title}</h3>
                    {isRecommended && (
                      <span className="rounded-md bg-[#e9f5c4] px-2 py-0.5 text-xs font-medium text-[#174a30]">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className={`mt-1 min-h-[40px] text-sm ${muted}`}>
                    {tier.audience}
                  </p>

                  <div className="mt-5 min-h-[76px]">
                    {isCustom ? (
                      <>
                        <span className="text-3xl font-semibold tracking-tight">
                          Get a quote
                        </span>
                        <p className={`mt-1 text-xs ${muted}`}>
                          Pricing based on your requirements
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-3xl font-semibold tracking-tight">
                            {formatMoney(monthlyTotal)}
                          </span>
                          <span className={`text-sm ${muted}`}>/ month</span>
                        </div>
                        <p className={`mt-1 text-xs ${muted}`}>
                          {formatMoney(tier.pricePerUser ?? 0)} per user per
                          month for {users} user{users > 1 ? "s" : ""}, plus GST
                        </p>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      isCustom
                        ? onNavigateContact?.(
                            "CRM Corporate plan",
                            "Get Your CRM",
                          )
                        : handleConfigurePlan(tier.id)
                    }
                    className={`${
                      isRecommended ? primaryBtn : secondaryBtn
                    } mt-2 w-full`}
                  >
                    {isCustom
                      ? "Request a quote"
                      : isSelected
                        ? "Configuring this plan"
                        : "Configure plan"}
                  </button>

                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-[#edf0e8] pt-5 text-sm text-[#27332d]">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#174a30]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <p className={`mt-6 text-center text-sm ${muted}`}>
            Standard cloud hosting and maintenance are included. Custom
            development is billed separately.
          </p>

          <details
            className={`${card} group mx-auto mt-6 max-w-[95vw] px-6 py-4`}
          >
            <summary className="cursor-pointer text-sm font-semibold text-[#174a30]">
              Compare all plan features
            </summary>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#f3f5ef]">
                    <th className="p-3 font-semibold">Features</th>
                    <th className="p-3 font-semibold">Starter</th>
                    <th className="p-3 font-semibold">Professional</th>
                    <th className="p-3 font-semibold">Enterprise</th>
                    <th className="p-3 font-semibold">Corporate</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="border-b border-[#edf0e8]">
                      <td className="p-3">{row.feature}</td>
                      {row.values.map((v, i) => (
                        <td
                          key={i}
                          className={`p-3 ${v === "—" ? "text-[#9aa59f]" : ""}`}
                        >
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`mt-3 text-xs ${muted}`}>
              Proposed package features; confirm availability before purchase.
              Custom development and API integration are quoted separately.
            </p>
          </details>
        </section>

        {/* Configuration */}
        {selectedTier && (
          <section
            ref={configRef}
            id="config"
            className="mt-14 grid scroll-mt-24 grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]"
          >
            <div className={`${card} p-6 sm:p-8`}>
              <h2 className="text-2xl font-semibold tracking-tight">
                Configure your CRM
              </h2>

              <fieldset className="mt-6">
                <legend className="text-sm font-semibold">
                  Cloud hosting and deployment
                </legend>
                <div className="mt-3 space-y-2.5">
                  {HOSTING_OPTIONS.map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                        hostingId === opt.id
                          ? "border-[#174a30] bg-[#f3f8ee]"
                          : "border-[#e2e6dc] hover:bg-[#fafbf8]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="crm-hosting"
                        value={opt.id}
                        checked={hostingId === opt.id}
                        onChange={() => setHostingId(opt.id)}
                        className="mt-1 accent-[#174a30]"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-semibold">{opt.title}</div>
                        <div className={`mt-0.5 text-xs ${muted}`}>
                          {opt.subtitle}
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-semibold">
                        {opt.priceLabel}
                      </span>
                    </label>
                  ))}
                </div>
                <p className={`mt-3 text-xs leading-relaxed ${muted}`}>
                  The displayed dedicated data allowance is a minimum; larger
                  allocations require capacity approval. Premium upgrades are
                  optional, charged per business per month on top of the CRM
                  subscription, with no automatic discounts. Routine maintenance
                  and standard deployment are included, and Visitinglink handles
                  server administration. Capacity must be confirmed before
                  activation.
                </p>
              </fieldset>

              <fieldset className="mt-8 border-t border-[#edf0e8] pt-6">
                <legend className="sr-only">Additional data storage</legend>
                <h3 className="text-sm font-semibold">
                  Additional data storage
                </h3>
                <p className={`mt-1 text-xs ${muted}`}>
                  Extra storage in 10 GB blocks at ₹599 per block per month.
                </p>
                <div className="mt-3 inline-flex items-center overflow-hidden rounded-lg border border-[#cfd6c8] bg-white">
                  <button
                    type="button"
                    aria-label="Decrease extra storage blocks"
                    disabled={extraStorageBlocks <= 0}
                    onClick={() =>
                      setExtraStorageBlocks((b) => Math.max(0, b - 1))
                    }
                    className={stepBtn}
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={extraStorageBlocks}
                    onChange={handleStorageInput}
                    aria-label="Extra 10 GB storage blocks"
                    className={numInput}
                  />
                  <button
                    type="button"
                    aria-label="Increase extra storage blocks"
                    onClick={() =>
                      setExtraStorageBlocks((b) => Math.min(500, b + 1))
                    }
                    className={stepBtn}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="mt-3 text-sm">
                  Included 20 GB, extra {extraStorageBlocks * 10} GB, total{" "}
                  <strong>{20 + extraStorageBlocks * 10} GB</strong>
                </p>
                <p className={`mt-1.5 text-xs leading-relaxed ${muted}`}>
                  Storage is pooled within your business. Extra storage does not
                  increase RAM or processing power and is subject to capacity
                  confirmation.
                </p>
              </fieldset>

              <fieldset className="mt-8 border-t border-[#edf0e8] pt-6">
                <legend className="sr-only">Optional customization</legend>
                <h3 className="text-sm font-semibold">
                  Optional customization
                </h3>
                <div className="mt-2 divide-y divide-[#edf0e8]">
                  {[
                    {
                      label: "Custom workflow",
                      price: "₹25,000",
                      checked: customWorkflow,
                      set: setCustomWorkflow,
                    },
                    {
                      label: "Additional module",
                      price: "On quotation",
                      checked: additionalModule,
                      set: setAdditionalModule,
                    },
                    {
                      label: "API integration",
                      price: "On quotation",
                      checked: apiIntegration,
                      set: setApiIntegration,
                    },
                  ].map((opt) => (
                    <label
                      key={opt.label}
                      className="flex cursor-pointer items-center gap-3 py-3 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={opt.checked}
                        onChange={(e) => opt.set(e.target.checked)}
                        className="accent-[#174a30]"
                      />
                      <span className="flex-1">{opt.label}</span>
                      <span className="font-semibold">{opt.price}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-8 border-t border-[#edf0e8] pt-6">
                <h3 className="text-sm font-semibold">Maintenance and usage</h3>
                <p className={`mt-1 text-xs leading-relaxed ${muted}`}>
                  Routine maintenance and backups are included. WhatsApp, SMS,
                  AI, bulk email, manual data migration and third-party usage
                  are quoted separately.
                </p>
              </div>
            </div>

            {/* Order summary */}
            <aside
              className={`${card} self-start p-6 sm:p-8 lg:sticky lg:top-24`}
            >
              <h2 className="text-2xl font-semibold tracking-tight">
                Order summary
              </h2>

              <div className="mt-5">
                <strong className="block text-sm font-semibold">
                  Billing period
                </strong>
                <span className={`mt-0.5 block text-xs ${muted}`}>
                  Annual prepaid is recommended. Discount previews are
                  indicative and require approval.
                </span>
              </div>

              <div
                role="group"
                aria-label="Billing period"
                className="mt-3 grid grid-cols-3 gap-2"
              >
                {BILLING_PERIODS.map((period) => {
                  const active = billingMonths === period.months;
                  return (
                    <button
                      key={period.months}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBillingMonths(period.months)}
                      className={`cursor-pointer rounded-lg border px-2 py-2.5 text-center transition-colors ${
                        active
                          ? "border-[#174a30] bg-[#f3f8ee] ring-1 ring-[#174a30]"
                          : "border-[#e2e6dc] bg-white hover:bg-[#fafbf8]"
                      }`}
                    >
                      <div className="text-sm font-semibold">
                        {period.label}
                      </div>
                      <div
                        className={`mt-0.5 text-[11px] leading-tight ${muted}`}
                      >
                        {period.sublabel}
                      </div>
                    </button>
                  );
                })}
              </div>

              <dl className="mt-6 space-y-3 border-t border-[#edf0e8] pt-5 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#3d4b44]">
                    {selectedTier.title} CRM, {users} seat{users > 1 ? "s" : ""}
                    , {billingMonths} mo
                  </dt>
                  <dd className="whitespace-nowrap font-semibold">
                    {formatMoney(crmSubtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#3d4b44]">
                    {selectedHosting.summaryLabel}
                  </dt>
                  <dd className="whitespace-nowrap font-semibold">
                    {hostingTotal === 0
                      ? "Included"
                      : formatMoney(hostingTotal)}
                  </dd>
                </div>
                {storageTotal > 0 && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#3d4b44]">
                      Extra storage ({extraStorageBlocks * 10} GB),{" "}
                      {billingMonths} mo
                    </dt>
                    <dd className="whitespace-nowrap font-semibold">
                      {formatMoney(storageTotal)}
                    </dd>
                  </div>
                )}
                {workflowTotal > 0 && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#3d4b44]">
                      Custom workflow (one-time)
                    </dt>
                    <dd className="whitespace-nowrap font-semibold">
                      {formatMoney(workflowTotal)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-3 border-t border-[#edf0e8] pt-3">
                  <dt className="text-[#3d4b44]">Subtotal (before GST)</dt>
                  <dd className="whitespace-nowrap font-semibold">
                    {formatMoney(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#3d4b44]">GST (18%)</dt>
                  <dd className="whitespace-nowrap font-semibold">
                    {formatMoney(gst)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-[#cfd6c8] pt-4 text-lg font-semibold">
                  <dt>Estimated payable</dt>
                  <dd className="whitespace-nowrap">
                    {formatMoney(estimatedPayable)}
                  </dd>
                </div>
              </dl>

              <p className={`mt-3 text-xs leading-relaxed ${muted}`}>
                Renewal estimate at current rates:{" "}
                {formatMoney(renewalEstimate)} per {selectedPeriod.periodText},
                including GST. Final rates are subject to agreed terms.
              </p>

              {(additionalModule || apiIntegration) && (
                <p className="mt-3 text-xs font-medium text-[#174a30]">
                  Selected modules or integrations need a quotation before
                  payment.
                </p>
              )}

              <div className="mt-4 rounded-lg bg-[#f3f5ef] px-3.5 py-2.5 text-xs font-medium text-[#27332d]">
                Capacity and final quotation must be approved before payment.
              </div>

              <button
                type="button"
                onClick={() => setQuoteModalOpen(true)}
                className={`${primaryBtn} mt-5 w-full py-3`}
              >
                Review quote, {formatMoney(estimatedPayable)}
              </button>

              <p className={`mt-3 text-xs leading-relaxed ${muted}`}>
                Pricing preview only. Confirm capacity and quotation with
                Visitinglink before payment. Online payment and renewals are not
                integrated yet.
              </p>
            </aside>
          </section>
        )}

        {/* Ownership */}
        <section id="ownership" className="py-16 md:py-20">
          <h2 className={`${h2} max-w-2xl`}>
            Your platform, your code, your ownership.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {OWNERSHIP_CARDS.map(({ icon: Icon, title, text }) => (
              <div key={title} className={`${card} p-6`}>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#eef3e6] text-[#174a30]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className={`mt-1.5 text-sm leading-relaxed ${muted}`}>
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Video banner */}
      <section className="relative">
        <video
          ref={videoRef}
          src="/solutions/crm_vid.mp4"
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="aspect-video w-full object-cover"
        />
        <div className="absolute bottom-[13%] right-[7%] flex h-10 w-10 items-center justify-center rounded-full bg-white p-2 sm:h-12 sm:w-12 md:h-16 md:w-16 md:p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/icon.png"
            alt="VisitingLink"
            className="h-full w-full object-contain"
          />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[95vw] px-4 pt-4 sm:px-6">
          <div className="rounded-3xl bg-[#111111] px-6 py-14 text-center md:px-16 md:py-20">
            <h2 className="mx-auto max-w-3xl text-3xl font-normal leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to launch your {CTA_NAME} business?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#BDBDBD] md:text-lg">
              Tell us what you need and our team will share a tailored plan and
              commercial proposal, usually within one business day.
            </p>

            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onNavigateContact?.(CTA_NAME, CTA_CATEGORY)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
              >
                Request a proposal
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={waLink(
                  `Hello VisitingLink team, I want to get started with ${CTA_NAME}. Please share the details and next steps.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Help modal */}
      {helpOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-modal-title"
          onClick={() => setHelpOpen(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#14241c]/50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 id="help-modal-title" className="text-lg font-semibold">
                Need assistance?
              </h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setHelpOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-[#5b6a62] hover:bg-[#f3f5ef]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className={`mt-3 text-sm leading-relaxed ${muted}`}>
              Contact your Visitinglink technical expert to raise a support
              ticket. Keep your ticket ID handy for follow-ups.
            </p>
            <p className="mt-2 text-xs text-[#8a958f]">
              Online ticket submission is not available yet.
            </p>
            <button
              type="button"
              onClick={() => setHelpOpen(false)}
              className={`${primaryBtn} mt-5 w-full`}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Quote modal */}
      {quoteModalOpen && selectedTier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          onClick={() => setQuoteModalOpen(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#14241c]/50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 id="quote-modal-title" className="text-lg font-semibold">
                Quote summary
              </h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setQuoteModalOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-[#5b6a62] hover:bg-[#f3f5ef]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-4 space-y-2.5 rounded-xl bg-[#f7f8f4] p-4 text-sm">
              {[
                ["Plan", `${selectedTier.title} CRM`],
                ["Users", String(users)],
                ["Billing period", selectedPeriod.label],
                ["Hosting", selectedHosting.title],
                ["Total storage", `${20 + extraStorageBlocks * 10} GB`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className={muted}>{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
              <div className="flex justify-between border-t border-[#e2e6dc] pt-3 text-base">
                <dt className="font-semibold">Estimated payable</dt>
                <dd className="font-semibold">
                  {formatMoney(estimatedPayable)}
                </dd>
              </div>
            </dl>

            <p className={`mt-3 text-xs leading-relaxed ${muted}`}>
              Confirm capacity and final quotation with our team before payment.
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleProceedToContact}
                className={`${primaryBtn} flex-1`}
              >
                Request final quote
              </button>
              <button
                type="button"
                onClick={() => setQuoteModalOpen(false)}
                className={secondaryBtn}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CrmPage;
