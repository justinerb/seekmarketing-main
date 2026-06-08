import React, { useState, useEffect } from "react";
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
    className="w-24 h-24 text-blue-500"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

// Fallback-safe Img component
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

const Badge = ({ text }) => (
  <span className="px-3 py-1 text-_0914 md:text-xs font-medium rounded-full bg-blue-50 text-blue-700 border border-blue-200">
    {text}
  </span>
);

export default function LandingEcommercePPCB() {
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(-1);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const { register, handleSubmit, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isError, setIsError] = useState(null);
  const [allowSubmit, setAllowSubmit] = useState(false);

  const FAQList = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const faqs = [
      {
        q: "What does a PPC agency for eCommerce brands actually do?",
        a: "A PPC agency manages paid advertising across search and shopping platforms to drive qualified traffic and measurable sales for your online store.",
      },
      {
        q: "Do you provide Shopify PPC management?",
        a: "Yes. We optimise Shopify product feeds, ad copy, and targeting to improve performance and maximise return on ad spend.",
      },
      {
        q: "How effective is Google Ads for eCommerce websites?",
        a: "When set up and optimised correctly, Google Ads can deliver a steady flow of high-intent shoppers ready to buy.",
      },
      {
        q: "Why should I hire a PPC agency for my eCommerce business instead of running ads myself?",
        a: "Hiring an eCommerce PPC agency gives you access to expert strategy, continuous optimisation, and data-driven insights that save time and increase the profitability of your business.",
      },
      {
        q: "Does your agency also handle Bing Ads for eCommerce brands?",
        a: "Yes. We manage Microsoft Ads campaigns to help clients reach new audiences and diversify traffic beyond Google.",
      },
      {
        q: "How is a specialist paid ads agency for eCommerce different from a general marketing firm?",
        a: "An eCommerce paid ads agency focuses solely on performance using analytics, conversion data, and creative testing to drive direct sales.",
      },
      {
        q: "Can I speak with an eCommerce PPC consultant before committing?",
        a: "Absolutely. You can book a free audit or consultation to discuss your goals and see how our team can help improve your results.",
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
              open ? "rotate-45 text-blue-600" : "rotate-0 text-gray-400"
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
      input_6: "ecommerce-ppc-B",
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
        if (response.data.is_valid) setSubmitted(true);
      })
      .catch((error) => setIsError(error))
      .finally(() => setIsSubmitting(false));
  };

  return (
    <div className="min-h-screen text-gray-900 antialiased">
      {/* Sticky top offer bar */}
      <div className="sticky top-0 z-40 bg-blue-900 text-blue-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2 text-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-blue-500 text-white text-xs">
              Limited
            </span>
            <span>
              Free PPC Audit for eCommerce — Shopify & Google Ads Campaigns{" "}
            </span>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white text-blue-900 font-semibold"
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
              className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
            >
              Free Audit
            </button>
          </div>
        </div>
      </header>

      {/* Intro with image + stats */}
      <section className="bg-blue-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-3xl border border-gray-200 shadow-sm bg-white">
              <div className="grid sm:grid-cols-5">
                <div className="sm:col-span-2 hidden md:block">
                  <StaticImage
                    src="../images/ecom-main-image.webp"
                    alt="Ecommerce ads for t shirt"
                    className="!h-full !w-full !object-cover"
                  />
                </div>

                <div className="sm:col-span-3 p-6">
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                    Maximise Sales. Expert PPC Agency for eCommerce.
                  </h1>
                  <p className="mt-3 text-lg text-slate-700 max-w-2xl">
                    As a trusted PPC agency for eCommerce brands, we create
                    campaigns that drive sales, optimise ad spend, and grow your
                    Shopify store.
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {[
                      { label: "CPC ↓", value: "$0.72" },
                      { label: "Conversion ↑", value: "+62%" },
                      { label: "ROAS (avg)", value: "4.2x" },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="p-3 md:p-4 rounded-2xl bg-blue-100 text-blue-900 text-center"
                      >
                        <div className="text-2xl font-bold">{s.value}</div>
                        <div className="text-xs">{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => setOpen(true)}
                      className="px-5 py-3 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
                    >
                      Get My Free Audit
                    </button>
                    <a
                      href="#compare"
                      className="px-5 py-3 rounded-2xl bg-white border border-blue-200 text-blue-700 font-semibold hover:bg-blue-50"
                    >
                      Why Us?
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mb-4 mt-6">
                    <Badge text="Google & Bing Ads" />
                    <Badge text="Shopify PPC Management" />
                    <Badge text="Transparent Reporting" />
                    <Badge text="Expert eCommerce PPC Consultants" />
                  </div>
                </div>
              </div>
              {/* MOBILE SCREEN ONLY */}
              <div className="sm:col-span-2 block md:hidden">
                <StaticImage
                  src="../images/3-e.webp"
                  alt="Ecommerce ads for t shirt"
                  className="!h-full !w-full !object-cover"
                />
              </div>
              {/* MOBILE SCREEN ONLY END */}
              {/* mini proof strip */}
              <div className="grid grid-cols-3 gap-0">
                <StaticImage
                  src="../images/4-a.webp"
                  alt={`Ecommerce ads image`}
                  objectFit="contain"
                  className="!h-[202px] !w-full"
                />
                <StaticImage
                  src="../images/5-a.webp"
                  alt={`Ecommerce ads image`}
                  objectFit="contain"
                  className="!h-[202px] !w-full"
                />
                <StaticImage
                  src="../images/5-e.webp"
                  alt={`Ecommerce ads image`}
                  objectFit="contain"
                  className="!h-[202px] !w-full"
                />
              </div>
            </div>
          </div>

          {/* Sidebar with audit deliverables */}
          <aside className="space-y-3">
            <div className="p-5 rounded-2xl bg-white border border-gray-200">
              <div className="flex items-center gap-3 mb-3">
                <StaticImage
                  src="../images/1-e.webp"
                  alt="Audit report"
                  objectFit="contain"
                  className="w-14 h-14 rounded-xl"
                />
                <div>
                  <div className="text-sm font-semibold">
                    What You’ll Get in the Free Audit
                  </div>
                  <div className="text-xs text-slate-600">
                    Gain actionable insights to strengthen your strategy,
                    without the hard sell.
                  </div>
                </div>
              </div>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/online-store.webp"
                    objectFit="contain"
                    className="w-10 h-10 rounded-lg"
                    alt="Keywords"
                  />
                  <span>Keyword & geo plan for Shopify & Google Ads</span>
                </li>
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/6-e.webp"
                    objectFit="contain"
                    className="w-10 h-10 rounded-lg object-cover"
                    alt="Expected CPL"
                  />
                  <span>Expected cost per click & conversion rates</span>
                </li>
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/business-promotion.webp"
                    objectFit="contain"
                    className="w-10 h-10 rounded-lg object-cover"
                    alt="Landing Page"
                  />
                  <span>Landing page optimisation insights</span>
                </li>
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/ecommerce-website.webp"
                    objectFit="contain"
                    className="w-10 h-10 rounded-lg object-cover"
                    alt="Retargeting"
                  />
                  <span>Retargeting strategy for abandoned carts</span>
                </li>
              </ul>
              <button
                onClick={() => setOpen(true)}
                className="mt-3 w-full px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold"
              >
                Claim Audit
              </button>
              <div className="p-5 rounded-2xl bg-blue-100 mt-6">
                <h2 className="text-blue-900 text-lg text-center font-bold">
                  Common Questions
                </h2>
                <h3 className="text-blue-900 text-md font-semibold mt-3">
                  Do you handle PPC for Shopify?
                </h3>
                <p className="text-blue-900 text-sm mt-3">
                  Yes, we manage campaigns across Shopify stores for maximised
                  ROI.
                </p>
                <h3 className="text-blue-900 text-md font-semibold mt-3">
                  Can you run Google Ads for eCommerce websites?
                </h3>
                <p className="text-blue-900 text-sm mt-3">
                  Absolutely, including product, search, and remarketing
                  campaigns.
                </p>
                <h3 className="text-blue-900 text-md font-semibold mt-3">
                  Do you also manage Bing Ads?
                </h3>
                <p className="text-blue-900 text-sm mt-3">
                  Yes, we are a full-service agency that handles Bing Ads and
                  optimises performance.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            The Best PPC Services for Your eCommerce Store
          </h2>
          <p className="mt-2 text-blue-100">
            Claim your free audit and get actionable insights into Shopify and
            Google Ads campaigns, keywords, and strategies that drive sales.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-6 px-6 py-3 rounded-2xl bg-white text-blue-700 font-semibold hover:bg-blue-50"
          >
            Claim Free Audit
          </button>
        </div>
      </section>

      {/* Comparison table */}
      <section id="compare" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center">
            Why eCommerce Brands Hire Our PPC Agency
          </h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-blue-50">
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
                    us: "Shopify & Google Ads funnels",
                    them: "Generic PPC",
                  },
                  {
                    f: "Lead Capture",
                    us: "Optimised two-step forms & retargeting",
                    them: "Standard forms",
                  },
                  {
                    f: "Tracking",
                    us: "Full ROAS & conversion attribution",
                    them: "Click only",
                  },
                  {
                    f: "Reporting",
                    us: "Weekly performance insights",
                    them: "Monthly reports",
                  },
                  {
                    f: "Speed",
                    us: "Campaigns live in 7–10 days",
                    them: "4–6 weeks",
                  },
                ].map((row) => (
                  <tr key={row.f}>
                    <td className="p-3 font-medium">{row.f}</td>
                    <td className="p-3 text-slate-800">{row.us}</td>
                    <td className="p-3 text-slate-500">{row.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="bg-blue-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Ads Not Driving Sales? Let’s Fix That.
              </h2>
              <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
                Clicks are useless if they don’t convert. We audit your Shopify,
                Google, and Bing campaigns, identify what’s holding back
                performance, and optimise for higher conversions and better ROI.
              </p>
              <h3 className="text-xl md:text-lg font-bold mt-3">
                Common Issues
              </h3>
              <ul className="mt-3 text-gray-700 max-w-2xl mx-auto list-disc pl-5">
                <li className="pb-3">Low conversion rates</li>
                <li className="pb-3">High cost per click</li>
                <li className="pb-3">Weak ad copy or targeting</li>
                <li className="pb-3">Poor landing page performance</li>
                <li className="pb-3">Missing retargeting or tracking</li>
              </ul>
              <h3 className="text-xl md:text-lg font-bold mt-3">
                Our Approach
              </h3>
              <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
                We restructure campaigns, optimise ads and keywords, and monitor
                results, all focused on growing revenue, not just traffic.
              </p>
            </div>
            <div>
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <StaticImage
                  src="../images/business-promotion.webp"
                  alt="Placeholder"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Want to Grow Your eCommerce Sales with PPC?
          </h2>
          <p className="mt-2 text-blue-100">
            Get a free audit and discover optimised ad campaigns,
            high-converting keywords, and strategies designed to increase
            Shopify store revenue.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-6 px-6 py-3 rounded-2xl bg-white text-blue-700 font-semibold hover:bg-blue-50"
          >
            Claim Free Audit
          </button>
        </div>
      </section>

      {/* FAQs SECTION */}
      <section id="faqs" className="bg-white border-t border-gray-100">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            Frequently Asked Questions
          </h2>
          {/* <p className="mt-3 text-center text-gray-700 max-w-2xl mx-auto">
            Got questions about our eCommerce PPC services? We’ve got answers.
          </p> */}

          <FAQList />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 text-sm flex justify-between">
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

      {/* Slide-over drawer */}
      {open && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute top-0 right-0 h-full w-full sm:w-[420px] bg-white shadow-xl">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="font-semibold">
                Get Your Free eCommerce PPC Audit
              </div>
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
                <p className="text-sm text-gray-600 success-ecommerce-b">
                  {lang.formSuccess}
                </p>
              </div>
            ) : (
              <div className="p-4">
                <p className="text-sm text-slate-700">
                  Insights on Google, Bing, and Meta Ads for your online store.
                </p>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="mt-4 flex flex-col gap-3"
                >
                  <input
                    placeholder="Full Name"
                    className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    {...register("name", { required: true })}
                  />
                  <input
                    placeholder="Store Name"
                    className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    {...register("company", { required: true })}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    {...register("email", { required: true })}
                  />
                  <input
                    type="phone"
                    placeholder="Phone Number (+44 123 456-7890)"
                    className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    {...register("phone", { required: true })}
                  />
                  <textarea
                    rows={4}
                    placeholder="What do you need help with? (eg. Increase ROAS and scale ad spend, Help me get consistent, profitable sales, Audit and restructure my PPC account, etc.)"
                    className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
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
                    className="mt-2 px-4 py-3 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-gray-400"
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
                    No spam—just insights.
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
    seo: wpPage(slug: { eq: "ppc-agency-for-ecommerce" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
