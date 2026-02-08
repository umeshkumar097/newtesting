import React, { useState } from "react";
import { toast } from "sonner";
import {
  LayoutGrid,
  CheckCircle2,
  AlertTriangle,
  Phone,
  Building2,
  Users,
  MapPin,
  ArrowRight,
  ChevronRight,
  Grid3X3,
  ShieldCheck,
  FileSpreadsheet,
} from "lucide-react";

const API_URL = process.env.REACT_APP_BACKEND_URL;

function PlotGrid() {
  const plots = [
    { id: "A-01", status: "available" },
    { id: "A-02", status: "sold" },
    { id: "A-03", status: "available" },
    { id: "A-04", status: "booked" },
    { id: "A-05", status: "available" },
    { id: "A-06", status: "sold" },
    { id: "B-01", status: "booked" },
    { id: "B-02", status: "available" },
    { id: "B-03", status: "sold" },
    { id: "B-04", status: "available" },
    { id: "B-05", status: "booked" },
    { id: "B-06", status: "sold" },
    { id: "C-01", status: "available" },
    { id: "C-02", status: "available" },
    { id: "C-03", status: "booked" },
    { id: "C-04", status: "sold" },
    { id: "C-05", status: "available" },
    { id: "C-06", status: "booked" },
  ];

  const statusStyles = {
    available: "bg-status-available-bg border-status-available text-status-available-text",
    booked: "bg-status-booked-bg border-status-booked text-status-booked-text",
    sold: "bg-status-sold-bg border-status-sold text-status-sold-text",
  };

  return (
    <div data-testid="plot-grid" className="w-full max-w-md">
      <div className="grid grid-cols-6 gap-2">
        {plots.map((plot) => (
          <div
            key={plot.id}
            className={`${statusStyles[plot.status]} border rounded-lg p-2 text-center font-mono text-xs font-medium transition-transform hover:scale-105`}
          >
            {plot.id}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-6 mt-6 text-sm font-inter text-slate-600">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-status-available" />
          Available
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-status-booked" />
          Booked
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-status-sold" />
          Sold
        </span>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header
      data-testid="header"
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Grid3X3 className="w-6 h-6 text-brand-accent" strokeWidth={2.5} />
          <span className="font-manrope font-bold text-xl text-brand-primary tracking-tight">
            SiteBoard
          </span>
        </div>
        <a
          href="#signup"
          data-testid="header-cta"
          className="hidden sm:inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
        >
          Join Pre-Launch
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      data-testid="hero-section"
      className="pt-32 pb-20 lg:pt-40 lg:pb-32 px-6 lg:px-12 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230F172A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-accent px-4 py-1.5 rounded-full text-sm font-medium mb-8">
              <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
              Pre-Launch Access Open
            </div>
            <h1 className="font-manrope font-extrabold text-4xl sm:text-5xl lg:text-6xl text-surface-dark tracking-tight leading-[1.1] mb-6">
              Stop guessing which plot is available.
            </h1>
            <p className="text-lg lg:text-xl text-slate-500 leading-relaxed max-w-xl mb-10 font-inter">
              One simple board to see project-wise plot status &mdash;
              Available, Booked, Sold &mdash; in real time.
            </p>
            <a
              href="#signup"
              data-testid="hero-cta"
              className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all hover:-translate-y-0.5"
            >
              Join Pre-Launch Access
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
          <div className="animate-fade-in-up stagger-2 hidden lg:flex justify-end">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-2 text-sm text-slate-400 font-mono">SiteBoard / Green Valley Phase 2</span>
              </div>
              <PlotGrid />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  const problems = [
    {
      icon: FileSpreadsheet,
      text: "Managing plots on Excel and registers",
    },
    {
      icon: AlertTriangle,
      text: "Confusion between booked and sold plots",
    },
    {
      icon: Phone,
      text: 'Daily calls asking "Which plot is available?"',
    },
    {
      icon: ShieldCheck,
      text: "Risk of double booking and wrong updates",
    },
  ];

  return (
    <section
      data-testid="problem-section"
      className="py-20 lg:py-28 px-6 lg:px-12 bg-surface-secondary"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-brand-accent font-semibold text-sm uppercase tracking-wider mb-4 font-inter">
            The Problem
          </p>
          <h2 className="font-manrope font-bold text-3xl lg:text-4xl text-surface-dark tracking-tight leading-tight">
            Real estate projects run on chaos. Not clarity.
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((item, idx) => (
            <div
              key={idx}
              data-testid={`problem-card-${idx}`}
              className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-6">
                <item.icon className="w-6 h-6 text-red-500" />
              </div>
              <p className="text-slate-700 font-inter text-base leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionSection() {
  return (
    <section
      data-testid="solution-section"
      className="py-20 lg:py-28 px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="lg:hidden flex justify-center">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xl">
              <PlotGrid />
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-2 text-sm text-slate-400 font-mono">SiteBoard / Skyline Residency</span>
              </div>
              <PlotGrid />
            </div>
          </div>
          <div>
            <p className="text-brand-accent font-semibold text-sm uppercase tracking-wider mb-4 font-inter">
              The Solution
            </p>
            <h2 className="font-manrope font-bold text-3xl lg:text-4xl text-surface-dark tracking-tight leading-tight mb-6">
              One board. Complete visibility.
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-8 font-inter">
              SiteBoard gives you a single, clear view of your entire project.
              No updates by agents. No confusion. Just visibility.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="w-4 h-4 rounded-full bg-status-available" />
                <span className="text-slate-700 font-inter font-medium">
                  Green &mdash; Available
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-4 h-4 rounded-full bg-status-booked" />
                <span className="text-slate-700 font-inter font-medium">
                  Yellow &mdash; Booked
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-4 h-4 rounded-full bg-status-sold" />
                <span className="text-slate-700 font-inter font-medium">
                  Red &mdash; Sold
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhoSection() {
  const personas = [
    {
      icon: LayoutGrid,
      title: "Plotting Project Owners",
      desc: "Track every plot across phases without spreadsheets.",
    },
    {
      icon: Building2,
      title: "Real Estate Developers",
      desc: "One dashboard for all your residential and commercial projects.",
    },
    {
      icon: Users,
      title: "Builder Companies",
      desc: "Manage multiple projects with a single, unified view.",
    },
  ];

  return (
    <section
      data-testid="who-section"
      className="py-20 lg:py-28 px-6 lg:px-12 bg-surface-dark text-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-wider mb-4 font-inter">
            Built For
          </p>
          <h2 className="font-manrope font-bold text-3xl lg:text-4xl tracking-tight leading-tight">
            Made for people who build India.
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-8">
          {personas.map((p, idx) => (
            <div
              key={idx}
              data-testid={`persona-card-${idx}`}
              className="border border-slate-700 rounded-2xl p-8 hover:border-slate-500 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6">
                <p.icon className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-manrope font-bold text-xl mb-3">{p.title}</h3>
              <p className="text-slate-400 font-inter leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PreLaunchSection() {
  return (
    <section
      data-testid="prelaunch-section"
      className="py-20 lg:py-28 px-6 lg:px-12 bg-surface-secondary"
    >
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
          <span className="w-2 h-2 bg-amber-500 rounded-full" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
          Private Pre-Launch
        </div>
        <h2 className="font-manrope font-bold text-3xl lg:text-4xl text-surface-dark tracking-tight leading-tight mb-6">
          SiteBoard is currently in private pre-launch.
        </h2>
        <p className="text-lg text-slate-500 leading-relaxed font-inter max-w-xl mx-auto">
          We are inviting selected real estate companies to help us shape the
          product. Be among the first to experience it.
        </p>
      </div>
    </section>
  );
}

function SignupForm() {
  const [form, setForm] = useState({
    name: "",
    company_name: "",
    city: "",
    whatsapp_number: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.whatsapp_number.trim()) {
      toast.error("Please fill in at least your name and WhatsApp number.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Something went wrong");
      }
      setSubmitted(true);
      toast.success("You're in! We'll reach out soon.");
      // GA4 conversion event
      if (window.gtag) {
        window.gtag("event", "form_submission", {
          event_category: "lead",
          event_label: "early_access_signup",
        });
      }
    } catch (err) {
      toast.error(err.message || "Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section
        id="signup"
        data-testid="signup-success"
        className="py-20 lg:py-28 px-6 lg:px-12"
      >
        <div className="max-w-xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-status-available" />
          </div>
          <h2 className="font-manrope font-bold text-3xl text-surface-dark mb-4">
            You're on the list.
          </h2>
          <p className="text-slate-500 font-inter text-lg">
            Thank you for your interest in SiteBoard. Our team will reach out to
            you on WhatsApp soon.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="signup"
      data-testid="signup-section"
      className="py-20 lg:py-28 px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-brand-accent font-semibold text-sm uppercase tracking-wider mb-4 font-inter">
              Early Access
            </p>
            <h2 className="font-manrope font-bold text-3xl lg:text-4xl text-surface-dark tracking-tight leading-tight mb-6">
              Request early access to SiteBoard.
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed font-inter mb-8">
              Fill in your details and we'll set you up before everyone else.
              Limited slots for the pre-launch cohort.
            </p>
            <div className="hidden lg:flex items-center gap-4 text-sm text-slate-400 font-inter">
              <MapPin className="w-4 h-4" />
              Currently available for projects across India
            </div>
          </div>
          <form
            onSubmit={handleSubmit}
            data-testid="signup-form"
            className="bg-white border border-slate-200 rounded-2xl p-8 lg:p-10 shadow-lg"
          >
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 font-inter">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  data-testid="input-name"
                  placeholder="Your full name"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg h-12 px-4 text-slate-900 font-inter focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 font-inter">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company_name"
                  value={form.company_name}
                  onChange={handleChange}
                  data-testid="input-company"
                  placeholder="Your company or project name"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg h-12 px-4 text-slate-900 font-inter focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 font-inter">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  data-testid="input-city"
                  placeholder="e.g. Pune, Hyderabad, Indore"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg h-12 px-4 text-slate-900 font-inter focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 font-inter">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  name="whatsapp_number"
                  value={form.whatsapp_number}
                  onChange={handleChange}
                  data-testid="input-whatsapp"
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg h-12 px-4 text-slate-900 font-inter focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-colors"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              data-testid="submit-btn"
              className="w-full mt-8 bg-slate-900 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Request Early Access"}
            </button>
            <p className="mt-4 text-xs text-slate-400 text-center font-inter">
              We respect your privacy. No spam, ever.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      data-testid="footer"
      className="border-t border-slate-100 py-12 px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Grid3X3 className="w-5 h-5 text-brand-accent" strokeWidth={2.5} />
          <span className="font-manrope font-bold text-lg text-brand-primary">
            SiteBoard
          </span>
        </div>
        <div className="text-center sm:text-right text-sm text-slate-400 font-inter space-y-1">
          <p>&copy; SiteBoard.in</p>
          <p>Powered by Aiclex Technologies</p>
          <p>Pre-launch version | India-focused real estate system</p>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <main data-testid="landing-page" className="min-h-screen bg-surface-primary">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <WhoSection />
      <PreLaunchSection />
      <SignupForm />
      <Footer />
    </main>
  );
}
