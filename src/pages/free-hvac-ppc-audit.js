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
    className="w-24 h-24 text-emerald-500"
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

export default function HVACDrawerImages() {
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
        q: "How soon will I see results?",
        a: "Most HVAC advertisers start seeing qualified leads within 2-4 weeks of launch. Your campaigns improve month-over-month as data builds and our lead generation services refine keyword targeting and bidding.",
      },
      {
        q: "What’s included in the free PPC audit?",
        a: "Our HVAC marketing agency gives you a complete account audit with keyword and geo insights, CPL ranges, landing page teardown, and a custom retargeting plan.",
      },
      {
        q: "Do you manage both Google and Meta Ads?",
        a: "Yes. We combine high-intent Google Search campaigns with Meta retargeting for full-funnel coverage. Our PPC advertising services ensure every touchpoint, from search to social, drives booked jobs.",
      },
      {
        q: "Can you track calls and form submissions?",
        a: "Absolutely. As a results-driven marketing company, we set up end-to-end tracking for every call, form, and booked job so you can see exactly which keywords and ads are performing.",
      },
      {
        q: "Do you work with small or local HVAC companies?",
        a: "Yes, whether you’re running a single-city service or a multi-location HVAC operation, our campaigns scale with your goals. Each account gets the same data-driven process, reporting, and optimisation that define the best PPC services for HVAC companies.",
      },
      {
        q: "Is there any commitment after the audit?",
        a: "No. The pay-per-click audit is 100% free and obligation-free. We’ll give you insights you can use immediately – whether you choose to work with us or not.",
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
      input_6: "hvac-ppc-B",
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
      <div className="sticky top-0 z-40 bg-emerald-900 text-emerald-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2 text-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-emerald-500 text-white text-xs">
              Limited
            </span>
            <span>Free HVAC PPC Audit — 7 slots left this month</span>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white text-emerald-900 font-semibold"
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
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
            >
              Free Audit
            </button>
          </div>
        </div>
      </header>

      {/* Intro with image + stats */}
      <section className="bg-emerald-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-3xl border border-gray-200 shadow-sm bg-white">
              <div className="grid grid-cols-1 md:grid-cols-5">
                <div className="col-span-2 order-last md:order-first">
                  <StaticImage
                    src="../images/hvac-ppc-that-fills-your-schedule.webp"
                    alt="Placeholder"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="sm:col-span-3 p-6">
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                    PPC for HVAC Businesses. More Bookings. Less Wasted Spend.
                  </h1>
                  <p className="mt-3 text-lg text-slate-700 max-w-2xl">
                    We build PPC funnels for HVAC businesses that turn
                    high-intent searches – like “AC repair,” “heating install,”
                    and “furnace maintenance” – into calls, booked services, and
                    installations.
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {[
                      { label: "Avg. CPL (from)", value: "$28" },
                      { label: "Booked Jobs ↑", value: "+72%" },
                      { label: "ROAS (90d)", value: "4.3x" },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="p-4 text-center rounded-2xl bg-emerald-100 text-emerald-900 text-center"
                      >
                        <div className="text-2xl font-bold">{s.value}</div>
                        <div className="text-xs">{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => setOpen(true)}
                      className="px-5 py-3 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
                    >
                      Get My Free Audit
                    </button>
                    <a
                      href="#compare"
                      className="px-5 py-3 rounded-2xl bg-white border border-emerald-200 text-emerald-700 font-semibold hover:bg-emerald-50"
                    >
                      Why Us?
                    </a>
                  </div>
                </div>
              </div>
              {/* mini proof strip */}
              <div className="grid grid-cols-3 gap-0 border-t border-gray-200">
                <StaticImage
                  src="../images/hvac-work-procedure.webp"
                  alt="Ready to Book"
                  className="w-full h-full object-cover"
                />
                <StaticImage
                  src="../images/hvac-tools.webp"
                  alt="Ready to Book"
                  className="w-full h-full object-cover"
                />
                <StaticImage
                  src="../images/why-hvac-companies-choose-our-ppc.webp"
                  alt="Ready to Book"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Sidebar with audit deliverables */}
          <aside className="space-y-3">
            <div className="p-5 rounded-2xl bg-white border border-gray-200">
              <div className="flex items-center gap-3 mb-3">
                {/*<Img src="https://images.unsplash.com/photo-1525182008055-f88b95ff7980?q=80&w=400&auto=format&fit=crop" alt="Audit report" className="w-14 h-14 rounded-xl object-cover" />*/}
                <div>
                  <div className="text-sm font-semibold">
                    What You’ll Get in the Audit
                  </div>
                  <div className="text-xs text-slate-600">
                    Practical, no-fluff recommendations to uncover what’s
                    missing in your current campaigns.
                  </div>
                </div>
              </div>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/ready-to-win-more-hvac-jobs.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Keywords"
                  />
                  <span>
                    <strong>Keyword & geo plan:</strong> Get a clear strategy to
                    dominate your service areas with targeted PPC{" "}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/hvac-world-labor-day.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Keywords"
                  />
                  <span>
                    <strong>Expected CPL ranges:</strong> See what realistic
                    cost-per-lead benchmarks look like for your region and
                    service mix.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/hvac-tools.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Keywords"
                  />
                  <span>
                    <strong>Landing page teardown:</strong> We’ll review your
                    pages and recommend fast, high-impact conversion fixes.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <StaticImage
                    src="../images/hvac-work-procedure.webp"
                    className="min-w-10 w-10 min-h-10 h-10 rounded-lg object-cover"
                    alt="Keywords"
                  />
                  <span>
                    <strong>Retargeting map:</strong> Learn how social media
                    marketing can support your campaigns to re-engage missed
                    leads.
                  </span>
                </li>
              </ul>
              <button
                onClick={() => setOpen(true)}
                className="mt-3 w-full px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold"
              >
                Claim Audit
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* Comparison table */}
      <section id="compare" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center">
            Why HVAC Companies Choose Us
          </h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-emerald-50">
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
                    us: "HVAC-specific PPC funnels",
                    them: "Generic home services",
                  },
                  {
                    f: "Lead Capture",
                    us: "Phone-first & two-step forms",
                    them: "Generic forms",
                  },
                  {
                    f: "Tracking",
                    us: "Call + form attribution",
                    them: "Clicks only",
                  },
                  {
                    f: "Reporting",
                    us: "Weekly CPL & bookings",
                    them: "Monthly traffic reports",
                  },
                  { f: "Speed", us: "Launch in 7–10 days", them: "4–6 weeks" },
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
      <section className="bg-emerald-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-start md:items-center">
            <div>
              <h2 className="text-3xl font-bold text-center">
                From the First Click to a Fully Booked Job
              </h2>
              <div className="mt-10 relative max-w-3xl mx-auto">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-emerald-300" />
                {[
                  {
                    t: "Target high-intent keywords",
                    d: "Own searches like “AC repair near me” or “furnace install quote” with data-backed targeting.",
                  },
                  {
                    t: "Convert with call-first CTAs & two-step forms",
                    d: "We design lead flows that maximise conversions and track every call and form back to the ad and keyword.",
                  },
                  {
                    t: "Retarget to stay top-of-mind",
                    d: "Our social media marketing for HVAC companies keeps your brand visible with seasonal promos, reviews, and limited offers.",
                  },
                  {
                    t: "Report & optimise weekly",
                    d: "We fine-tune your advertising strategy, eliminate waste, and scale winning campaigns for more booked jobs every month.",
                  },
                ].map((s, i) => (
                  <div key={s.t} className="relative pl-12 pb-10">
                    <div className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-600" />
                    <div>
                      <div className="text-lg font-semibold">
                        {i + 1}. {s.t}
                      </div>
                      <p className="text-sm text-slate-700">{s.d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <button
                  onClick={() => setOpen(true)}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
                >
                  Start My Audit
                </button>
              </div>
            </div>
            <div>
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <StaticImage
                  src="../images/hvac-work-procedure.webp"
                  alt="Placeholder"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* PPC Audit */}
          <div className="pt-16 grid md:grid-cols-2 gap-10 items-start md:items-center">
            <div className="order-last md:order-first">
              <div className="rounded-3xl border border-gray-200 bg-white shadow p-6">
                <StaticImage
                  src="../images/why-hvac-companies-choose-our-ppc.webp"
                  alt="Placeholder"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Who Our PPC Audit Is For
              </h2>
              <p className="mt-3 text-left text-gray-700 mx-auto">
                Not every business needs another agency, but if you’re an HVAC
                company that relies on booked jobs, this audit is built for you.
              </p>
              <ul className="list-disc ml-5 py-6 space-y-6">
                <li>
                  You’re running Google Ads but not getting enough calls or
                  service bookings
                </li>
                <li>
                  Your campaigns waste budget on broad or low-intent keywords
                </li>
                <li>
                  You want a strategy built for your busy and seasonal schedule
                </li>
                <li>
                  You’ve tried generic agencies that don’t understand heating
                  and cooling markets
                </li>
                <li>
                  You want full visibility – call tracking, CPL reporting, and
                  data-backed next steps
                </li>
              </ul>
              <p className="mt-3 text-left text-gray-700 mx-auto">
                This audit is for HVAC business owners ready to turn ad spend
                into predictable, booked jobs without the fluff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Ready to Book More HVAC Jobs?
          </h2>
          <p className="mt-2 text-emerald-100">
            We’ll share your keyword plan, expected CPLs, and quick wins for
            your area, showing how our pay-per-click service can turn ad clicks
            into real revenue.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-6 px-6 py-3 rounded-2xl bg-white text-emerald-700 font-semibold hover:bg-emerald-50"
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

      {/* Slide-over drawer */}
      {open && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute top-0 right-0 h-full w-full sm:w-[420px] bg-white shadow-xl">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="font-semibold">Get a Free HVAC PPC Audit</div>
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
                <p className="text-sm text-gray-600 success-hvac-b">
                  {lang.formSuccess}
                </p>
              </div>
            ) : (
              <div className="p-4">
                <p className="text-sm text-slate-700">
                  We’ll review demand, expected CPLs, and landing page
                  opportunities for your service area.
                </p>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="mt-4 flex flex-col gap-3"
                >
                  <input
                    placeholder="Full Name"
                    className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                    {...register("name", { required: true })}
                  />
                  <input
                    placeholder="Company"
                    className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                    {...register("company", { required: true })}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                    {...register("email", { required: true })}
                  />
                  <input
                    type="phone"
                    placeholder="Phone Number (+44 123 456-7890)"
                    className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                    {...register("phone", { required: true })}
                  />
                  <textarea
                    rows={4}
                    placeholder="What do you need help with? (e.g., AC repair leads, furnace installs)"
                    className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-300"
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
                    className="mt-2 px-4 py-3 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:bg-gray-400"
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
    seo: wpPage(slug: { eq: "free-hvac-ppc-audit" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
