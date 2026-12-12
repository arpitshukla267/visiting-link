"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  Check,
  Clock,
  CreditCard,
  FileText,
  Headphones,
  Kanban,
  Layers,
  MessageCircle,
  Minus,
  Plus,
  Rocket,
  Server,
  Settings2,
  Target,
  UserCheck,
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
  pricePerUser: number;
  audience: string;
  recommended?: boolean;
  icon: "basic" | "professional" | "enterprise";
  features: string[];
}

const CRM_TIERS: CrmTier[] = [
  {
    id: "starter",
    title: "Starter",
    pricePerUser: 249,
    audience: "For small teams & individuals",
    icon: "basic",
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
    audience: "For growing sales & billing teams",
    recommended: true,
    icon: "professional",
    features: [
      "Everything in Starter",
      "Invoice generation",
      "Quotation maker",
      "Leads & follow-ups management",
      "Team & task management",
      "Standard cloud included",
      "Maintenance included",
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise",
    pricePerUser: 849,
    audience: "For established & multi-department teams",
    icon: "enterprise",
    features: [
      "Everything in Professional",
      "Departments management system",
      "Invoice generation & quotation maker",
      "Leads, follow-ups, team & task management",
      "Standard cloud included",
      "Maintenance included",
    ],
  },
];

const HOSTING_OPTIONS = [
  {
    id: "standard",
    title: "Standard Managed Cloud",
    subtitle:
      "Shared VPS · separate CRM installation & database · plan-based storage",
    summaryLabel: "Standard Managed Cloud & maintenance",
    monthlyPrice: 0,
    priceLabel: "Included",
  },
  {
    id: "dedicated",
    title: "Dedicated Cloud",
    subtitle: "Exclusive managed VPS · 8 GB RAM · 50 GB usable data",
    summaryLabel: "Dedicated Cloud",
    monthlyPrice: 2499,
    priceLabel: "₹2,499/mo",
  },
  {
    id: "high-perf",
    title: "High Performance Dedicated Cloud",
    subtitle: "Exclusive managed VPS · 16 GB RAM · 100 GB usable data",
    summaryLabel: "High Performance Dedicated Cloud",
    monthlyPrice: 3499,
    priceLabel: "₹3,499/mo",
  },
] as const;

const BILLING_PERIODS = [
  {
    months: 1,
    label: "1 Month",
    sublabel: "List pricing",
    periodText: "month",
  },
  {
    months: 12,
    label: "1 Year",
    sublabel: "Recommended",
    periodText: "year",
  },
  {
    months: 24,
    label: "2 Years",
    sublabel: "List pricing · approval required",
    periodText: "2 years",
  },
] as const;

const COMPARISON_ROWS: {
  feature: string;
  values: [string, string, string];
}[] = [
  { feature: "Price per user / month", values: ["₹249", "₹649", "₹849"] },
  { feature: "Leads management", values: ["✓", "✓", "✓"] },
  { feature: "Follow-ups management", values: ["✓", "✓", "✓"] },
  { feature: "Team management", values: ["✓", "✓", "✓"] },
  { feature: "Task management", values: ["✓", "✓", "✓"] },
  { feature: "Invoice generation", values: ["—", "✓", "✓"] },
  { feature: "Quotation maker", values: ["—", "✓", "✓"] },
  { feature: "Departments management system", values: ["—", "—", "✓"] },
  { feature: "Standard cloud hosting", values: ["✓", "✓", "✓"] },
  { feature: "Routine maintenance & backups", values: ["✓", "✓", "✓"] },
];

const FEATURE_BAR_ITEMS = [
  { label: "Lead Management", icon: Target },
  { label: "Customer Management", icon: Users },
  { label: "Quotation & Proposal", icon: FileText },
  { label: "Sales Pipeline", icon: Kanban },
  { label: "Reports & Analytics", icon: BarChart3 },
];

const INDUSTRIES = [
  {
    title: "Retail & eCommerce",
    image:
      "https://images.pexels.com/photos/26861411/pexels-photo-26861411.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Retail business",
  },
  {
    title: "Agencies & Services",
    image:
      "https://images.pexels.com/photos/7652176/pexels-photo-7652176.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Agency team",
  },
  {
    title: "Sales & Trading",
    image:
      "https://images.pexels.com/photos/15598847/pexels-photo-15598847.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Sales professional",
  },
  {
    title: "Manufacturing & Distribution",
    image:
      "https://images.pexels.com/photos/31112251/pexels-photo-31112251.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Manufacturing professional",
  },
];

const CRM_MARQUEE_CSS = `
@keyframes crm-marquee {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}
.crm-marquee-track {
  animation: crm-marquee 24s linear infinite;
  will-change: transform;
}
.crm-marquee-track-slow {
  animation: crm-marquee 32s linear infinite;
  will-change: transform;
}
.crm-marquee:hover .crm-marquee-track,
.crm-marquee:hover .crm-marquee-track-slow {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .crm-marquee-track,
  .crm-marquee-track-slow {
    animation: none;
  }
}
`;

const ONBOARDING_STEPS = [
  {
    step: "STEP 01",
    title: "Complete Your Purchase",
    text: "Choose your plan and pay securely.",
    icon: CreditCard,
  },
  {
    step: "STEP 02",
    title: "Connect With Your Dedicated Tech Expert",
    text: "Our expert will connect promptly after payment. Please keep yourself available.",
    icon: Headphones,
  },
  {
    step: "STEP 03",
    title: "We’ll Set Up Your Custom CRM",
    text: "Configured around your business needs and selected package.",
    icon: Settings2,
  },
  {
    step: "STEP 04",
    title: "Enjoy! Your CRM Is Live",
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
    text: "Never miss a call back. Tasks and reminders go to the right person on time.",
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

const EXTRA_STORAGE_PRICE_PER_BLOCK = 599;
const CUSTOM_WORKFLOW_PRICE = 25000;

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
const formatMoney = (n: number) =>
  "₹" +
  n.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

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

  const selectedTier =
    CRM_TIERS.find((t) => t.id === selectedTierId) ?? null;
  const selectedHosting =
    HOSTING_OPTIONS.find((h) => h.id === hostingId) ?? HOSTING_OPTIONS[0];
  const selectedPeriod =
    BILLING_PERIODS.find((b) => b.months === billingMonths) ??
    BILLING_PERIODS[1];

  const handleUserInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    if (Number.isNaN(val)) {
      setUsers(1);
      return;
    }
    setUsers(Math.min(10000, Math.max(1, val)));
  };

  const handleStorageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    if (Number.isNaN(val)) {
      setExtraStorageBlocks(0);
      return;
    }
    setExtraStorageBlocks(Math.min(500, Math.max(0, val)));
  };

  const handleConfigurePlan = (tierId: string) => {
    setSelectedTierId(tierId);
    setTimeout(() => {
      configRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 60);
  };

  // Calculations for order summary
  const crmSubtotal = selectedTier
    ? round2(selectedTier.pricePerUser * users * billingMonths)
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
    <div className="min-h-screen w-full bg-[#fafaf7] pb-16 pt-24 text-[#14241c] selection:bg-[#c4f21b] selection:text-[#14241c]">
      <style>{CRM_MARQUEE_CSS}</style>
      <main className="mx-auto max-w-[95vw] px-4 sm:px-6">
        {/* Hero Section */}
        <section
          id="top"
          className="relative flex min-h-[430px] items-center overflow-hidden rounded-3xl bg-[#242b20]"
        >
          <div className="absolute inset-0 left-[20%] md:left-[38%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/solutions/crm_hero.jpeg"
              alt="Indian business professionals working together"
              className="h-full w-full object-cover"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg,#20271e 5%,#20271e 30%,#20271e88 48%,transparent 70%)",
            }}
          />
          <div className="relative z-10 max-w-[580px] p-7 text-white sm:p-14">
            <span className="inline-block rounded-full border border-[#a9b8a1] px-2.5 py-1 text-[10px] font-bold tracking-[0.08em]">
              VISITINGLINK CRM
            </span>
            <h1 className="my-4 text-left text-[35px] font-bold leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[62px]">
              A smarter CRM for{" "}
              <em className="not-italic text-[#c4f21b]">Indian businesses.</em>
            </h1>
            <p className="mb-6 max-w-[390px] text-base leading-relaxed text-[#eeeeee]">
              Manage leads, customers, quotations, proposals and your sales
              pipeline — all in one place.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#c4f21b] px-5 py-3 text-[13px] font-bold text-[#14241c] transition-brightness hover:brightness-95"
              >
                <span>Get started</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#features"
                className="inline-block rounded-full border border-white/80 px-5 py-3 text-[13px] font-bold text-white transition-colors hover:bg-white/10"
              >
                Explore features
              </a>
            </div>
          </div>
        </section>

        {/* Feature Bar Infinite Carousel */}
        <div className="crm-marquee relative my-4 mb-7 overflow-hidden rounded-full bg-[#edf1e5] py-3.5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#edf1e5] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#edf1e5] to-transparent" />
          <div className="crm-marquee-track flex w-max items-center">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 || undefined}
                className="flex shrink-0 items-center gap-10 pr-10"
              >
                {FEATURE_BAR_ITEMS.map(({ label, icon: Icon }) => (
                  <a
                    key={`${dup}-${label}`}
                    href="#features"
                    tabIndex={dup === 1 ? -1 : undefined}
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[13px] font-semibold text-[#123e2a] hover:underline"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#174a30]" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Editorial 3-card section */}
        <section
          id="features"
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          <article className="flex flex-col overflow-hidden rounded-[22px] bg-[#f0f0ed] p-5">
            <span className="inline-block self-start rounded-full border border-[#a9b8a1] px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-[#14241c]">
              MANAGE BETTER
            </span>
            <h2 className="my-4 text-2xl font-bold leading-[1.15] tracking-tight">
              Turn more leads into paying customers.
            </h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/4307709/pexels-photo-4307709.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Sales professional"
              className="mt-auto h-[210px] w-full rounded-[15px] object-cover"
            />
          </article>

          <article className="flex flex-col overflow-hidden rounded-[22px] bg-[#c4f21b] p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/crm/crm.jpg"
              alt="VisitingLink CRM dashboard"
              className="mb-4 h-[210px] w-full rounded-[15px] object-cover"
            />
            <span className="inline-block self-start rounded-full border border-[#14241c]/30 px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-[#14241c]">
              ALL IN ONE
            </span>
            <h2 className="my-3 text-2xl font-bold leading-[1.15] tracking-tight">
              Everything your sales team needs.
            </h2>
          </article>

          <article className="flex flex-col overflow-hidden rounded-[22px] bg-[#f0f0ed] p-5">
            <span className="inline-block self-start rounded-full border border-[#a9b8a1] px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-[#14241c]">
              GROW FASTER
            </span>
            <h2 className="my-4 text-2xl font-bold leading-[1.15] tracking-tight">
              Create quotations &amp; proposals in minutes.
            </h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/crm/create-qoutation.png"
              alt="Professional preparing documents"
              className="mt-auto h-[210px] w-full rounded-[15px] object-cover object-top"
            />
          </article>
        </section>

        {/* Benefits Strip */}
        <section className="my-6 grid grid-cols-1 items-center gap-4 rounded-[22px] bg-[#edf1e5] p-6 text-center md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <h2 className="text-left text-xl font-bold leading-snug sm:text-2xl">
            Build stronger customer relationships.
          </h2>
          <div className="flex flex-col items-center gap-1.5 border-t border-[#bfcab9] pt-3 font-semibold md:border-l md:border-t-0 md:pt-0">
            <Clock className="h-5 w-5 text-[#174a30]" />
            <span>Save time with automation</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 border-t border-[#bfcab9] pt-3 font-semibold md:border-l md:border-t-0 md:pt-0">
            <Users className="h-5 w-5 text-[#174a30]" />
            <span>Improve team collaboration</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 border-t border-[#bfcab9] pt-3 font-semibold md:border-l md:border-t-0 md:pt-0">
            <BarChart3 className="h-5 w-5 text-[#174a30]" />
            <span>Make data-driven decisions</span>
          </div>
        </section>

        {/* Industries Infinite Carousel */}
        <section className="py-8 text-center">
          <span className="inline-block rounded-full border border-[#a9b8a1] px-2.5 py-1 text-[10px] font-bold tracking-[0.08em]">
            USE CASES
          </span>
          <h2 className="my-2.5 text-2xl font-bold tracking-tight sm:text-3xl">
            Works for every Indian business.
          </h2>
          <p className="text-sm text-[#666666]">
            A flexible CRM that adapts to your industry, team and sales process.
          </p>
          <div className="crm-marquee relative mt-6 overflow-hidden py-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#fafaf7] to-transparent sm:w-16" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#fafaf7] to-transparent sm:w-16" />
            <div className="crm-marquee-track-slow flex w-max items-stretch">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 || undefined}
                  className="flex shrink-0 items-stretch gap-4 pr-4"
                >
                  {INDUSTRIES.map((ind) => (
                    <article
                      key={`${dup}-${ind.title}`}
                      className="w-[240px] shrink-0 overflow-hidden rounded-[15px] border border-[#e3e7df] bg-white text-left sm:w-[270px] md:w-[295px]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={ind.image}
                        alt={dup === 0 ? ind.alt : ""}
                        draggable={false}
                        className="block h-[130px] w-full object-cover"
                      />
                      <strong className="flex items-center justify-between gap-2 p-3 text-[13px] font-semibold text-[#14241c]">
                        <span>{ind.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#55645c]" />
                      </strong>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section (3 tiers: 249, 649, 849) */}
        <section id="pricing" className="scroll-mt-24">
          <div className="rounded-t-3xl bg-[#edf1e5] px-4 pt-8 text-center sm:px-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e2e9fa] px-3 py-1 text-[10px] font-semibold text-[#465eaa]">
              <Layers className="h-3 w-3" />
              <span>CRM PRICING</span>
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#14241c] sm:text-4xl">
              Simple &amp; transparent pricing.
            </h2>
            <p className="mt-2 text-sm text-[#55645c]">
              Choose your CRM subscription. Customize only when you need to.
            </p>

            {/* User Stepper */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 pb-2">
              <label
                htmlFor="crm-users-input"
                className="text-sm font-semibold text-[#14241c]"
              >
                Number of CRM users / employees
              </label>
              <div className="inline-flex items-center overflow-hidden rounded-lg border border-[#d6ded0] bg-white">
                <button
                  type="button"
                  aria-label="Remove user"
                  disabled={users <= 1}
                  onClick={() => setUsers((u) => Math.max(1, u - 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[#f4f7ef] text-[#174a30] transition-colors hover:bg-[#e4ebd9] disabled:cursor-not-allowed disabled:opacity-40"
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
                  className="h-9 w-16 bg-white text-center text-sm font-semibold text-[#14241c] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  aria-label="Add user"
                  onClick={() => setUsers((u) => Math.min(10000, u + 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[#f4f7ef] text-[#174a30] transition-colors hover:bg-[#e4ebd9]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <small className="text-xs text-[#55645c]">
                Pay only for CRM users.
              </small>
            </div>
          </div>

          {/* 3-Tier Cards */}
          <div className="rounded-b-3xl bg-[#edf1e5] px-4 pb-8 pt-8 sm:px-6">
            <div className="mx-auto grid max-w-[1060px] grid-cols-1 items-stretch gap-5 md:grid-cols-3">
              {CRM_TIERS.map((tier) => {
                const isSelected = selectedTierId === tier.id;
                const isRecommended = Boolean(tier.recommended);
                const monthlyTotal = round2(tier.pricePerUser * users);

                return (
                  <article
                    key={tier.id}
                    className={`relative flex flex-col rounded-[18px] p-6 transition-all ${
                      isRecommended
                        ? "border-2 border-[#85b800] bg-[#f8fce9]"
                        : "border border-[#dfe5d8] bg-white"
                    } ${
                      isSelected
                        ? "ring-2 ring-[#174a30] ring-offset-2 ring-offset-[#edf1e5]"
                        : ""
                    }`}
                  >
                    {isRecommended && (
                      <div className="absolute -top-6 left-4 right-4 flex h-6 items-center justify-center gap-1 rounded-t-xl bg-[#e4f3b3] text-[11px] font-semibold text-[#174a30]">
                        <Award className="h-3 w-3" />
                        <span>Recommended</span>
                      </div>
                    )}

                    <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#d9eff8] to-[#e5defb] text-[#5262a5]">
                      {tier.icon === "basic" && (
                        <UserCheck className="h-4 w-4" />
                      )}
                      {tier.icon === "professional" && (
                        <Briefcase className="h-4 w-4" />
                      )}
                      {tier.icon === "enterprise" && (
                        <Building2 className="h-4 w-4" />
                      )}
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-[#14241c]">
                      {tier.title}
                    </h3>
                    <p className="mt-1 min-h-[32px] text-xs text-[#667085]">
                      {tier.audience}
                    </p>

                    <div className="mt-3 min-h-[74px]">
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold tracking-tight text-[#14241c]">
                          {formatMoney(monthlyTotal)}
                        </span>
                        <span className="text-xs text-[#666666]">/ month</span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#666666]">
                        {formatMoney(tier.pricePerUser)}/user/month · {users}{" "}
                        user(s) · + GST
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleConfigurePlan(tier.id)}
                      className={`mt-4 w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                        isSelected
                          ? "bg-[#123e2a] text-white"
                          : "bg-[#174a30] text-white hover:bg-[#123e2a]"
                      }`}
                    >
                      {isSelected ? "Configuring plan" : "Configure plan"}
                    </button>

                    <ul className="mt-5 flex-1 space-y-2 border-t border-[#e5eaf2] pt-4 text-xs text-[#27272d]">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#538900]" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>

          <p className="my-4 text-center text-xs text-[#666666]">
            Standard cloud hosting and maintenance included. Custom development
            is billed separately.
          </p>

          {/* Expandable Feature Comparison Table */}
          <details className="my-6 rounded-2xl border border-[#dce3ee] bg-white px-5 py-4">
            <summary className="cursor-pointer text-sm font-semibold text-[#174a30]">
              Compare all plan features
            </summary>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#f2f5fa]">
                    <th className="border-b border-[#edf0f5] p-2.5 font-semibold">
                      Features
                    </th>
                    <th className="border-b border-[#edf0f5] p-2.5 font-semibold">
                      Starter (₹249)
                    </th>
                    <th className="border-b border-[#edf0f5] bg-[#f7f5ff] p-2.5 font-semibold">
                      Professional (₹649)
                    </th>
                    <th className="border-b border-[#edf0f5] p-2.5 font-semibold">
                      Enterprise (₹849)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="border-b border-[#edf0f5] p-2.5">
                        {row.feature}
                      </td>
                      <td className="border-b border-[#edf0f5] p-2.5">
                        {row.values[0]}
                      </td>
                      <td className="border-b border-[#edf0f5] bg-[#f7f5ff] p-2.5 font-medium">
                        {row.values[1]}
                      </td>
                      <td className="border-b border-[#edf0f5] p-2.5">
                        {row.values[2]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[11px] text-[#666666]">
              Proposed package features; confirm availability before purchase.
              Custom development and API integration are quoted separately.
            </p>
          </details>
        </section>

        {/* Configure your CRM Section (opens when clicking Configure plan) */}
        {selectedTier && (
          <section
            ref={configRef}
            id="config"
            className="mt-8 scroll-mt-24 grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_1fr]"
          >
            {/* Left Column: Configuration */}
            <div className="rounded-2xl border border-[#dce3ee] bg-white p-6 shadow-[0_5px_18px_rgba(38,60,96,0.04)]">
              <h2 className="text-xl font-bold text-[#14241c]">
                Configure your CRM
              </h2>

              {/* Cloud hosting & deployment */}
              <fieldset className="mt-5 rounded-xl border border-[#e5e2eb] p-4">
                <legend className="px-1.5 text-sm font-semibold text-[#14241c]">
                  Cloud hosting &amp; deployment
                </legend>
                <div className="divide-y divide-[#eeeeee]">
                  {HOSTING_OPTIONS.map((opt) => (
                    <label
                      key={opt.id}
                      className="flex cursor-pointer items-start gap-3 py-3"
                    >
                      <input
                        type="radio"
                        name="crm-hosting"
                        value={opt.id}
                        checked={hostingId === opt.id}
                        onChange={() => setHostingId(opt.id)}
                        className="mt-1 accent-[#6254E8]"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-[#14241c]">
                          {opt.title}
                        </div>
                        <div className="text-xs text-[#667085]">
                          {opt.subtitle}
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-semibold text-[#14241c]">
                        {opt.priceLabel}
                      </span>
                    </label>
                  ))}
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-[#667085]">
                  Select one hosting option. The displayed dedicated data
                  allowance is a minimum; larger plan-based allocations require
                  capacity approval. Premium upgrades are optional, charged per
                  business per month in addition to the CRM subscription,
                  without automatic discounts. Routine maintenance and standard
                  deployment are included. Server administration remains with
                  Visitinglink. Capacity must be confirmed before activation.
                </p>
              </fieldset>

              {/* Additional data storage */}
              <fieldset className="mt-4 rounded-xl border border-[#e5e2eb] p-4">
                <legend className="px-1.5 text-sm font-semibold text-[#14241c]">
                  Additional data storage
                </legend>
                <p className="text-xs text-[#374151]">
                  Extra storage in 10 GB blocks · ₹599/block/month
                </p>

                <div className="mt-3 inline-flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease extra storage blocks"
                    disabled={extraStorageBlocks <= 0}
                    onClick={() =>
                      setExtraStorageBlocks((b) => Math.max(0, b - 1))
                    }
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#eceafd] text-[#5B4FE9] transition-colors hover:bg-[#dfdcf9] disabled:cursor-not-allowed disabled:opacity-40"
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
                    className="h-9 w-16 rounded-lg border border-[#e5e2eb] bg-white text-center text-sm font-semibold text-[#14241c] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase extra storage blocks"
                    onClick={() =>
                      setExtraStorageBlocks((b) => Math.min(500, b + 1))
                    }
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#eceafd] text-[#5B4FE9] transition-colors hover:bg-[#dfdcf9]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="mt-3 text-xs text-[#667085]">
                  Included: 20 GB · Extra: {extraStorageBlocks * 10} GB · Total
                  requested: {20 + extraStorageBlocks * 10} GB
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#667085]">
                  Storage is pooled within your business; extra storage does not
                  increase RAM or processing power. Subject to capacity
                  confirmation.
                </p>
              </fieldset>

              {/* Optional customization */}
              <fieldset className="mt-4 rounded-xl border border-[#e5e2eb] p-4">
                <legend className="px-1.5 text-sm font-semibold text-[#14241c]">
                  Optional customization
                </legend>
                <div className="divide-y divide-[#eeeeee]">
                  <label className="flex cursor-pointer items-center gap-3 py-3 text-sm">
                    <input
                      type="checkbox"
                      checked={customWorkflow}
                      onChange={(e) => setCustomWorkflow(e.target.checked)}
                      className="accent-[#6254E8]"
                    />
                    <span className="flex-1 text-[#14241c]">
                      Custom workflow
                    </span>
                    <span className="font-semibold text-[#14241c]">
                      ₹25,000
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 py-3 text-sm">
                    <input
                      type="checkbox"
                      checked={additionalModule}
                      onChange={(e) => setAdditionalModule(e.target.checked)}
                      className="accent-[#6254E8]"
                    />
                    <span className="flex-1 text-[#14241c]">
                      Additional module
                    </span>
                    <span className="font-semibold text-[#14241c]">
                      On quotation
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 py-3 text-sm">
                    <input
                      type="checkbox"
                      checked={apiIntegration}
                      onChange={(e) => setApiIntegration(e.target.checked)}
                      className="accent-[#6254E8]"
                    />
                    <span className="flex-1 text-[#14241c]">
                      API integration
                    </span>
                    <span className="font-semibold text-[#14241c]">
                      On quotation
                    </span>
                  </label>
                </div>
              </fieldset>

              {/* Maintenance & usage */}
              <fieldset className="mt-4 rounded-xl border border-[#e5e2eb] p-4">
                <legend className="px-1.5 text-sm font-semibold text-[#14241c]">
                  Maintenance &amp; usage
                </legend>
                <p className="text-xs leading-relaxed text-[#667085]">
                  Routine maintenance and backups are included. WhatsApp, SMS,
                  AI, bulk email, manual data migration and third-party usage
                  are quoted separately.
                </p>
              </fieldset>
            </div>

            {/* Right Column: Order Summary */}
            <aside className="self-start rounded-2xl border border-[#dce3ee] bg-white p-6 shadow-[0_5px_18px_rgba(38,60,96,0.04)] lg:sticky lg:top-24">
              <h2 className="text-xl font-bold text-[#14241c]">
                Your order summary
              </h2>

              <div className="mt-3">
                <strong className="block text-sm font-semibold text-[#14241c]">
                  Choose your billing period
                </strong>
                <span className="mt-0.5 block text-xs text-[#667085]">
                  Annual prepaid recommended. Discount previews are indicative
                  and require approval.
                </span>
              </div>

              {/* 3 Billing Period Buttons: 1 Month, 1 Year, 2 Years */}
              <div
                role="group"
                aria-label="Billing period"
                className="mt-3 grid grid-cols-2 gap-2"
              >
                {BILLING_PERIODS.map((period, idx) => {
                  const active = billingMonths === period.months;
                  const isFirst = idx === 0;
                  return (
                    <button
                      key={period.months}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBillingMonths(period.months)}
                      className={`${
                        isFirst
                          ? "col-span-2 flex items-center gap-3 px-4 py-3 text-left"
                          : "flex flex-col items-center justify-center px-2 py-3 text-center"
                      } cursor-pointer rounded-xl border text-xs transition-all ${
                        active
                          ? "border-[#6254E8] bg-[#f6f3ff] ring-1 ring-[#6254E8]"
                          : "border-[#e5e2eb] bg-white hover:border-[#c9c2eb]"
                      }`}
                    >
                      {isFirst && (
                        <span
                          className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                            active
                              ? "border-4 border-[#6254E8]"
                              : "border-[#aaaaaa]"
                          }`}
                        />
                      )}
                      <div>
                        <div className="font-semibold text-[#14241c]">
                          {period.label}
                        </div>
                        <div className="mt-0.5 text-[11px] font-medium text-[#168052]">
                          {period.sublabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Line items */}
              <div className="mt-5 space-y-2.5 border-t border-[#eeeeee] pt-4 text-[13px]">
                <div className="flex justify-between gap-3">
                  <span className="text-[#374151]">
                    {selectedTier.title} CRM · {users} seat{users > 1 ? "s" : ""}{" "}
                    · {billingMonths} mo
                  </span>
                  <strong className="whitespace-nowrap">
                    {formatMoney(crmSubtotal)}
                  </strong>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#374151]">
                    {selectedHosting.summaryLabel}
                  </span>
                  <strong className="whitespace-nowrap">
                    {hostingTotal === 0
                      ? "Included"
                      : formatMoney(hostingTotal)}
                  </strong>
                </div>

                {storageTotal > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-[#374151]">
                      Extra storage ({extraStorageBlocks * 10} GB) ·{" "}
                      {billingMonths} mo
                    </span>
                    <strong className="whitespace-nowrap">
                      {formatMoney(storageTotal)}
                    </strong>
                  </div>
                )}

                {workflowTotal > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-[#374151]">
                      Custom workflow (one-time)
                    </span>
                    <strong className="whitespace-nowrap">
                      {formatMoney(workflowTotal)}
                    </strong>
                  </div>
                )}

                <div className="flex justify-between gap-3">
                  <span className="text-[#374151]">Subtotal (before GST)</span>
                  <strong className="whitespace-nowrap">
                    {formatMoney(subtotal)}
                  </strong>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#374151]">GST (18%)</span>
                  <strong className="whitespace-nowrap">
                    {formatMoney(gst)}
                  </strong>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#dddddd] pt-3.5 text-lg font-bold text-[#14241c]">
                  <span>Estimated payable</span>
                  <strong className="whitespace-nowrap">
                    {formatMoney(estimatedPayable)}
                  </strong>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#667085]">
                Renewal estimate at current rates:{" "}
                {formatMoney(renewalEstimate)} / {selectedPeriod.periodText}{" "}
                (incl. GST). Final rates subject to agreed terms.
              </p>

              {(additionalModule || apiIntegration) && (
                <p className="mt-2 text-xs font-medium text-[#5547D8]">
                  Selected custom integrations/modules require a quotation
                  before payment.
                </p>
              )}

              <div className="mt-3 rounded-lg bg-[#f3f0fc] px-3.5 py-2.5 text-xs font-medium text-[#5547D8]">
                Capacity and final quotation must be approved before payment.
              </div>

              <button
                type="button"
                onClick={() => setQuoteModalOpen(true)}
                className="mt-4 w-full cursor-pointer rounded-xl bg-[#6254E8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5143D6]"
              >
                Review quote · {formatMoney(estimatedPayable)}
              </button>

              <p className="mt-3 text-[11px] leading-relaxed text-[#667085]">
                Pricing preview only. Confirm capacity and quotation with
                Visitinglink before payment. Razorpay amount transfer,
                verification and renewals are not integrated yet.
              </p>
            </aside>
          </section>
        )}

        {/* Onboarding Journey */}
        <section
          id="support"
          aria-labelledby="onboarding-title"
          className="mt-8 rounded-[18px] border border-[#dce3ee] bg-[#f1f4ea] p-6 sm:p-7"
        >
          <div className="mb-6 flex flex-wrap items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icon.png"
              alt="Visitinglink"
              className="h-14 w-14 object-contain"
            />
            <div>
              <span className="text-[10px] font-bold tracking-[0.14em] text-[#5367a0]">
                YOUR ONBOARDING JOURNEY
              </span>
              <h2
                id="onboarding-title"
                className="mt-1 text-2xl font-bold tracking-tight text-[#14241c]"
              >
                From purchase to going live.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {ONBOARDING_STEPS.map(({ step, title, text, icon: Icon }) => (
              <article
                key={step}
                className="flex flex-col items-start gap-2.5 rounded-[14px] border border-[#e6e6f4] bg-gradient-to-br from-[#f0f4ff] to-[#faf9ff] p-4"
              >
                <span className="text-[10px] font-bold tracking-wider text-[#7165a5]">
                  {step}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e4e7fb] text-[#6655b7]">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-base font-bold leading-snug text-[#14241c]">
                  {title}
                </h3>
                <p className="text-xs leading-relaxed text-[#666666]">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f3f6fb] px-4 py-3 text-[13px]">
            <span>Need assistance? Raise a support ticket.</span>
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="cursor-pointer rounded-lg bg-[#6e5bd1] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5b48bf]"
            >
              Help
            </button>
          </div>
        </section>

        {/* Your Platform. Your Code. Your Ownership. */}
        <section id="ownership" className="py-12 md:py-16">
          <h2 className="text-center text-3xl font-normal leading-tight text-[#111111] sm:text-4xl lg:text-[44px]">
            Your Platform. Your Code.{" "}
            <strong className="font-bold">Your Ownership.</strong>
          </h2>

          <div className="mt-10 rounded-2xl bg-[#FBFBFA] p-4 md:mt-14 md:p-12">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {OWNERSHIP_CARDS.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-[#EDEDEA] bg-white p-6 shadow-[0_2px_14px_rgba(0,0,0,0.04)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2F2EF] text-[#111111] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#111111]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#555555]">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* CRM Video Banner */}
      <section className="relative mt-4">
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

      {/* Help Modal */}
      {helpOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#202035]/50 p-4"
        >
          <div className="w-full max-w-sm rounded-2xl border border-[#dedbea] bg-white p-6 text-[#252733] shadow-xl">
            <div className="flex items-center justify-between">
              <h3 id="help-modal-title" className="text-lg font-bold">
                Need assistance?
              </h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setHelpOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-[#666666] hover:bg-[#f3f4f6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#555555]">
              Contact your Visitinglink technical expert to raise a support
              ticket. Keep your Ticket ID handy for follow-ups.
            </p>
            <p className="mt-2 text-xs text-[#777777]">
              Online ticket submission is not connected yet.
            </p>
            <button
              type="button"
              onClick={() => setHelpOpen(false)}
              className="mt-5 w-full cursor-pointer rounded-lg bg-[#6e5bd1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5b48bf]"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Quote Review Modal */}
      {quoteModalOpen && selectedTier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#202035]/50 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#dedbea] bg-white p-6 text-[#14241c] shadow-xl">
            <div className="flex items-center justify-between">
              <h3 id="quote-modal-title" className="text-lg font-bold">
                Quote Summary
              </h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setQuoteModalOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-[#666666] hover:bg-[#f3f4f6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 rounded-xl bg-[#f7f6fb] p-4 text-xs">
              <div className="flex justify-between">
                <span className="text-[#667085]">Plan</span>
                <strong>{selectedTier.title} CRM</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#667085]">Users</span>
                <strong>{users}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#667085]">Billing period</span>
                <strong>{selectedPeriod.label}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#667085]">Hosting</span>
                <strong>{selectedHosting.title}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#667085]">Total storage</span>
                <strong>{20 + extraStorageBlocks * 10} GB</strong>
              </div>
              <div className="flex justify-between border-t border-[#e5e2eb] pt-2 text-sm">
                <span className="font-semibold">Estimated payable</span>
                <strong>{formatMoney(estimatedPayable)}</strong>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#667085]">
              Confirm capacity and final quotation with our team before payment.
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleProceedToContact}
                className="flex-1 cursor-pointer rounded-xl bg-[#6254E8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5143D6]"
              >
                Request Final Quote
              </button>
              <button
                type="button"
                onClick={() => setQuoteModalOpen(false)}
                className="cursor-pointer rounded-xl border border-[#e5e2eb] px-4 py-2.5 text-sm font-semibold text-[#374151] hover:bg-[#f9fafb]"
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
