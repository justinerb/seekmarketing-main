import React, { useState } from "react";
import { graphql, Link } from "gatsby";
import { useForm } from "react-hook-form";
import axios from "axios";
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

const SuccessIcon = () => (
  <svg
    className="w-24 h-24 text-emerald-500"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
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

const Stat = ({ label, value }) => (
  <div className="flex flex-col items-center p-4 rounded-2xl bg-white/80 shadow-sm">
    <div className="text-3xl font-bold">{value}</div>
    <div className="text-sm text-gray-600">{label}</div>
  </div>
);

const Badge = ({ text }) => (
  <span className="px-3 py-1 text-xs font-medium rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
    {text}
  </span>
);

const Pill = ({ children }) => (
  <div className="flex items-center gap-2 px-3 py-2 rounded-full md:bg-white/70 md:backdrop-blur md:border md:border-gray-200 text-sm md:shadow-sm">
    <Check /> {children}
  </div>
);

export default function LandingHVACPPC() {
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
        q: "How fast will I see results with PPC for my HVAC company?",
        a: "Most HVAC advertisers using our lead generation services start seeing qualified leads within 2–4 weeks after launch. Performance improves month-over-month as your data and optimisations build.",
      },
      {
        q: "Do you manage both Google and Meta ads?",
        a: "Yes. We specialise in running Google Search and Performance Max for lead generation, then retarget your visitors through Meta (Facebook/Instagram) advertising to close more booked jobs.",
      },
      {
        q: "Can you take over my existing campaigns?",
        a: "Absolutely. We’ll audit your current setup, clean up wasted spend, fix conversion tracking, and rebuild ad groups where needed, including your social media marketing campaigns, without losing your historical data.",
      },
      {
        q: "Do you offer contracts?",
        a: "No long-term contracts. We work month-to-month to earn your business through results, not paperwork.",
      },
      {
        q: "Will I know where my budget goes?",
        a: "Yes – full transparency. You’ll get access to your ad accounts, weekly performance reports, and live dashboards showing every call, form, and booking.",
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
      input_6: "hvac-ppc-A",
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
      .catch((error) => setIsError(error))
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
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-emerald-50" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-start lg:items-center">
            <div>
              <div className="flex flex-wrap-reverse md:flex-wrap items-center gap-2 mb-4">
                <Badge text="HVAC Specialists" />
                <Badge text="Google & Meta Ads" />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                PPC Advertising for HVAC Businesses That Fills Your Schedule
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Turn Google & Meta into your 24/7 lead machine with expertly run
                HVAC ads. Drive more booked jobs, not wasted clicks.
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
                  <Pill>Emergency & seasonal campaigns</Pill>
                  <Pill>Call-focused landing pages</Pill>
                  <Pill>Transparent, weekly reporting</Pill>
                </div>
              </div>
            </div>

            {/* HERO FORM (top-right) */}
            <div className="lg:pl-10 w-full">
              <div className="p-6 rounded-3xl border border-gray-200 shadow-md bg-white w-full">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center text-center py-8">
                    <SuccessIcon />
                    <p className="mt-4 font-semibold text-lg">Request Sent!</p>
                    <p className="text-sm text-gray-600 success-hvac-a">
                      {lang.formSuccess}
                    </p>
                  </div>
                ) : (
                  <form id="heroform" onSubmit={handleSubmit(onSubmit)}>
                    <h3 className="text-xl font-semibold">
                      Get a Free HVAC PPC Audit
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      No hard sell. Actionable insights for HVAC PPC.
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
                          placeholder="CoolPro HVAC"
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
                          placeholder="e.g., Google Ads for AC repair, Meta retargeting, landing page CRO"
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
              <div className="mt-6 grid grid-cols-3 text-center gap-3">
                <Stat label="Avg. CPL (from)" value="$28" />
                <Stat label="Booked Jobs ↑" value="+72%" />
                <Stat label="ROAS (90d)" value="4.3x" />
              </div>
              <div className="mt-4 p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <p className="text-sm text-gray-700">
                  *Based on results for established HVAC advertisers. Actual
                  outcomes vary by market & spend.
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
              Google Partner Certified
            </div>
            <div className="text-sm text-gray-600">Meta Ads Specialists</div>
            <div className="text-sm text-gray-600">Call Tracking & Funnels</div>
            <div className="text-sm text-gray-600">
              Local Service Ads Friendly
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="learn" className="bg-gradient-to-b from-white to-sky-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Why HVAC Companies Choose Seek Marketing Partners for PPC
              </h2>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Exclusive HVAC Focus",
                    desc: "Every ad, keyword, and audience is built for HVAC – from AC repair and maintenance to new installs and heating seasonality.",
                  },
                  {
                    title: "Google Search + Meta Retargeting",
                    desc: "Be seen when customers search “AC repair near me,” then stay top-of-mind through precision Meta remarketing.",
                  },
                  {
                    title: "Funnels That Convert",
                    desc: "Ad → landing page → call/booking → follow-up. Built for speed, clarity, and lead quality.",
                  },
                  {
                    title: "Transparent Optimisation",
                    desc: "Weekly reports, negative keyword pruning, and fresh ad creative – you’ll see exactly where your budget goes with our PPC advertising services.",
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
                      name: "Service Call Funnel",
                      steps: [
                        'Google Search Ad ("AC repair near me")',
                        "HVAC Landing Page (tap-to-call)",
                        "Call/Lead Form",
                        "Email/SMS follow-up",
                      ],
                    },
                    {
                      name: "Seasonal Promo Funnel",
                      steps: [
                        "Meta Awareness Ad",
                        "Offer Page (Tune-Up $79)",
                        "Add-to-Calendar / Book",
                        "Meta Retargeting",
                      ],
                    },
                    {
                      name: "Install Lead Funnel",
                      steps: [
                        "Google & Performance Max",
                        "Quote Request Page",
                        "On-site Estimate",
                        "CRM Nurture",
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
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-sky-100 via-white to-emerald-100" />
        <div className="mx-auto max-w-5xl px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Book More HVAC Jobs. Fill Your Schedule Fast.
          </h2>
          <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
            Start with a free PPC audit, and we’ll show you the quick wins to
            lower your cost per lead, boost booked calls, and get more jobs this
            week, including proven social media marketing for HVAC companies
            that actually converts.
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
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            PPC Services for HVAC
          </h2>
          <p className="mt-3 text-center text-gray-700 max-w-2xl mx-auto">
            Choose what you need now. Add bundles as you scale.
          </p>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Google Search Ads",
                points: [
                  "High-intent HVAC keywords",
                  "Exact & phrase match strategy",
                  "Call-only campaigns + extensions",
                ],
              },
              {
                title: "Meta (Facebook/Instagram)",
                points: [
                  "Awareness + retargeting",
                  "Homeowner & local audience targeting",
                  "Lead ads + message campaigns",
                ],
              },
              {
                title: "Landing Pages & CRO",
                points: [
                  "Tap-to-call buttons",
                  "Reviews, trust badges, urgency timers",
                  "Forms built for speed, not friction",
                ],
              },
              {
                title: "Tracking & Reporting",
                points: [
                  "Call tracking & recordings",
                  "GA4 & conversion events",
                  "Weekly performance breakdowns",
                ],
              },
              {
                title: "Performance Max (Optional)",
                points: [
                  "Multi-channel reach",
                  "Install & quote lead capture",
                  "Seasonal campaign support",
                ],
              },
              {
                title: "Local Service Ads (Optional)",
                points: [
                  "Pay-per-lead model",
                  "Google Guaranteed setup",
                  "Profile optimisation & support",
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

      {/* CTA SECTION */}
      <section id="cta" className="relative">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-sky-100 via-white to-emerald-100" />
        <div className="mx-auto max-w-5xl px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Ready to Win More HVAC Jobs?
          </h2>
          <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
            Claim your free PPC audit. We'll review your market, budget, and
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
        </div>
      </section>

      {/* TESTIMONIALS */}
      {/* <section className="bg-gradient-to-b from-emerald-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">What HVAC Owners Say</h2>
        </div>
      </section> */}

      {/* FAQs SECTION */}
      <section id="faqs" className="bg-white border-t border-gray-100">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            Frequently Asked Questions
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
    seo: wpPage(slug: { eq: "hvac-ppc-services" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
