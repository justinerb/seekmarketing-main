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
  <div className="flex items-center gap-2 px-3 py-2 rounded-full md:bg-white/70 backdrop-blur md:border border-gray-200 text-xs md:text-sm md:shadow-sm">
    <Check /> {children}
  </div>
);

export default function LandingEcommercePPC() {
  const { register, handleSubmit, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isError, setIsError] = useState(null);
  const [allowSubmit, setAllowSubmit] = useState(false);

  const FAQList = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const faqs = [
      {
        q: "What is eCommerce PPC, and how does it work?",
        a: "eCommerce PPC (Pay-Per-Click) is a digital advertising strategy that promotes your online store across platforms like Google, Meta, and YouTube. You pay only when shoppers click your ads, helping you attract ready-to-buy customers and drive more sales.",
      },
      {
        q: "Which platforms do you manage for eCommerce PPC?",
        a: "We manage campaigns across Google Search, Shopping, Performance Max, and Meta (Facebook & Instagram). This multi-channel approach ensures your products reach the right audiences at every stage of the buying journey.",
      },
      {
        q: "How does your PPC strategy help eCommerce brands grow sales?",
        a: "We combine data-driven targeting, product feed optimisation, and conversion-focused ad creative to increase ROAS. From first click to final checkout, every part of your campaign is designed to turn browsers into loyal customers.",
      },
      {
        q: "What makes Seek Marketing Partners different from other paid ads agencies for eCommerce?",
        a: "Our team specialises in eCommerce PPC, and not just your typical lead gen. We focus on profit, not just clicks, using real-time tracking, transparent reporting, and tailored scaling strategies to help you grow sustainably.",
      },
      {
        q: "Do you also manage Bing Ads for online stores?",
        a: "Yes. As a trusted Bing Ads agency for eCommerce, we create and manage Microsoft Advertising campaigns that help you reach high-intent shoppers beyond Google. Our Bing Ads strategies focus on product visibility, competitive CPCs, and driving incremental sales from audiences ready to buy.",
      },
      {
        q: "What kind of results can I expect from your eCommerce PPC campaigns?",
        a: "While results depend on budget and market competition, most clients see a significant lift in conversions and ROAS within the first 60-90 days. Every campaign is fully tracked, reported, and optimised for measurable growth.",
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
      input_6: "ecommerce-ppc-A",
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
                <Badge text="Google Partner" />
                <Badge text="Shopify PPC Experts" />
                <Badge text="ROI-Focused Strategy" />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Scale with an Expert PPC Agency for Your eCommerce Store
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Hire a PPC agency for your eCommerce business that drives
                profitable growth through Google Ads, Shopify PPC management,
                and multi-channel performance campaigns built for scale.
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
                <div className="mt-8 flex flex-wrap gap-3">
                  <Pill>Google & Bing Ads Experts</Pill>
                  <Pill>Shopify Growth Specialists</Pill>
                  <Pill>Data-Driven Optimisation</Pill>
                </div>
              </div>

              <div className="mt-6 text-xs text-gray-500">
                *We support Shopify, BigCommerce, WooCommerce, and custom
                eCommerce platforms.
              </div>
            </div>

            {/* HERO FORM (top-right) */}
            <div className="lg:pl-10 w-full">
              <div className="p-6 rounded-3xl border border-gray-200 shadow-md bg-white w-full">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center text-center py-8">
                    <SuccessIcon />
                    <p className="mt-4 font-semibold text-lg">Request Sent!</p>
                    <p className="text-sm text-gray-600 success-ecommerce-a">
                      {lang.formSuccess}
                    </p>
                  </div>
                ) : (
                  <form id="heroform" onSubmit={handleSubmit(onSubmit)}>
                    <h3 className="text-xl font-semibold">
                      Get Your Free eCommerce PPC Audit
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Insights on Google, Bing, and Meta Ads for your online
                      store.
                    </p>
                    <div className="mt-6 grid md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label htmlFor="name" className="text-sm text-gray-700">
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
                          Store
                        </label>
                        <input
                          id="company"
                          className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
                          placeholder="Store Name"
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
                          placeholder="eg. Increase ROAS and scale ad spend, Help me get consistent, profitable sales, Audit and restructure my PPC account, etc."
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
                      request. No spam—just insights.
                    </p>
                  </form>
                )}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                <Stat label="Revenue Growth" value="+120%" />
                <Stat label="Cost per Sale ↓" value="-35%" />
                <Stat label="ROAS (avg)" value="4.2x" />
              </div>
              <div className="mt-4 p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <p className="text-sm text-gray-700">
                  *Illustrative metrics for established eCommerce brands. Actual
                  results may vary based on industry, platform performance, and
                  ad spend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-white border-y border-gray-100 hidden md:block">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div className="text-sm text-gray-600">
              Data-Backed Ad Optimisation
            </div>
            <div className="text-sm text-gray-600">
              Full-Funnel Conversion Strategy
            </div>
            <div className="text-sm text-gray-600">
              Certified Google & Shopify Partners
            </div>
            <div className="text-sm text-gray-600">
              100% Transparent Results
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
                Why eCommerce Stores Hire Our PPC Agency
              </h2>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Shopify PPC Management",
                    desc: "Campaigns optimised for product feeds, dynamic retargeting, and real-time purchase data.",
                  },
                  {
                    title: "Google Ads for eCommerce",
                    desc: "Smart bidding, Performance Max, and shopping ads tuned to your store’s profit margins.",
                  },
                  {
                    title: "Cross-Channel Expertise",
                    desc: "We run Google, Bing, and Meta Ads under one cohesive strategy for maximum ROI.",
                  },
                  {
                    title: "Transparent Reporting",
                    desc: "Weekly reports on sales, ROAS, and keyword performance—no guesswork, just clarity.",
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
                <h3 className="text-lg font-semibold">
                  Our Ad Funnel Examples
                </h3>
                <div className="mt-4 space-y-4">
                  {[
                    {
                      name: "Google Shopping Funnel",
                      steps: [
                        "Search & Shopping Ads",
                        "Dynamic Product Page",
                        "Checkout Optimisation",
                        "Email Remarketing",
                      ],
                    },
                    {
                      name: "Shopify Retargeting Funnel",
                      steps: [
                        "Meta Carousel Ads",
                        "Custom Audience Retargeting",
                        "Limited-Time Offer Landing",
                        "Cart Recovery Sequence",
                      ],
                    },
                    {
                      name: "Bing Ads Expansion",
                      steps: [
                        "Bing Smart Shopping",
                        "Ad Copy Testing",
                        "Cross-Platform Analytics",
                        "Scale Profitable SKUs",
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
            PPC for eCommerce That Delivers Real ROI
          </h2>
          <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
            Claim your free audit to find out what’s holding your campaigns back
            and where you can grow next.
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
            Proven PPC Services for eCommerce Brands
          </h2>
          <p className="mt-3 text-center text-gray-700 max-w-2xl mx-auto">
            Choose what you need now and scale as you grow. Our eCommerce PPC
            services are built to increase sales, boost ROAS, and drive
            consistent growth.
          </p>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Google Search Ads",
                points: [
                  "High-intent shopping & brand keywords",
                  "Smart bidding for maximum ROI",
                  "Ad extensions for products & offers",
                ],
              },
              {
                title: "Meta (Facebook/Instagram)",
                points: [
                  "Full-funnel campaigns: awareness, retargeting & retention",
                  "Dynamic product ads for abandoned carts",
                  "Audience segmentation by purchase behaviour",
                ],
              },
              {
                title: "Shopping & Performance Max",
                points: [
                  "Google Shopping campaign optimisation",
                  "Product feed setup & management",
                  "AI-driven bidding to capture high-value buyers",
                ],
              },
              {
                title: "Landing Pages & CRO",
                points: [
                  "Conversion-focused product & offer pages",
                  "Mobile-optimised checkout CTAs",
                  "Trust badges, reviews & low-friction forms",
                ],
              },
              {
                title: "Tracking & Reporting",
                points: [
                  "Conversion tracking across GA4, Meta, and Shopify",
                  "UTM, call, and event tracking",
                  "Weekly ROI reports with actionable insights",
                ],
              },
              {
                title: "Email & Retargeting (Optional)",
                points: [
                  "Abandoned cart recovery",
                  "Cross-sell & upsell sequences",
                  "Dynamic remarketing for past buyers",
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
                Our PPC Strategy for eCommerce
              </h2>
              <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
                At Seek Marketing Partners, we’re your dedicated eCommerce PPC
                consultant that builds paid ad strategies designed for real
                growth and not just clicks. Every campaign starts with data:
                analysing your store’s traffic, product margins, and buyer
                behaviour to target the audiences most likely to purchase.
              </p>
              <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
                From there, we optimise your funnel end to end, from keyword
                intent and ad copy to landing pages and retargeting, ensuring
                every pound you spend drives measurable ROI.
              </p>
            </div>
            <div>
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <StaticImage
                  src="../images/online-store.webp"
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
            Ready to Scale Your eCommerce Sales?
          </h2>
          <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
            Partner with a dedicated PPC agency for your eCommerce business and
            get data-driven growth through Google Ads, Bing Ads, and Shopify
            PPC.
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
            FAQs About PPC Advertising for eCommerce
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
    seo: wpPage(slug: { eq: "ecommerce-ppc-agency" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
