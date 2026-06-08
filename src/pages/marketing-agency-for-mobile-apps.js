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
        q: "What does a mobile apps marketing agency do?",
        a: "A marketing agency helps you promote your app across paid channels like Google and Bing. The goal is to drive installs, engagement, and long-term user growth through data-led ad strategies.",
      },
      {
        q: "How can a marketing agency help in app user acquisition?",
        a: "We are focused on finding and converting high-quality users by optimising campaigns to attract people who are most likely to download, subscribe, or purchase within your app.",
      },
      {
        q: "What are the benefits of working with a specialist agency for Google App Campaigns?",
        a: "This type of agency manages all placements within Google’s network, from Search and YouTube to the Play Store. They ensure your ads reach users actively looking for apps like yours.",
      },
      {
        q: "How do agencies improve app install campaign performance?",
        a: "An expert agency tests creative, targeting, and bids to increase installs while lowering cost per acquisition. Their insights help scale campaigns efficiently as your user base grows.",
      },
      {
        q: "When should I hire a PPC agency for my mobile app?",
        a: "You should hire a PPC agency when you’re ready to scale beyond organic traffic. Paid campaigns can accelerate installs, re-engagement, and in-app purchases with measurable ROI.",
      },
      {
        q: "What do app advertising services typically include?",
        a: "These services cover strategy, ad creation, audience targeting, and continuous optimisation across multiple platforms, helping your app stand out and grow faster.",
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
      input_6: "mobile-app-ppc-B",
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
              Free PPC Audit for Mobile Apps — Google App Campaigns & User
              Acquisition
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
                    src="../images/mobile-main-image.webp"
                    alt="Ecommerce ads for t shirt"
                    objectFit="contain"
                    className="!h-full !w-full"
                  />
                </div>
                <div className="sm:col-span-3 p-6">
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                    Boost Installs. Specialist Marketing Agency for Mobile Apps.
                  </h1>
                  <p className="mt-3 text-lg text-slate-700 max-w-2xl">
                    You build great apps. We fuel its growth. As an expert
                    marketing agency for mobile apps, we combine data,
                    creativity, and machine learning to scale installs, reduce
                    wasted spend, and deliver users who stick.
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {[
                      { label: "Avg. CPI (from)", value: "$0.58" },
                      { label: "Installs ↑", value: "+120%" },
                      { label: "ROAS (90d)", value: "4.1x" },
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
                    <Badge text="Google & App Store Ads" />
                    <Badge text="User Acquisition Strategy" />
                    <Badge text="Transparent Reporting" />
                    <Badge text="Expert PPC Consultants" />
                  </div>
                </div>
              </div>
              {/* MOBILE SCREEN ONLY */}
              <div className="sm:col-span-2 block md:hidden px-5">
                <StaticImage
                  src="../images/mobile-app.webp"
                  alt="Ecommerce ads for t shirt"
                  objectFit="contain"
                  className="!h-full !w-full"
                />
              </div>
              {/* MOBILE SCREEN ONLY END */}
              {/* mini proof strip */}
              <div className="grid grid-cols-3 gap-0">
                <StaticImage
                  src="../images/social-media.webp"
                  alt={`Ecommerce ads image`}
                  objectFit="contain"
                  className="!h-[254px] !w-full"
                />
                <StaticImage
                  src="../images/target-audience.webp"
                  alt={`Ecommerce ads image`}
                  objectFit="contain"
                  className="!h-[254px] !w-full"
                />
                <StaticImage
                  src="../images/paid-articles.webp"
                  alt={`Ecommerce ads image`}
                  objectFit="contain"
                  className="!h-[254px] !w-full"
                />
              </div>
            </div>
          </div>

          {/* Sidebar with audit deliverables */}
          <aside className="space-y-3">
            <div className="p-5 rounded-2xl bg-white border border-gray-200">
              <div className="flex items-center gap-3 mb-3">
                <StaticImage
                  src="../images/user-attraction.webp"
                  alt="Audit report"
                  objectFit="contain"
                  className="w-14 h-14 rounded-xl"
                />
                <div>
                  <div className="text-sm font-semibold">
                    What You’ll Get in Your Free Audit
                  </div>
                  <div className="text-xs text-slate-600">
                    This isn’t a vague summary. We’ll give you actionable,
                    testable insights. No fluff.
                  </div>
                </div>
              </div>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/target-audience.webp"
                    objectFit="contain"
                    className="w-10 h-10 rounded-lg"
                    alt="Keywords"
                  />
                  <span>
                    Geo & audience targeting plan tailored for your app store(s)
                    + Google App campaigns
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/web-ads.webp"
                    objectFit="contain"
                    className="w-10 h-10 rounded-lg object-cover"
                    alt="Expected CPL"
                  />
                  <span>
                    Expected CPI & conversion benchmarks (based on your niche &
                    region)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/paid-articles.webp"
                    objectFit="contain"
                    className="w-10 h-10 rounded-lg object-cover"
                    alt="Landing Page"
                  />
                  <span>
                    Creative & copy suggestions to lift install rates & reduce
                    drop-offs
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/payment-method.webp"
                    objectFit="contain"
                    className="w-10 h-10 rounded-lg object-cover"
                    alt="Retargeting"
                  />
                  <span>
                    ROI levers & retention strategy – how to get users who don’t
                    just install but stay active
                  </span>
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
                  Can you manage campaigns for mobile apps only?
                </h3>
                <p className="text-blue-900 text-sm mt-3">
                  Yes. Our agency specialises in app user acquisition, which
                  means all campaign work, creative, tracking, and optimisation
                  are built around mobile apps.
                </p>
                <h3 className="text-blue-900 text-md font-semibold mt-3">
                  Does your agency run Google App Campaigns?
                </h3>
                <p className="text-blue-900 text-sm mt-3">
                  Absolutely. We architect, launch, and refine Google App
                  Campaigns so you get installs that matter, not just clicks.
                </p>
                <h3 className="text-blue-900 text-md font-semibold mt-3">
                  Do you also manage multi-channel acquisition?
                </h3>
                <p className="text-blue-900 text-sm mt-3">
                  Yes. Beyond Google, we run app advertising services
                  specifically on Google and Bing to diversify and maximise
                  growth.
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
            Boost Installs with Expert PPC Management for Mobile Apps
          </h2>
          <p className="mt-2 text-blue-100">
            Get a free audit of your Google and Bing App campaigns to uncover
            new growth opportunities.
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
            Why Brands Hire Our PPC Agency for Their Mobile Apps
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
                    us: "App install & retention funnels",
                    them: "Generic PPC",
                  },
                  {
                    f: "Lead Capture",
                    us: "Optimised in-app and landing flows",
                    them: "Standard sign-ups",
                  },
                  {
                    f: "Tracking",
                    us: "Full CPI, CPA, and ROAS attribution",
                    them: "Click only",
                  },
                  {
                    f: "Reporting",
                    us: "Weekly growth insights",
                    them: "Monthly summaries",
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
                Campaign Audience Targeting
              </h2>
              <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
                At Seek Marketing Partners, we design audience strategies that
                connect your brand with the shoppers most likely to buy. Using
                real-time data and platform insights, our team builds segmented
                campaigns across Google and Bing – optimising every ad for
                intent, behaviour, and value.
              </p>
              <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
                We combine first-party data, remarketing, and lookalike
                targeting to engage new users while reactivating past visitors.
                By refining targeting through smart bidding and machine
                learning, we ensure your ad spend goes further, driving
                consistent, profitable growth across every channel.
              </p>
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

      {/* CTA Section */}
      <section className="bg-blue-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            The PPC Partner for App Growth and User Acquisition
          </h2>
          <p className="mt-2 text-blue-100">
            Request your free audit today and discover how smarter targeting and
            bidding can increase installs and in-app conversions.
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
                Get Your Free Mobile App PPC Audit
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
                <p className="text-sm text-gray-600 success-mobileapp-b">
                  {lang.formSuccess}
                </p>
              </div>
            ) : (
              <div className="p-4">
                <p className="text-sm text-slate-700">
                  Insights on Google, Bing, and Meta Ads for your Apps.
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
                    placeholder="App Name"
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
                    placeholder="What do you need help with? (eg. Help me reduce costs and scale efficiently, Boost app installs and visibility, Help me plan my app growth strategy, etc.)"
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
    seo: wpPage(slug: { eq: "marketing-agency-for-mobile-apps" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
