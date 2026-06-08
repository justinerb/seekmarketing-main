import React from "react";
import { Link } from "gatsby";
import Layout from "../../../components/Layout";

import HeroSection from "../../../components/Services/SEOServices/HeroSection";
import ChallengesSection from "../../../components/Services/SEOServices/ChallengesSection";
import BenefitsSection from "../../../components/Services/SEOServices/BenefitsSection";
import ApproachSection from "../../../components/Services/SEOServices/ApproachSection";
import ExploreMoreSection from "../../../components/Services/SEOServices/ExploreMoreSection";
import WhyChooseSection from "../../../components/Services/SEOServices/WhyChooseSection";
import ReadyToBoost from "../../../components/Services/SEOServices/ReadyToBoost";

import InfinityList from "../../../components/InfinityList";

import Faqs from "../../../components/Faqs";

import { graphql } from "gatsby";
import SEO from "../../../components/SEO/SEO";
import { Breadcrumb } from "../../../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const healthcareSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Healthcare SEO Services That Bring You More Patients"
        Content="Clinics often fall behind in search results, which leads to fewer patient enquiries and more revenue going to competitors. Seek Marketing Partners fixes this problem with healthcare SEO services that improve visibility, strengthen trust, and support compliant communication. We focus on local searches, clear content, and technical performance so patients find you first and book with confidence."
        CTA={{ Text: "Get a SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Healthcare & Medical SEO Marketing Matters"}
        htmlContent={(
          <>
            <p className="text-left">
              Patients search for symptoms, treatment options, and nearby clinics on their phones as soon as they feel discomfort or worry. These early searches shape their decisions long before they contact a provider. If your clinic is not visible, competitors will gain patients and revenue.
            </p>
            <p className="text-left">
              Strong healthcare search engine optimisation places your clinic where these decisions happen. It improves visibility, enquiry quality, and patient confidence by giving clear, accurate, and reassuring information at the right time. Healthcare sits in a YMYL category, so trust signals are essential. Patients look for safe language, clear authorship, and simple next steps.
            </p>
            <p className="text-left">
              Good healthcare SEO also improves long-term visibility by keeping your content compliant, accessible, and ready for future search and AI changes.
            </p>
          </>
        )}
        Image="healthcareSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"The Results You Can Expect From Healthcare SEO"}
        htmlContent={(
          <>
            <p className="text-left">
              Healthcare SEO gives clinics stronger visibility in the searches that influence patient decisions. You can expect more qualified enquiries because patients find clear answers that match their symptoms and needs.
            </p>
            <p className="text-left">
              Local rankings improve, which helps you reach people who are ready to book appointments. Better content and clear trust signals increase confidence, so more users choose your clinic over competitors.
            </p>
            <p className="text-left">
              Improved site speed and mobile performance reduce drop-offs and support smoother booking journeys. You also gain long-term stability because strong organic performance reduces reliance on paid channels. The overall result is a clearer flow of patient enquiries, stronger trust, and predictable growth that continues to build over time.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get a SEO Consultation
                </button>
              </Link>
            </div>
          </>
        )}
        Image="healthcareSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to Healthcare SEO"}
        subHeader={[
          "Healthcare SEO only works when it is guided by data, built around patient behaviour, and supported by content that people trust. Many clinics struggle because they rank below competitors, their content lacks clarity, or their local signals are weak. Our approach fixes these issues with a simple and structured plan.",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website and Local Audit",
            content:
              "We review your site, local listings, speed, tracking, content accuracy, and trust signals to find what limits patient enquiries.",
          },
          {
            cardNumber: "2",
            cardTitle: "Data-Led Strategy for Patient Behaviour",
            content:
              "We study how patients search for symptoms, treatments, and providers. This shapes a plan that targets real intent and local demand.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Improvements",
            content:
              "We fix crawl issues, slow pages, weak internal linking, and any technical faults that reduce visibility or harm patient experience.",
          },
          {
            cardNumber: "4",
            cardTitle: "Clear and Accurate Healthcare Content",
            content:
              "We create or refine content that answers patient questions, explains treatments safely, and supports the trust requirements of a YMYL field.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Refinement and Tracking",
            content:
              "We monitor rankings, bookings, calls, and engagement. Every update is based on data so your visibility and patient flow improve over time without wasted effort.",
          },
        ]}
        CTACard={{
          content: "Ready to increase patient enquiries through stronger search visibility? Share your goals and we will build a plan that supports your clear and steady growth.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Our Full Healthcare SEO Services "}
        subHeader={
          "Our full healthcare SEO services improve visibility, strengthen trust, and increase patient enquiries. We focus on accurate content, strong local signals, technical performance, and clear data. Everything is built to help your clinic attract motivated patients and grow with reliable, measurable results."
        }
        Cards={[
          {
            title: "Off-Page SEO",
            content:
              "Off-page SEO strengthens your clinic’s reputation and trust. Quality links, strong citations, and positive signals help search engines view your clinic as reliable. This improves rankings, increases patient confidence, and brings more visibility in competitive treatment searches.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO",
            content:
              "Organic SEO improves long-term visibility in the searches patients make before choosing a provider. Better rankings bring more qualified enquiries without rising ad costs. Clear content and strong user signals help patients feel confident and choose your clinic first.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Global SEO",
            content:
              "Global SEO helps healthcare brands reach international audiences with accurate, compliant information. Clear language, structured content, and regional targeting improve visibility across borders. This supports global patient acquisition and strengthens your presence in competitive international healthcare markets.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/global-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Healthcare Content Writing",
            content:
              "Healthcare content writing gives patients accurate, safe, and easy-to-understand information. Clear explanations and trusted sources improve engagement and support YMYL standards. Good content boosts visibility, builds confidence, and guides users toward booking with your clinic.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "On-Page SEO",
            content:
              "On-page SEO improves how search engines and patients understand your services. Clean structure, clear language, and strong signals increase visibility and engagement. Better relevance leads to more patient enquiries and stronger treatment page performance.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Technical SEO",
            content:
              "Technical SEO fixes issues that block visibility and frustrate patients. Faster pages, clean code, and proper indexing improve search performance. A smoother site increases trust and supports higher conversions for key treatments.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Local SEO",
            content:
              "Local SEO helps clinics appear in nearby searches when patients look for quick care or local specialists. Strong profiles, accurate listings, and focused pages bring more calls, bookings, and walk-in enquiries from your area.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Mobile SEO Services",
            content:
              "Mobile SEO improves how patients experience your site on their phones. Faster load times, easy navigation, and clear content reduce drop-offs. Since most symptom and provider searches are mobile, strong mobile performance directly increases patient enquiries.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"What Makes Seek Marketing Partners Different?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners works with a simple goal. Fix the problems that limit your growth and prove the impact with data you can trust. As a trusted healthcare SEO agency, we avoid vague claims and generic tactics. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              We focus on the parts of medical SEO marketing that moves revenue, improve enquiry quality, and remove wasted effort. Every decision is supported by analytics, user behaviour, and clear evidence. You always see how our work links to visibility, leads, and real outcomes. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              We act like troubleshooters, not box tickers. We explain issues in plain language, build a plan that fits your market, and refine it based on results. You get reliable support, transparent reporting, and a partner that treats your growth as the priority, not an afterthought. 
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Speak to a Healthcare SEO Expert"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If your organisation is invisible where patients search, it is time to fix that. Talk to our team about healthcare SEO, find the quick wins, and plan the fastest route to better patient enquiries.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get a SEO Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"web-dev-perfopt.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "Why should my healthcare practice invest in SEO?",
            answer: "Healthcare SEO services help your practice rank higher on Google, build patient trust, and drive more appointment-ready traffic to your site.",
          },
          {
            question: "How long does it take to see results?",
            answer: "Most practices see early improvements in 3–4 months, with stronger, sustained growth by month 6 and beyond.",
          },
          {
            question: "What makes SEO different for healthcare providers?",
            answer: "Healthcare search engine optimisation requires strict compliance, medically accurate content, and trust-building strategies that speak to patient intent and safety.",
          },
          {
            question: "How can SEO help me attract patients to my medical practice?",
            answer: "By ranking your services for high-intent keywords like “private GP near me” or “dermatologist London”—right when patients are ready to book.",
          },
        ]}
      />
    </Layout>
  );
};

export default healthcareSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "healthcare-seo" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
    allFile(filter: { sourceInstanceName: { eq: "images" } }) {
      nodes {
        relativePath
        name
        childImageSharp {
          gatsbyImageData(layout: CONSTRAINED, placeholder: BLURRED)
        }
      }
    }
  }
`;
