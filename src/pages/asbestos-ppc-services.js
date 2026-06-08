import React, {useEffect, useRef, useState} from "react";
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

const Check = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <path
      fill="currentColor"
      d="M9 16.2l-3.5-3.5a1 1 0 10-1.4 1.4l4.2 4.2a1 1 0 001.4 0l10-10a1 1 0 10-1.4-1.4L9 16.2z"
    />
  </svg>
);

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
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

const SuccessIcon = () => (
  <svg
    className="w-24 h-24 text-emerald-500"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

const Stat = ({ label, value }) => (
  <div className="flex flex-col items-center p-4 rounded-2xl bg-white/80 shadow-sm">
    <div className="text-3xl font-bold">{value}</div>
    <div className="text-sm text-gray-600">{label}</div>
  </div>
);

const Badge = ({ text, color = "emerald" }) => (
  <span
    className={`px-3 py-1 text-xs font-medium rounded-full bg-${color}-50 text-${color}-700 border border-${color}-200`}
  >
    {text}
  </span>
);

const Pill = ({ children }) => (
  <div className="flex items-center gap-2 px-3 py-2 rounded-full md:bg-white/70 md:backdrop-blur md:border md:border-gray-200 text-sm md:shadow-sm">
    <Check /> {children}
  </div>
);

export default function LandingAsbestosPPC() {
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
        q: "What is PPC for asbestos firms, and how does it work?",
        a: "PPC for asbestos firms is a form of online ads that targets people actively searching for asbestos surveys, removal, or disposal services. Each click drives qualified leads to your website or call funnel, helping you reach compliant, high-intent audiences quickly.",
      },
      {
        q: "Are asbestos companies allowed to run ads on Google and Meta?",
        a: "Yes, but they must follow strict advertising and compliance rules. Our services are fully compliance-ready because we create approved ad copy, landing pages, and funnels that meet HSE and platform requirements.",
      },
      {
        q: "How do your PPC advertising services help asbestos firms get more leads?",
        a: "We use high-intent keywords, targeted ad placements, and social media marketing for asbestos companies to generate consistent, qualified enquiries. Each campaign includes tracking, reporting, and performance optimisation to ensure you get measurable results.",
      },
      {
        q: "What makes Seek Marketing Partners the best PPC service for asbestos businesses?",
        a: "We combine deep compliance knowledge with proven lead generation strategies and transparent reporting. From ad copy to call tracking, our approach focuses on delivering safe, cost-effective growth for asbestos contractors and surveyors.",
      },
      {
        q: "Do you also manage social media ads for asbestos companies?",
        a: "Yes. In addition to Google ads, we run and manage social media ads on Meta (Facebook and Instagram) to build awareness, retarget website visitors, and capture new domestic and commercial leads.",
      },
      {
        q: "What kind of results can I expect from your agency?",
        a: "While results vary by location and budget, our clients often see a 50%+ increase in qualified leads within the first three months. Every pay-per-click campaign is data-driven, transparent, and tailored to your firm’s goals.",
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
              open ? "rotate-45 text-emerald-600" : "rotate-0 text-gray-400"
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
      input_6: "asbestos-removal-ppc-A",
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
          reset();
        }
      })
      .catch((error) => {
        setIsError(error);
        console.error(error);
      })
      .finally(() => setIsSubmitting(false));
  };

  return (
    <div className="min-h-screen text-gray-900 antialiased">
      {/* STICKY CONTACT: mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
        <div className="mx-auto max-w-7xl p-3">
          <div className="flex gap-3">
            <a
              href="tel:+1617687372"
              className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow"
            >
              Call Now
            </a>
            <a
              href="#heroform"
              className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-white border border-emerald-200 text-emerald-700 font-semibold"
            >
              Get Audit
            </a>
          </div>
        </div>
      </div>

      {/* STICKY CONTACT: desktop floating */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 gap-3">
        <a
          href="tel:+1617687372"
          className="px-4 py-3 rounded-2xl bg-emerald-600 text-white font-semibold shadow-lg hover:bg-emerald-700"
        >
          Call: +44 (0) 161 768 7372
        </a>
        <a
          href="#heroform"
          className="px-4 py-3 rounded-2xl bg-white border border-emerald-200 text-emerald-700 font-semibold shadow-lg hover:bg-emerald-50"
        >
          Free PPC Audit
        </a>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-slate-50" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-start lg:items-center">
            <div>
              <div className="flex flex-wrap-reverse md:flex-wrap items-center gap-2 mb-4">
                <Badge text="Licensed & Insured" />
                <Badge text="Google & Meta Ads" />
                <Badge text="Compliance-Ready Copy" />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Compliant PPC for Asbestos Companies to Drive Real Enquiries
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                We create Google & Meta ad funnels that attract high-quality
                asbestos survey and removal leads – with every click aligned to
                HSE compliance, policy standards, and safety best practises.
              </p>
              <div className="flex flex-col-reverse md:flex-col">
                <div className="mt-6 flex gap-3">
                  <a
                    href="#heroform"
                    className="text-sm md:text-md inline-flex items-center justify-center px-3 sm:px-5 py-3 rounded-2xl bg-emerald-600 text-white font-semibold shadow hover:bg-emerald-700 transition"
                  >
                    Book a Free PPC Audit
                  </a>
                  <a
                    href="#learn"
                    className="text-sm md:text-md inline-flex items-center justify-center px-3 sm:px-5 py-3 rounded-2xl bg-white text-emerald-700 font-semibold border border-emerald-200 hover:bg-emerald-50 transition"
                  >
                    See How It Works
                  </a>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Pill>Emergency & scheduled projects</Pill>
                  <Pill>Call-first landing pages</Pill>
                  <Pill>Weekly reporting & QA</Pill>
                </div>
              </div>
              <div className="hidden md:block mt-6 text-xs text-gray-500">
                *Advertising asbestos services requires careful compliance and
                localisation. Our services ensure all ad and page content meets
                platform and local standards.
              </div>
            </div>

            {/* HERO FORM (top-right) */}
            <div className="lg:pl-10 w-full">
              <div className="p-6 rounded-3xl border border-gray-200 shadow-md bg-white w-full">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center text-center py-8">
                    <SuccessIcon />
                    <p className="mt-4 font-semibold text-lg">Request Sent!</p>
                    <p className="text-sm text-gray-600 success-asbestos-a">
                      {lang.formSuccess}
                    </p>
                  </div>
                ) : (
                  <form id="heroform" onSubmit={handleSubmit(onSubmit)}>
                    <h3 className="text-xl font-semibold">
                      Get a Free PPC Audit
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Actionable insights for asbestos PPC — no hard sell.
                    </p>
                    <div className="mt-6 grid md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label htmlFor="name" className="text-sm text-gray-700">
                          Full Name
                        </label>
                        <input
                          id="name"
                          className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                          placeholder="Jane Doe"
                          {...register("name", { required: true })}
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="company"
                          className="text-sm text-gray-700"
                        >
                          Company
                        </label>
                        <input
                          id="company"
                          className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                          placeholder="SafeRemovals Ltd"
                          {...register("company", { required: true })}
                        />
                      </div>
                      <div className="flex flex-col gap-1 md:col-span-2">
                        <label
                          htmlFor="email"
                          className="text-sm text-gray-700"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                          placeholder="you@email.com"
                          {...register("email", { required: true })}
                        />
                      </div>
                      <div className="flex flex-col gap-1 md:col-span-2">
                        <label
                          htmlFor="phone"
                          className="text-sm text-gray-700"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          type="phone"
                          className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                          placeholder="+44 415 366-1234"
                          {...register("phone", { required: true })}
                        />
                      </div>
                      <div className="flex flex-col gap-1 md:col-span-2">
                        <label
                          htmlFor="message"
                          className="text-sm text-gray-700"
                        >
                          What do you need help with?
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                          placeholder="e.g., Google leads for surveys/removal, Meta retargeting..."
                          {...register("message", { required: true })}
                        />
                      </div>
                      <div className="flex flex-col items-center gap-1 md:col-span-2">
                        <ReCAPTCHA
                          sitekey={process.env.GATSBY_RECAPTCHA_SITE_KEY}
                          onExpired={() => setAllowSubmit(false)}
                          onErrored={() => setAllowSubmit(false)}
                          onChange={(v) => setAllowSubmit(v !== null)}
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting || !allowSubmit}
                      className="mt-6 w-full px-4 py-3 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition disabled:bg-gray-400"
                    >
                      {isSubmitting ? "Submitting..." : "Request Audit"}
                    </button>
                    {isError && (
                      <p className="mt-2 text-xs text-red-600">
                        {typeof(isError) === 'string' ? isError : lang.formFailure}
                      </p>
                    )}
                    <p className="mt-3 text-xs text-gray-500">
                      By submitting, you agree to be contacted about your
                      request. We'll never share your info.
                    </p>
                  </form>
                )}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <Stat label="Avg. CPL (from)" value="$42" />
                <Stat label="Qualified Leads ↑" value="+58%" />
                <Stat label="ROAS (90d)" value="3.5x" />
              </div>
              <div className="mt-4 p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <p className="text-sm text-gray-700">
                  *Illustrative metrics for established advertisers. Results
                  vary by market, policy constraints & budget.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="hidden md:block bg-white border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div className="text-sm text-gray-600">
              Licensed & Insured Teams
            </div>
            <div className="text-sm text-gray-600">HSE / Local Compliance</div>
            <div className="text-sm text-gray-600">Call Tracking & Funnels</div>
            <div className="text-sm text-gray-600">Transparent Reporting</div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="learn" className="bg-gradient-to-b from-white to-emerald-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Why Asbestos Firms Choose Our PPC
              </h2>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Compliance-Ready Messaging",
                    desc: "Every campaign is built around compliant, policy-approved ad and landing copy, while ensuring safe, legal asbestos ads that align with Google and Meta rules.",
                  },
                  {
                    title: "High-Intent Search Capture",
                    desc: "Our PPC services target the most valuable search terms – from “asbestos removal near me” to “asbestos survey cost.”",
                  },
                  {
                    title: "Click Funnels That Convert",
                    desc: "Each ad flows through to a call-first landing page and CRM follow-up – a proven lead generation service structure that turns your ad spend into measurable calls and booked surveys.",
                  },
                  {
                    title: "Budget Efficiency & Transparency",
                    desc: "We optimise weekly for cost-per-lead, update creative assets, refresh keywords, and provide live analytics dashboards. You’ll see every result, every penny.",
                  },
                ].map((i) => (
                  <li key={i.title} className="flex gap-3">
                    <div className="mt-1 text-emerald-600">
                      <Check />
                    </div>
                    <div>
                      <div className="font-semibold">{i.title}</div>
                      <p className="text-gray-700 text-sm">{i.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <h3 className="text-lg font-semibold">Sample Funnels</h3>
                <div className="mt-4 space-y-4">
                  {[
                    {
                      name: "Emergency Response Funnel",
                      steps: [
                        'Google Search Ad ("asbestos removal near me")',
                        "Emergency Landing Page (tap-to-call)",
                        "Same-Day Survey",
                        "Follow-up & Quote",
                      ],
                    },
                    {
                      name: "Domestic Survey Funnel",
                      steps: [
                        "Meta Awareness Ad",
                        "Free Safety Guide Lead Magnet",
                        "Retargeting",
                        "Book Home Survey",
                      ],
                    },
                    {
                      name: "Commercial Tender Funnel",
                      steps: [
                        "Google + Performance Max",
                        "RFP/Quote Request Page",
                        "Site Assessment",
                        "CRM Nurture Sequence",
                      ],
                    },
                  ].map((f) => (
                    <div
                      key={f.name}
                      className="p-4 bg-gray-50 rounded-2xl border border-gray-200"
                    >
                      <div className="font-medium mb-2">{f.name}</div>
                      <div className="flex flex-wrap items-center gap-2">
                        {f.steps.map((s, idx) => (
                          <React.Fragment key={s}>
                            <span className="px-3 py-1 rounded-full bg-white border text-sm">
                              {s}
                            </span>
                            {idx < f.steps.length - 1 && (
                              <span className="text-gray-400">
                                <Arrow />
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section id="cta" className="relative">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-50 via-white to-slate-50" />
        <div className="mx-auto max-w-5xl px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Book More Surveys. Win More Projects.
          </h2>
          <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
            Start with a free audit, and we’ll show you quick wins to improve
            ROI and boost your company’s performance this week.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+1617687372"
              className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-semibold shadow hover:bg-emerald-700 transition"
            >
              Call Now
            </a>
            <a
              href="#heroform"
              className="px-6 py-3 rounded-2xl bg-white border border-emerald-200 text-emerald-700 font-semibold hover:bg-emerald-50 transition"
            >
              Get Free PPC Audit
            </a>
          </div>
          <p className="mt-4 text-xs text-gray-500">
            Always follow local regulations for asbestos handling, removal, and
            disposal.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white relative">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            Professional PPC Services for Asbestos Firms
          </h2>
          <p className="mt-3 text-center text-gray-700 max-w-2xl mx-auto">
            Pick what you need now and add more as you scale. Our pay-per-click
            services are designed to grow with your business.
          </p>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Google Search Ads",
                points: [
                  "High-intent keywords",
                  "Exact/phrase match strategy",
                  "Call & lead form extensions",
                ],
              },
              {
                title: "Meta (Facebook/Instagram)",
                points: [
                  "Awareness + retargeting",
                  "Homeowner & facilities audiences",
                  "Lead ads / instant forms",
                  "Expert social media marketing for asbestos companies",
                ],
              },
              {
                title: "Landing Pages & CRO",
                points: [
                  "Tap-to-call CTAs",
                  "Trust badges & compliance-ready copy",
                  "Minimal friction forms",
                ],
              },
              {
                title: "Tracking & Reporting",
                points: [
                  "Call tracking & recordings",
                  "GA4 + platform events",
                  "Weekly actionable insights",
                ],
              },
              {
                title: "Performance Max (Optional)",
                points: [
                  "Blended reach",
                  "Quote-ready lead capture",
                  "Seasonal ad pushes",
                ],
              },
              {
                title: "Local Service Ads (Optional)",
                points: [
                  "Pay-per-lead (where eligible)",
                  "Profile optimisation",
                  "Google Guaranteed setup",
                ],
              },
            ].map((c) => (
              <div
                key={c.title}
                className="p-6 rounded-3xl border border-gray-200 bg-white shadow-sm"
              >
                <div className="text-lg font-semibold">{c.title}</div>
                <ul className="mt-4 space-y-2 text-sm text-gray-700">
                  {c.points.map((p) => (
                    <li key={p} className="flex items-end gap-2">
                      <span className="text-emerald-600 mt-1">
                        <Check />
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SMP */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-emerald-100 via-white to-slate-100" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-start lg:items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Why Choose Seek Marketing Partners
              </h2>
              <p className="mt-3 text-left text-gray-700 mx-auto">
                We’re not just another marketing company. We’re ad specialists
                in the asbestos industry. With years of experience with lead
                generation services for regulated industries, we combine
                technical precision with transparent communication.
              </p>
              <p className="mt-3 text-left text-gray-700 mx-auto">
                Whether you need PPC advertising services, social media
                marketing, or a full strategy that scales, our expert team
                builds campaigns around real results. We help asbestos
                contractors, surveyors, and disposal teams connect with more
                qualified leads safely and efficiently.
              </p>
            </div>
            <div>
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <StaticImage
                  src="../images/ManDisinfect.webp"
                  alt="Placeholder"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section id="cta" className="relative">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-50 via-white to-slate-50" />
        <div className="mx-auto max-w-5xl px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Ready to Book More Surveys & Projects?
          </h2>
          <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
            Claim your free audit today. We’ll review your market, budget, and
            quick wins in 24 hours.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+1617687372"
              className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-semibold shadow hover:bg-emerald-700 transition"
            >
              Call Now
            </a>
            <a
              href="#heroform"
              className="px-6 py-3 rounded-2xl bg-white border border-emerald-200 text-emerald-700 font-semibold hover:bg-emerald-50 transition"
            >
              Get Free PPC Audit
            </a>
          </div>
          <p className="mt-4 text-xs text-gray-500">
            We’re Seek Marketing Partners. Delivering the best PPC services for
            high-compliance industries.
          </p>
        </div>
      </section>

      {/* FAQs SECTION */}
      <section id="faqs" className="bg-white border-t border-gray-100">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            FAQs About PPC Advertising for eCommerce
          </h2>
          <FAQList />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 bg-white mb-20">
        <div className="mx-auto text-center md:text-left max-w-7xl px-6 py-8 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {YEAR} Seek Marketing Partners. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-gray-900">
              Privacy
            </Link>
            <Link to="#" className="hover:text-gray-900">
              Terms
            </Link>
            <Link to="/contact" className="hover:text-gray-900">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "asbestos-ppc-services" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
