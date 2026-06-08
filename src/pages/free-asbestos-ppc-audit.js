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
    className="w-24 h-24 text-rose-500"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

// Image with graceful fallback
const Img = ({
  src,
  fallback = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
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

export default function AsbestosDrawerImages() {
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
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
        q: "What’s included in your PPC services?",
        a: "Our pay-per-click service includes keyword research, campaign setup, ad copywriting, landing page optimisation, and weekly performance reporting, which are all tailored for asbestos surveying and removal businesses.",
      },
      {
        q: "Do you manage both Google Ads and social media marketing?",
        a: "Yes. While Google Ads drives high-intent asbestos leads, we also run campaigns for social media marketing for asbestos companies on Facebook and LinkedIn to build brand trust and retarget website visitors.",
      },
      {
        q: "How do you track and report lead performance?",
        a: "We use call tracking, form attribution, and CRM integrations to tie every lead to the exact ad and keyword. You’ll receive transparent weekly reports showing cost per lead (CPL), booked surveys, and ROI.",
      },
      {
        q: "Can I start with a short-term test campaign?",
        a: "Absolutely. We often begin with a 30-day pilot to test keywords, compliance messaging, and ad formats before scaling to full PPC advertising services.",
      },
      {
        q: "What makes your PPC campaigns different from generic marketing agencies?",
        a: "Unlike general marketing companies, we specialise in compliance-ready ads. We understand the restrictions, approved phrasing, and ad policy nuances that keep your campaigns safe and effective.",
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
              open ? "rotate-45 text-rose-600" : "rotate-0 text-gray-400"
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
      input_6: "asbestos-removal-ppc-B",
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
      <div className="sticky top-0 z-40 bg-rose-900 text-rose-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2 text-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-rose-500 text-white text-xs">
              Licensed
            </span>
            <span>Free Asbestos PPC Audit — Compliance‑Ready Campaigns</span>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white text-rose-900 font-semibold"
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
              className="px-4 py-2 rounded-xl bg-rose-600 text-white font-semibold hover:bg-rose-700"
            >
              Free Audit
            </button>
          </div>
        </div>
      </header>

      {/* Intro: value card + visuals + sidebar */}
      <section className="bg-rose-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid lg:grid-cols-3 gap-8">
          {/* VALUE CARD WITH IMAGE */}
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-3xl border border-gray-200 shadow-sm bg-white">
              <div className="grid grid-cols-1 md:grid-cols-5">
                <div className="col-span-2 order-last md:order-first">
                  <StaticImage
                    src="../images/ManDisinfect.webp"
                    alt="Surveyor in PPE conducting inspection"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-3 p-6">
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                    Stay Compliant. Grow Your Asbestos Firm with PPC Ads.
                  </h1>
                  <p className="mt-3 text-lg text-slate-700 max-w-2xl">
                    We create PPC campaigns for asbestos companies that convert
                    ad clicks into booked surveys, quotes, and remediation
                    projects. Our pay-per-click specialists design
                    compliance-safe funnels across Google and Meta while driving
                    real enquiries, not just traffic.
                  </p>
                  <div className="flex flex-col-reverse md:flex-col">
                    <div>
                      <div className="mt-6 grid grid-cols-3 gap-3">
                        {[
                          { label: "Avg. CPL (from)", value: "$42" },
                          { label: "Survey Leads", value: "+54%" },
                          { label: "ROAS (90d)", value: "3.5x" },
                        ].map((s) => (
                          <div
                            key={s.label}
                            className="p-4 rounded-2xl bg-rose-100 text-rose-900 text-center"
                          >
                            <div className="text-2xl font-bold">{s.value}</div>
                            <div className="text-xs">{s.label}</div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <button
                          onClick={() => setOpen(true)}
                          className="px-5 py-3 rounded-2xl bg-rose-600 text-white font-semibold hover:bg-rose-700"
                        >
                          Get My Free Audit
                        </button>
                        <a
                          href="#compare"
                          className="px-5 py-3 rounded-2xl bg-white border border-rose-200 text-rose-700 font-semibold hover:bg-rose-50"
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
                          <span>Compliance-Safe Copy</span>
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
                          <span>Transparent Reporting</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* mini proof strip */}
              <div className="grid grid-cols-3 gap-0 border-t border-gray-200">
                <StaticImage
                  src="../images/ready-to-book-more-surveys.webp"
                  alt="Ready to Book"
                  className="w-full h-full object-cover"
                />
                <StaticImage
                  src="../images/Safe-Licensed-Asbestos-Removal.webp"
                  alt="Safe and Licensed"
                  className="w-full object-cover"
                />
                <StaticImage
                  src="../images/why-asbestos-firms-choose-our-PPC.webp"
                  alt="Choose SMP PPC"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* SIDEBAR WITH THUMBNAILS */}
          <aside className="space-y-3">
            <div className="p-5 rounded-2xl bg-white border border-gray-200">
              <div className="flex items-center gap-3 mb-3">
                {/*<Img src="https://images.unsplash.com/photo-1551033406-611cf9a28f67?q=80&w=400&auto=format&fit=crop" alt="Audit report" className="w-14 h-14 rounded-xl object-cover"/>*/}
                <div>
                  <div className="text-sm font-semibold">
                    What you’ll get in the audit
                  </div>
                  <div className="text-xs text-slate-600">
                    Gain actionable insights to strengthen your strategy,
                    without the hard sell.
                  </div>
                </div>
              </div>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex gap-2">
                  <StaticImage
                    src="../images/User-Attraction-Power.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Keywords"
                  />{" "}
                  Keyword & geo plan: Target survey, removal, and clearance
                  opportunities
                </li>
                <li className="flex gap-2">
                  <StaticImage
                    src="../images/Growth-Chart.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="CPL"
                  />{" "}
                  Expected CPL ranges: Know what real results cost in your
                  market.
                </li>
                <li className="flex gap-2">
                  <StaticImage
                    src="../images/Social-Media-Marketing-ppc.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Landing Page"
                  />{" "}
                  Landing page teardown: Compliance and conversion
                  recommendations.
                </li>
                <li className="flex gap-2">
                  <StaticImage
                    src="../images/Target-Market.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Retargeting"
                  />{" "}
                  Retargeting map: Reach domestic and commercial audiences
                  effectively
                </li>
              </ul>
              <button
                onClick={() => setOpen(true)}
                className="mt-3 w-full px-4 py-2 rounded-xl bg-rose-600 text-white font-semibold"
              >
                Claim Audit
              </button>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-gray-200">
              <div className="text-sm font-semibold mb-1">Common Questions</div>
              {[
                {
                  q: "Can you help lower our CPL?",
                  a: "Yes. We optimise weekly to cut wasted spend and improve ad efficiency.",
                },
                {
                  q: "How fast will I see results?",
                  a: "Most clients see qualified survey leads within the first week of launch.",
                },
                {
                  q: "Will my ads be approved?",
                  a: "Yes. We use compliance-ready copy that meets Google Ads policies for asbestos campaigns.",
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

      {/* CTA */}
      <section className="bg-rose-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Looking for the Best PPC Services for Asbestos Firms?
          </h2>
          <p className="mt-2 text-rose-100">
            Claim your free audit and gain data-backed insights into
            advertising, keywords, and lead generation services.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-6 px-6 py-3 rounded-2xl bg-white text-rose-700 font-semibold hover:bg-rose-50"
          >
            Claim Free Audit
          </button>
        </div>
      </section>

      {/* Comparison table */}
      <section id="compare" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <h2 className="text-3xl font-bold text-center">
            Why Asbestos Firms Choose Us
          </h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-rose-50">
                <tr>
                  <th className="p-3 text-left">Feature</th>
                  <th className="p-3 text-left">Seek Marketing Partners</th>
                  <th className="p-3 text-left">Typical Agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  {
                    f: "Focus",
                    us: "Compliance-ready funnels",
                    them: "Generic home services",
                  },
                  {
                    f: "Lead Capture",
                    us: "Phone-first & two-step forms",
                    them: "Standard forms",
                  },
                  {
                    f: "Tracking",
                    us: "Call + form attribution",
                    them: "Clicks tracking only",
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
              className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-semibold hover:bg-rose-700"
            >
              Get My Free Audit
            </button>
          </div>
        </div>
      </section>

      {/* Process timeline with icons */}
      <section className="relative overflow-hidden bg-rose-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-start lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-center">
                From Search to Safe Remediation
              </h2>
              <div className="mt-10 relative max-w-3xl mx-auto">
                <div className="absolute left-1 top-0 bottom-0 w-px bg-rose-300" />
                {[
                  {
                    t: "Target compliant keywords",
                    d: "Own searches like “asbestos survey near me” and “licenced asbestos removal” using advanced pay-per-click targeting.",
                  },
                  {
                    t: "Convert with phone-first CTAs & two-step forms",
                    d: "Reduce friction and track every lead back to its keyword and ad.",
                  },
                  {
                    t: "Retarget to reassure",
                    d: "Use social media marketing to remind homeowners and facilities managers that safety and compliance come first.",
                  },
                  {
                    t: "Report & optimise weekly",
                    d: "Our marketing company fine-tunes your ad spend, trimming waste and scaling campaigns that book more surveys.",
                  },
                ].map((s, i) => (
                  <div key={s.t} className="relative pl-12 pb-10">
                    <div className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-rose-600" />
                    <div className="flex items-start gap-3">
                      {i === 0 && (
                        <StaticImage
                          src="../images/User-Attraction-Power.webp"
                          className="min-w-16 w-16 min-h-16 h-16 rounded-lg object-cover"
                          alt="Retargeting"
                        />
                      )}
                      {i === 1 && (
                        <StaticImage
                          src="../images/Paid-Clicks.webp"
                          className="min-w-16 w-16 min-h-16 h-16 rounded-lg object-cover"
                          alt="Retargeting"
                        />
                      )}
                      {i === 2 && (
                        <StaticImage
                          src="../images/Target-Market.webp"
                          className="min-w-16 w-16 min-h-16 h-16 rounded-lg object-cover"
                          alt="Retargeting"
                        />
                      )}
                      {i === 3 && (
                        <StaticImage
                          src="../images/Growth-Chart.webp"
                          className="min-w-16 w-16 min-h-16 h-16 rounded-lg object-cover"
                          alt="Retargeting"
                        />
                      )}
                      <div>
                        <div className="text-lg font-semibold">
                          {i + 1}. {s.t}
                        </div>
                        <p className="text-sm text-slate-700">{s.d}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <button
                  onClick={() => setOpen(true)}
                  className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-semibold hover:bg-rose-700"
                >
                  Start My Audit
                </button>
              </div>
            </div>
            <div>
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <StaticImage
                  src="../images/Target-Market.webp"
                  alt="Placeholder"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* Fully Complaint */}
          <div className="pt-16 grid md:grid-cols-2 gap-10 items-start md:items-center">
            <div className="order-last md:order-first">
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <StaticImage
                  src="../images/Ads-Chat.webp"
                  alt="Placeholder"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Fully Compliant PPC Ads for Asbestos Firms
              </h2>
              <p className="mt-3 text-left text-gray-700 mx-auto">
                Your campaigns are built for safety and trust from the ground
                up. Every ad, keyword, and form we create follows the highest
                standards for compliance and data handling.
              </p>
              <ul className="list-disc ml-5 py-6 space-y-6">
                <li>
                  <strong>HSE-aligned messaging:</strong> All ad copy adheres to
                  UK Health and Safety Executive guidelines.
                </li>
                <li>
                  <strong>ICO-registered data handling:</strong> Lead data is
                  processed under strict UK GDPR and privacy compliance.
                </li>
                <li>
                  <strong>Ad policy vetting:</strong> Every campaign is reviewed
                  to meet Google and Meta’s advertising standards for
                  asbestos-related content.
                </li>
                <li>
                  <strong>Licensed & insured partners:</strong> We only work
                  with verified asbestos surveying and removal providers.
                </li>
              </ul>
              <p className="mt-3 text-left text-gray-700 mx-auto">
                Stay focused on your projects while we handle the compliance
                side of your pay-per-click service, safely, transparently, and
                effectively.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-rose-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Ready to Book More Surveys?
          </h2>
          <p className="mt-2 text-rose-100">
            Let’s analyse your current ad performance. You’ll get a detailed
            keyword plan, expected CPLs, and clear next steps, all within 24
            hours.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-6 px-6 py-3 rounded-2xl bg-white text-rose-700 font-semibold hover:bg-rose-50"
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
          <a href="tel:+1617687372" className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-rose-600 text-white font-semibold shadow">Call Now</a>
          <button onClick={()=>setOpen(true)} className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-2xl bg-white border border-rose-200 text-rose-700 font-semibold">Free Audit</button>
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
              <div className="font-semibold">Get a Free Asbestos PPC Audit</div>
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
                <p className="text-sm text-gray-600 success-asbestos-b">
                  {lang.formSuccess}
                </p>
              </div>
            ) : (
              <div className="p-4">
                <p className="text-sm text-slate-700">
                  We’ll review demand, expected CPLs, and compliance-ready
                  landing page opportunities.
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
                    placeholder="Survey/removal needs & areas"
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
                    className="mt-2 px-4 py-3 rounded-2xl bg-rose-600 text-white font-semibold hover:bg-rose-700 disabled:bg-gray-400"
                  >
                    {isSubmitting ? "Submitting..." : "Request Audit"}
                  </button>
                  {isError && (
                    <p className="mt-1 text-xs text-red-600">
                      {typeof(isError) === 'string' ? isError : lang.formFailure}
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
    seo: wpPage(slug: { eq: "free-asbestos-ppc-audit" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
