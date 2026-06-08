import React, { useState, useEffect } from "react";
import { graphql, Link } from "gatsby";
import { useForm } from "react-hook-form";
import axios from "axios";
import { StaticImage } from "gatsby-plugin-image";
import SEO from "../components/SEO/SEO";
import {validateName, validatePhone} from "../../util";
import ReCAPTCHA from "react-google-recaptcha";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const YEAR = new Date().getFullYear();

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden>
    <path
      d="M13 5l7 7-7 7M5 12h14"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden>
    <path
      fill="currentColor"
      d="M9 16.2l-3.5-3.5a1 1 0 10-1.4 1.4l4.2 4.2a1 1 0 001.4 0l10-10a1 1 0 10-1.4-1.4L9 16.2z"
    />
  </svg>
);

const SuccessIcon = () => (
  <svg
    className="w-24 h-24 text-amber-500"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

// Small image component with graceful fallback if an image 404s
const Img = ({
  src,
  fallback = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop",
  alt = "",
  className = "",
}) => {
  const [url, setUrl] = React.useState(src);
  return (
    <img
      src={url}
      alt={alt}
      className={className}
      onError={() => setUrl(fallback)}
    />
  );
};

const FAQ = ({ q, a, open, onToggle }) => (
  <div className="border border-gray-200 rounded-2xl bg-white">
    <button
      onClick={onToggle}
      className="w-full text-left px-4 py-3 font-medium flex items-center justify-between"
    >
      <span>{q}</span>
      <span className={`transition-transform ${open ? "rotate-90" : ""}`}>
        <Arrow />
      </span>
    </button>
    {open && <div className="px-4 pb-4 text-sm text-gray-700">{a}</div>}
  </div>
);

export default function SolarVariantBDrawer() {
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  const { register, handleSubmit, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isError, setIsError] = useState(null);
  const [allowSubmit, setAllowSubmit] = useState(false);

  const lang = {
    formFailure:
      "We’re sorry, but there was an issue submitting your request. Please try again.",
    formSuccess:
      "Thank you! Your audit request has been received. We'll be in touch shortly.",
  };

  const FAQList = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const faqs = [
      {
        q: "What is PPC for solar companies?",
        a: "It is a targeted advertising strategy that drives homeowners searching for solar panels, battery storage, and EV chargers to book surveys. It focuses on capturing high-intent leads for installs.",
      },
      {
        q: "Can you manage both Google and Meta campaigns?",
        a: "Yes. We combine PPC services with social media marketing to reach and retarget prospects. This ensures leads are captured throughout the customer journey.",
      },
      {
        q: "How quickly will I see results?",
        a: "Most solar providers see increased survey requests within 2-4 weeks of campaign launch. CPLs typically drop as campaigns are optimised.",
      },
      {
        q: "Do you track leads and calls?",
        a: "Yes. Our PPC advertising services include call and form tracking to measure campaign performance. You’ll know exactly which ads generate booked surveys.",
      },
      {
        q: "Can campaigns be customised for my area?",
        a: "Absolutely! As a specialised marketing company, we use geo-targeting and high-intent solar keywords to focus on homeowners most likely to convert. Local targeting improves lead quality and survey bookings.",
      },
      {
        q: "How do you optimise campaigns?",
        a: "We refine targeting, test creatives, and update bids weekly to improve results. This keeps your campaigns delivering more qualified leads and installs.",
      },
    ];

    return (
      <div className="mt-10 space-y-4">
        {faqs.map((faq, i) => (
          <FAQItem
            key={i}
            q={faq.q}
            a={faq.a}
            open={activeIndex === i}
            onClick={() => setActiveIndex(activeIndex === i ? null : i)}
          />
        ))}
      </div>
    );
  };

  const FAQItem = ({ q, a, open, onClick }) => {
    return (
      <div className="border border-gray-200 rounded-2xl overflow-hidden">
        <button
          onClick={onClick}
          className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-gray-800 hover:bg-gray-50 transition"
        >
          {q}
          <span
            className={`transform transition-transform duration-300 ${
              open ? "rotate-45 text-amber-600" : "rotate-0 text-gray-400"
            }`}
          >
            +
          </span>
        </button>

        {/* Animated content with max-height transition */}
        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden ${
            open ? "max-h-40" : "max-h-0"
          }`}
        >
          <div className="px-5 py-4 text-gray-700 text-sm bg-gray-50 border-t border-gray-100">
            {a}
          </div>
        </div>
      </div>
    );
  };

  const onSubmit = (formData) => {
    setIsSubmitting(true);
    setIsError(null);

    if (!validateName(formData.name)) {
      setIsError('Please provide a valid full name so we can address you properly.');
      setIsSubmitting(false);
      return;
    }

    if (!validatePhone(formData.phone)) {
      setIsError('Please enter a valid phone number in international format (e.g., +44 888 400 5485).');
      setIsSubmitting(false);
      return;
    }

    const formDataParams = JSON.stringify({
      input_1: formData.name,
      input_3: formData.company,
      input_4: formData.email,
      input_5: formData.message,
      input_7: formData.phone,
      input_6: "solar-ppc-B",
    });

    const config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${process.env.GATSBY_GF_POSTURL}/v2/forms/4/submissions`,
      data: formDataParams,
      headers: {
        "Content-Type": "application/json",
        Authorization: process.env.GATSBY_GF_AUTHORIZATION,
      },
    };

    axios
      .request(config)
      .then((response) => {
        if (response.data.is_valid) {
          setSubmitted(true);
        }
      })
      .catch((error) => setIsError(error))
      .finally(() => setIsSubmitting(false));
  };

  return (
    <div className="min-h-screen text-gray-900 antialiased">
      {/* Sticky top offer bar */}
      <div className="sticky top-0 z-40 bg-amber-900 text-amber-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2 text-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-amber-500 text-white text-xs">
              Limited
            </span>
            <span>Free Solar PPC Audit — Unlock Tax Credit Leads</span>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white text-amber-900 font-semibold"
          >
            Claim My Audit <Arrow />
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 flex items-center justify-between">
          <div className="text-lg font-extrabold tracking-tight">
            Seek Marketing Partners
          </div>
          <div className="flex items-center gap-3">
            <a
              href="tel:+1617687372"
              className="hidden md:inline text-sm text-slate-600 hover:text-slate-900"
            >
              Call: +44 (0) 161 768 7372
            </a>
            <button
              onClick={() => setOpen(true)}
              className="px-4 py-2 rounded-xl bg-amber-600 text-white font-semibold hover:bg-amber-700"
            >
              Free Audit
            </button>
          </div>
        </div>
      </header>

      {/* Intro (now with visuals) */}
      <section className="bg-amber-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid lg:grid-cols-3 gap-8">
          {/* VALUE CARD WITH HERO IMAGE */}
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-3xl border border-gray-200 shadow-sm bg-white">
              <div className="grid grid-cols-1 md:grid-cols-5">
                <div className="col-span-2 order-last md:order-first">
                  <StaticImage
                    src="../images/why-solar-companies-choose-our-ppc.webp"
                    alt="Residential rooftop solar array"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="sm:col-span-3 p-6">
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                    PPC for Solar Companies That Boosts Leads & Installs
                  </h1>
                  <p className="mt-3 text-lg text-slate-700 max-w-2xl">
                    We build funnels and pay-per-click advertising services for
                    solar providers that capture homeowners searching for solar
                    panels, battery storage, and EV chargers – turning them into
                    qualified surveys and signed installs. Our strategies focus
                    on high-quality leads and measurable ROI.
                  </p>
                  <div className="flex flex-col-reverse md:flex-col">
                    <div>
                      <div className="mt-6 grid grid-cols-3 gap-3">
                        {[
                          { label: "Avg. CPL (from)", value: "$35" },
                          { label: "Survey Requests ↑", value: "+58%" },
                          { label: "ROAS (90d)", value: "3.7x" },
                        ].map((s) => (
                          <div
                            key={s.label}
                            className="p-3 md:p-4 rounded-2xl bg-amber-100 text-amber-900 text-center"
                          >
                            <div className="text-2xl font-bold">{s.value}</div>
                            <div className="text-xs">{s.label}</div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <button
                          onClick={() => setOpen(true)}
                          className="px-5 py-3 rounded-2xl bg-amber-600 text-white font-semibold hover:bg-amber-700"
                        >
                          Get My Free Audit
                        </button>
                        <a
                          href="#compare"
                          className="px-5 py-3 rounded-2xl bg-white border border-amber-200 text-amber-700 font-semibold hover:bg-amber-50"
                        >
                          Why Us?
                        </a>
                      </div>
                    </div>
                    <div>
                      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-2 text-sm text-slate-600">
                        <div className="flex items-start gap-2">
                          <div className="flex-shrink-0">
                            <Check />
                          </div>
                          <span>Licensed & Insured</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="flex-shrink-0">
                            <Check />
                          </div>
                          <span>Transparent Reporting</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="flex-shrink-0">
                            <Check />
                          </div>
                          <span>Call Tracking</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="flex-shrink-0">
                            <Check />
                          </div>
                          <span>Solar-Focused Funnels</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* mini proof strip */}
              <div className="grid grid-cols-3 gap-0 border-t border-gray-200">
                <StaticImage
                  src="../images/solar-35a.webp"
                  alt="Ready to Book"
                  className="w-full h-full object-cover"
                />
                <StaticImage
                  src="../images/solar-Toolbox.webp"
                  alt="Safe and Licensed"
                  className="w-full object-cover"
                />
                <StaticImage
                  src="../images/solar-worker-badge.webp"
                  alt="Choose SMP PPC"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* OBJECTION KILLER SIDEBAR WITH THUMBNAILS */}
          <aside className="space-y-3">
            <div className="p-5 rounded-2xl bg-white border border-gray-200">
              <div className="flex items-center gap-3 mb-3">
                {/*<Img src="https://images.unsplash.com/photo-1551281044-8d8a1a0d90b0?q=80&w=400&auto=format&fit=crop" alt="Audit report" className="w-14 h-14 rounded-xl object-cover" />*/}
                <div>
                  <div className="text-sm font-semibold">
                    What You’ll Get in the Audit
                  </div>
                  <div className="text-xs text-slate-600">
                    A practical, no-fluff playbook built for solar marketing
                    success.
                  </div>
                </div>
              </div>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex gap-2 items-center">
                  <StaticImage
                    src="../images/solar-Toolbox.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Keywords"
                  />{" "}
                  Keyword & geo plan (solar PV, battery, EV)
                </li>
                <li className="flex gap-2 items-center">
                  <StaticImage
                    src="../images/solar-35a.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Keywords"
                  />{" "}
                  Expected CPL ranges
                </li>
                <li className="flex gap-2 items-center">
                  <StaticImage
                    src="../images/solar-worker-badge.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Keywords"
                  />{" "}
                  Landing page teardown (finance/tax credit)
                </li>
                <li className="flex gap-2 items-center">
                  <StaticImage
                    src="../images/solar-gears.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Keywords"
                  />{" "}
                  Retargeting map (battery upsells)
                </li>
              </ul>
              <button
                onClick={() => setOpen(true)}
                className="mt-3 w-full px-4 py-2 rounded-xl bg-amber-600 text-white font-semibold"
              >
                Claim Audit
              </button>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-gray-200">
              <div className="text-sm font-semibold mb-1">Common Questions</div>
              {[
                {
                  q: "Can you run ads for solar installers?",
                  a: "Yes, we create compliant ad copy that converts homeowners searching for solar solutions.",
                },
                {
                  q: "Google solar policy issues?",
                  a: "We work within ad guidelines to keep every campaign approved and performing efficiently.",
                },
                {
                  q: "ROI timeframe?",
                  a: "Most solar clients see increased survey volume and reduced CPLs within 2-4 weeks of launch – proven lead generation services.",
                },
              ].map((f, i) => (
                <FAQ
                  key={f.q}
                  q={f.q}
                  a={f.a}
                  open={faqOpen === i}
                  onToggle={() => setFaqOpen(faqOpen === i ? -1 : i)}
                />
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Comparison table */}
      <section id="compare" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <h2 className="text-3xl font-bold text-center">
            Why Solar Companies Choose Us
          </h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-amber-50">
                <tr>
                  <th className="p-3 text-left">Feature</th>
                  <th className="p-3 text-left">Our Approach</th>
                  <th className="p-3 text-left">Typical Agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  {
                    f: "Focus",
                    us: "Funnels & messaging that convert",
                    them: "General home services",
                  },
                  {
                    f: "Lead Capture",
                    us: "Optimised landing pages & lead forms",
                    them: "Generic forms",
                  },
                  {
                    f: "Tracking",
                    us: "Call + form attribution",
                    them: "Clicks only",
                  },
                  {
                    f: "Reporting",
                    us: "Weekly CPL & booked surveys",
                    them: "Monthly traffic reports",
                  },
                  { f: "Speed", us: "Launch in 7–10 days", them: "4–6 weeks" },
                ].map((row) => (
                  <tr key={row.f} className="bg-white">
                    <td className="p-3 font-medium">{row.f}</td>
                    <td className="p-3 text-slate-800">{row.us}</td>
                    <td className="p-3 text-slate-500">{row.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 text-center">
            <button
              onClick={() => setOpen(true)}
              className="px-6 py-3 rounded-2xl bg-amber-600 text-white font-semibold hover:bg-amber-700"
            >
              Get My Free Audit
            </button>
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="bg-amber-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-start md:items-center">
            <div>
              <h2 className="text-3xl font-bold text-center">
                From Enquiry to Installation
              </h2>
              <div className="mt-10 relative max-w-3xl mx-auto">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-amber-300" />
                {[
                  {
                    t: "Target high-intent solar keywords",
                    d: "Own searches like “solar panels cost” and “solar installers near me” with optimised campaigns.",
                  },
                  {
                    t: "Convert with strong CTAs",
                    d: "Use clear, action-driven messaging to convert visitors into booked surveys and installs.",
                  },
                  {
                    t: "Retarget to upsell",
                    d: "Bring back visitors with social media marketing, promoting battery or EV charger add-ons.",
                  },
                  {
                    t: "Report & optimise weekly",
                    d: "We refine targeting, test creatives, and scale winning PPC campaigns for maximum ROI.",
                  },
                ].map((s, i) => (
                  <div key={s.t} className="relative pl-12 pb-10">
                    <div className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-amber-600" />
                    <div className="text-lg font-semibold">
                      {i + 1}. {s.t}
                    </div>
                    <p className="text-sm text-slate-700">{s.d}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <button
                  onClick={() => setOpen(true)}
                  className="px-6 py-3 rounded-2xl bg-amber-600 text-white font-semibold hover:bg-amber-700"
                >
                  Start My Audit
                </button>
              </div>
            </div>
            <div>
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <StaticImage
                  src="../images/solar-35a.webp"
                  alt="Placeholder"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* Common PPC Pitfalls */}
          <div className="pt-16 grid md:grid-cols-2 gap-10 items-start md:items-center">
            <div className="order-last md:order-first">
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <StaticImage
                  src="../images/solar-Toolbox.webp"
                  alt="Placeholder"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Common PPC Pitfalls of Solar Companies
              </h2>
              <p className="mt-3 text-left text-gray-700 mx-auto">
                Many solar companies waste budget targeting broad keywords or
                skipping retargeting.
              </p>
              <p className="mt-3 text-left text-gray-700 mx-auto">
                Without focused campaigns and social media marketing for solar
                companies, clicks don’t turn into booked surveys. Weak landing
                pages and unclear CTAs can also lower conversion rates.
              </p>
              <p className="mt-3 text-left text-gray-700 mx-auto">
                Tracking and weekly optimisation are often overlooked. Using
                proper pay-per-click services, call tracking, and ongoing
                reporting ensures you know which campaigns drive real leads.
              </p>
              <p className="mt-3 text-left text-gray-700 mx-auto">
                Avoiding these pitfalls with expert PPC advertising services
                will deliver more qualified surveys and installs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-amber-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Ready to Book More Installs?
          </h2>
          <p className="mt-2 text-amber-100">
            We’ll share expected CPLs, a keyword plan, and quick wins for your
            market using the best PPC services and proven strategies.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-6 px-6 py-3 rounded-2xl bg-white text-amber-700 font-semibold hover:bg-amber-50"
          >
            Claim Free Audit
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="bg-white border-t border-gray-100">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            Frequently Asked Questions
          </h2>
          <FAQList />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {YEAR} Seek Marketing Partners. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy
            </Link>
            <Link to="#" className="hover:text-white">
              Terms
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </footer>

      {/* Sticky contact: mobile bottom bar only */}
      {/*<div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
        <div className="mx-auto max-w-7xl p-3 flex gap-3">
          <a href="tel:+1617687372" className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-amber-600 text-white font-semibold shadow">Call Now</a>
          <button onClick={() => setOpen(true)} className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-white border border-amber-200 text-amber-700 font-semibold">Free Audit</button>
        </div>
      </div>*/}

      {/* Slide-over drawer */}
      {open && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute top-0 right-0 h-full w-full sm:w-[420px] bg-white shadow-xl">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="font-semibold">Get a Free Solar PPC Audit</div>
              <button
                onClick={() => setOpen(false)}
                className="text-slate-600 hover:text-slate-900"
              >
                Close
              </button>
            </div>
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center p-8">
                <SuccessIcon />
                <p className="mt-4 font-semibold text-lg">Request Sent!</p>
                <p className="text-sm text-gray-600 success-solar-b">
                  {lang.formSuccess}
                </p>
              </div>
            ) : (
              <div className="p-4">
                <p className="text-sm text-slate-700">
                  We’ll review your local demand, expected CPLs, and landing
                  page opportunities.
                </p>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="mt-4 flex flex-col gap-3"
                >
                  <input
                    placeholder="Full Name"
                    className="px-3 py-2 rounded-xl border border-gray-300"
                    {...register("name", { required: true })}
                  />
                  <input
                    placeholder="Company"
                    className="px-3 py-2 rounded-xl border border-gray-300"
                    {...register("company", { required: true })}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="px-3 py-2 rounded-xl border border-gray-300"
                    {...register("email", { required: true })}
                  />
                  <input
                    type="phone"
                    placeholder="Phone Number (+44 123 456-7890)"
                    className="px-3 py-2 rounded-xl border border-gray-300"
                    {...register("phone", { required: true })}
                  />
                  <textarea
                    rows={4}
                    placeholder="Project type (PV, battery, EV) & areas"
                    className="px-3 py-2 rounded-xl border border-gray-300"
                    {...register("message", { required: true })}
                  />
                  <div className="flex flex-col items-center">
                    <ReCAPTCHA
                      sitekey={process.env.GATSBY_RECAPTCHA_SITE_KEY}
                      onExpired={() => setAllowSubmit(false)}
                      onErrored={() => setAllowSubmit(false)}
                      onChange={(v) => setAllowSubmit(v !== null)}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting || !allowSubmit}
                    className="mt-2 px-4 py-3 rounded-2xl bg-amber-600 text-white font-semibold hover:bg-amber-700 disabled:bg-gray-400"
                  >
                    {isSubmitting ? "Submitting..." : "Request Audit"}
                  </button>
                  {isError && (
                    <p className="mt-1 text-xs text-red-600">
                      {lang.formFailure}
                    </p>
                  )}
                  <p className="text-xs text-slate-500">
                    By submitting, you agree to be contacted about your request.
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "free-solar-ppc-audit" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
