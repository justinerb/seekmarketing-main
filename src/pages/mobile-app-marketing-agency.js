import React, { useState } from "react";
import { Link } from "gatsby";
import { useForm } from "react-hook-form";
import axios from "axios";
import { StaticImage } from "gatsby-plugin-image";
import SEO from "../components/SEO/SEO";
import { graphql } from "gatsby";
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
    className="w-24 h-24 text-orange-500"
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
    <div className="text-center text-sm text-gray-600">{label}</div>
  </div>
);

const Badge = ({ text }) => (
  <span className="px-3 py-1 text-_0914 md:text-xs font-medium rounded-full bg-orange-50 text-orange-700 border border-orange-200">
    {text}
  </span>
);

const Pill = ({ children }) => (
  <div className="flex items-center gap-2 px-3 py-2 rounded-full md:bg-white/70 backdrop-blur md:border border-gray-200 text-sm md:shadow-sm">
    <Check /> {children}
  </div>
);

export default function LandingMobileAppPPC() {
  const { register, handleSubmit, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isError, setIsError] = useState(null);
  const [allowSubmit, setAllowSubmit] = useState(false);

  const FAQList = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const faqs = [
      {
        q: "How can a marketing agency for mobile apps help my app?",
        a: "This type of marketing agency, like Seek Marketing Partners, drives installs, engagement, and long-term retention for your app using data-backed campaigns and optimisation strategies.",
      },
      {
        q: "Why choose a specialist agency for Google App Campaigns?",
        a: "An agency specialising in Google App Campaigns runs performance-focused campaigns on Google’s network, optimising for installs and in-app conversions at scale.",
      },
      {
        q: "Do you also run app install campaigns?",
        a: "Yes. Our agency’s approach to app install campaigns combines creative testing, precise targeting, and full-funnel optimisation to increase both installs and retention.",
      },
      {
        q: "Should I hire a PPC agency for my mobile app?",
        a: "Hiring a PPC agency ensures your campaigns are managed by experts who maximise ROI, track in-app events, and continuously optimise for installs and revenue.",
      },
      {
        q: "What app advertising services do you offer?",
        a: "We specialise in Google and Bing App Campaigns, including creative testing, analytics setup, and retargeting to grow installs and engagement.",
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
              open ? "rotate-45 text-orange-600" : "rotate-0 text-gray-400"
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

  const lang = {
    formFailure:
      "We’re sorry, but there was an issue submitting your request. Please try again.",
    formSuccess:
      "Thank you! Your audit request has been received. We'll be in touch shortly.",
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
      input_6: "mobile-app-ppc-A",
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
              className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-orange-600 text-white font-semibold shadow"
            >
              Call Now
            </a>
            <a
              href="#heroform"
              className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-white border border-orange-200 text-orange-700 font-semibold"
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
          className="px-4 py-3 rounded-2xl bg-orange-600 text-white font-semibold shadow-lg hover:bg-orange-700"
        >
          Call: +44 (0) 161 768 7372
        </a>
        <a
          href="#heroform"
          className="px-4 py-3 rounded-2xl bg-white border border-orange-200 text-orange-700 font-semibold shadow-lg hover:bg-orange-50"
        >
          Free PPC Audit
        </a>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-orange-50" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-start lg:items-center">
            <div>
              <div className="flex flex-wrap-reverse items-center gap-2 mb-4">
                <Badge text="App Growth & Performance" />
                <Badge text="User Acquisition & Retention" />
                <Badge text="Google App Campaign Management" />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Trusted Marketing Agency for Mobile App Success
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Our agency builds and scales mobile app marketing campaigns that
                deliver measurable growth. From app installs to lifetime value,
                our strategies combine data, creative, and analytics to help
                brands acquire high-quality users and keep them engaged long
                after download.
              </p>
              <div className="flex flex-col-reverse md:flex-col">
                <div className="mt-6 flex md:flex-wrap gap-3">
                  <a
                    href="#heroform"
                    className="inline-flex items-center justify-center px-3 md:px-5 py-3 rounded-2xl bg-orange-600 text-white font-semibold shadow hover:bg-orange-700 transition text-sm md:text-md"
                  >
                    Book a Free PPC Audit
                  </a>
                  <a
                    href="#learn"
                    className="inline-flex items-center justify-center px-3 md:px-5 py-3 rounded-2xl bg-white text-orange-700 font-semibold border border-orange-200 hover:bg-orange-50 transition text-sm md:text-md"
                  >
                    See How It Works
                  </a>
                </div>
                <div className="mt-6 md:mt-8 flex flex-wrap gap-3">
                  <Pill>App install campaigns</Pill>
                  <Pill>Google App Campaigns</Pill>
                  <Pill>Google and Bing Ads</Pill>
                </div>
              </div>
            </div>

            {/* HERO FORM (top-right) */}
            <div>
              <div className="pl-0 lg:pl-10 w-full">
                <div className="p-6 rounded-3xl border border-gray-200 shadow-md bg-white w-full">
                  {submitted ? (
                    <div className="flex flex-col items-center justify-center text-center py-8">
                      <SuccessIcon />
                      <p className="mt-4 font-semibold text-lg">
                        Request Sent!
                      </p>
                      <p className="text-sm text-gray-600 success-mobileapp-a">
                        {lang.formSuccess}
                      </p>
                    </div>
                  ) : (
                    <form id="heroform" onSubmit={handleSubmit(onSubmit)}>
                      <h3 className="text-xl font-semibold">
                        Request a Free Audit
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Insights on Google, Bing, and Meta Ads for your online
                        store.
                      </p>
                      <div className="mt-6 grid md:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="name"
                            className="text-sm text-gray-700"
                          >
                            Full Name
                          </label>
                          <input
                            id="name"
                            className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
                            placeholder="Jane Doe"
                            {...register("name", { required: true })}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor="company"
                            className="text-sm text-gray-700"
                          >
                            Company Name
                          </label>
                          <input
                            id="company"
                            className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
                            placeholder="Company/App Name"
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
                            className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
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
                            className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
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
                            className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
                            placeholder="eg. Help me reduce costs and scale efficiently, Boost app installs and visibility, Help me plan my app growth strategy, etc."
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
                        className="mt-6 w-full px-4 py-3 rounded-2xl bg-orange-600 text-white font-semibold hover:bg-orange-700 transition disabled:bg-gray-400"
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
                        audit. We never share your info.
                      </p>
                    </form>
                  )}
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <Stat label="Avg. CPI (from)" value="$0.58" />
                  <Stat label="Installs ↑" value="+120%" />
                  <Stat label="ROAS (90d)" value="4.1x" />
                </div>
                <div className="mt-4 p-4 rounded-2xl bg-gray-50 border border-gray-200">
                  <p className="text-sm text-gray-700">
                    *Illustrative metrics for established brands. Actual results
                    may vary based on vertical, platform performance, and ad
                    spend.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-white border-y border-gray-100 hidden md:block">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div className="text-sm text-gray-600">Data-Backed Campaigns</div>
            <div className="text-sm text-gray-600">
              Full-Funnel User Acquisition
            </div>
            <div className="text-sm text-gray-600">
              Certified Google App Campaign Specialists
            </div>
            <div className="text-sm text-gray-600">
              100% Transparent Reporting & Results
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
                Why Hire a PPC Agency for Your Mobile App?
              </h2>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "App-Specific Campaign Expertise",
                    desc: "We manage Google App Campaigns, Google and Bing Ads, and install campaigns designed for user growth.",
                  },
                  {
                    title: "Full‑Funnel App Advertising",
                    desc: "From installs to engagement and retention – we manage the full lifecycle.",
                  },
                  {
                    title: "Creative Testing for Better Installs",
                    desc: "We optimise visuals, headlines, and store listings to improve conversion rates.",
                  },
                  {
                    title: "Transparent Reporting & Insights",
                    desc: "Weekly dashboards show spend, installs, LTV, and CPI trends clearly.",
                  },
                ].map((i) => (
                  <li key={i.title} className="flex gap-3">
                    <div className="mt-1 text-orange-600">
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
                <h3 className="text-lg font-semibold">Sample Growth Funnels</h3>
                <div className="mt-4 space-y-4">
                  {[
                    {
                      name: "App Install Funnel",
                      steps: [
                        "Google App Campaign",
                        "Optimised Store Listing",
                        "In‑App Event Tracking",
                        "ROAS Optimisation",
                      ],
                    },
                    {
                      name: "Re‑Engagement Funnel",
                      steps: [
                        "Meta Retargeting Ad",
                        "Personalised Offer",
                        "Deep Link to App",
                        "Upsell Event",
                      ],
                    },
                    {
                      name: "User Acquisition Funnel",
                      steps: [
                        "YouTube App Ad",
                        "App Store Visit",
                        "Install",
                        "First‑Purchase Event",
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
      <section id="cta1" className="relative">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-sky-100 via-white to-orange-100" />
        <div className="mx-auto max-w-5xl px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Mobile App Marketing That Scales Installs & Engagement
          </h2>
          <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
            Get your free performance audit to see where your app campaigns can
            gain more users, improve retention, and maximise ROI.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+1617687372"
              className="px-6 py-3 rounded-2xl bg-orange-600 text-white font-semibold shadow hover:bg-orange-700 transition"
            >
              Call Now
            </a>
            <a
              href="#heroform"
              className="px-6 py-3 rounded-2xl bg-white border border-orange-200 text-orange-700 font-semibold hover:bg-orange-50 transition"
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
            Our Effective App Advertising Services
          </h2>
          <p className="mt-3 text-center text-gray-700 max-w-2xl mx-auto">
            Our agency helps apps with high‑value user acquisition at scale.
          </p>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Google App Campaigns",
                points: [
                  "Universal App Campaigns",
                  "Install & event optimisation",
                  "Creative & audience testing",
                ],
              },
              {
                title: "App Install Campaigns",
                points: [
                  "High-intent targeting",
                  "CPI optimisation",
                  "A/B testing for creatives",
                ],
              },
              {
                title: "Google & Bing Ads",
                points: [
                  "Awareness to re-engagement",
                  "Dynamic ad creatives",
                  "Audience targeting with in-market and similar audiences",
                ],
              },
              {
                title: "App Store Optimisation",
                points: [
                  "Keyword & listing audit",
                  "Conversion‑focused visuals",
                  "A/B test metadata",
                ],
              },
              {
                title: "Analytics & Tracking",
                points: [
                  "Firebase & GA4 setup",
                  "MMP integration",
                  "Event‑level reporting",
                ],
              },
              {
                title: "Consulting & Strategy",
                points: [
                  "Growth audits",
                  "Retention strategies",
                  "Scaling roadmaps",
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
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-orange-600">
                        <Check />
                      </span>
                      <span className="mt-1">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {/* <section className="bg-gradient-to-b from-orange-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">What HVAC Owners Say</h2>
        </div>
      </section> */}

      {/* STRATEGY */}
      <section id="strategy" className="bg-gradient-to-b from-white to-sky-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Our Mobile App Marketing Strategy
              </h2>
              <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
                We help multi-brand apps scale installs and engagement with
                campaigns that deliver measurable results. Using data-driven
                targeting, multi-channel advertising, and app store
                optimisation, we make every click count.
              </p>
              <h3 className="text-xl md:text-lg font-bold mt-3">
                How We Do It
              </h3>
              <ul className="mt-3 text-gray-700 max-w-2xl mx-auto list-disc pl-5">
                <li className="pb-3">
                  <strong>Performance-Driven Campaigns</strong>: Analytics and
                  insights guide every move.
                </li>
                <li className="pb-3">
                  <strong>Cross-Platform Advertising</strong>: Google and Bing
                  Ads campaigns.
                </li>
                <li className="pb-3">
                  <strong>App Store Optimisation (ASO)</strong>: Improve
                  visibility and organic downloads.
                </li>
                <li className="pb-3">
                  <strong>Continuous Optimisation</strong>: Regular monitoring
                  and tweaks to maximise ROI.
                </li>
              </ul>
            </div>
            <div>
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <StaticImage
                  src="../images/mobile-app-advertising.webp"
                  alt="Placeholder"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section id="cta2" className="relative">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-sky-100 via-white to-orange-100" />
        <div className="mx-auto max-w-5xl px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Ready to Grow Your App Installs?
          </h2>
          <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
            Get your free performance audit from our mobile app marketing
            experts.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+1617687372"
              className="px-6 py-3 rounded-2xl bg-orange-600 text-white font-semibold shadow hover:bg-orange-700 transition"
            >
              Call Now
            </a>
            <a
              href="#heroform"
              className="px-6 py-3 rounded-2xl bg-white border border-orange-200 text-orange-700 font-semibold hover:bg-orange-50 transition"
            >
              Get Free PPC Audit
            </a>
          </div>
        </div>
      </section>

      {/* FAQs SECTION */}
      <section id="faqs" className="bg-white border-t border-gray-100">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            FAQs About Mobile App Marketing
          </h2>
          {/* <p className="mt-3 text-center text-gray-700 max-w-2xl mx-auto">
            Got questions about our eCommerce PPC services? We’ve got answers.
          </p> */}

          <FAQList />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 bg-white mb-20">
        <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4">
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
    seo: wpPage(slug: { eq: "mobile-app-marketing-agency" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
