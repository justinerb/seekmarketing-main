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

const globalSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Global SEO Services for Scalable International Growth"
        Content="If you’re expanding into new markets or already operating internationally, your website should do more than simply appear in search results. Our global SEO services are designed to improve visibility, attract high-intent traffic, and drive conversions across multiple regions and languages."
        CTA={{ Text: "Schedule a Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Global SEO Gets Complicated Fast"}
        htmlContent={(
          <>
            <p className="text-left">
              Global growth often stalls in search because the details matter. The wrong URL structure can dilute authority, language variants can compete against each other, and direct translations can miss how people actually search in each market. 
            </p>
            <p className="text-left">
              Even when you publish more pages, the correct regional or language version may not be served to the intended audience, which means impressions rise while enquiries stay flat. And that’s where global SEO services can help.
            </p>
          </>
        )}
        Image="globalSEO04.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"The Competitive Edge You Gain in International Search"}
        htmlContent={(
          <>
            <p className="text-left">
              When global SEO is executed correctly, scaling becomes more predictable. Search engines clearly understand which pages serve each market, users land on content aligned with their language and intent, and performance can be measured by country, not as one blended average.
            </p>
            <p className="text-left">
              It’s not just about increasing traffic; it’s about improving relevance, attracting higher-quality leads, and building a sustainable growth path in the markets that matter most. 
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Schedule a Consultation
                </button>
              </Link>
            </div>
          </>
        )}
        Image="whiteLabelPPC1.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach International SEO"}
        subHeader={[
          "At Seek Marketing Partners, we treat international search as a structured system - aligning research, technical setup, content, authority, and reporting to your commercial priorities.",
          "Here’s what our international SEO process looks like:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We assess current performance, technical readiness, and identify the markets and languages most likely to generate commercial return.",
          },
          {
            cardNumber: "2",
            cardTitle: "International Site Structure",
            content:
              "We recommend the most appropriate architecture based on scalability, governance, and long-term growth.",
          },
          {
            cardNumber: "3",
            cardTitle: "Keyword Research",
            content:
              "We build intent-led keyword strategies for each market, ensuring content aligns with how users actually search locally.",
          },
          {
            cardNumber: "4",
            cardTitle: "International Technical SEO",
            content:
              "We implement and validate technical signals, such as geo-targeting and canonicalisation, to ensure the correct version ranks in the correct market.",
          },
          {
            cardNumber: "5",
            cardTitle: "Performance & Analytics Reporting",
            content:
              "We track performance by country and language, refining priorities so improvements compound rather than fragment.",
          },
        ]}
        CTACard={{
          content: "We also ensure your site remains fast, crawlable, and conversion-ready - because visibility without action delivers limited commercial value.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Our Global SEO Services"}
        subHeader={
          "Our global SEO services focus on executing and scaling international visibility across markets - with practical, measurable implementation."
        }
        Cards={[
          {
            title: "International Technical SEO",
            content:
              "We configure site architecture, indexation, and regional targeting signals to reduce duplication and improve market alignment.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page Optimisation",
            content:
              "We refine titles, headings, internal linking, and localisation quality so each country’s pages are positioned clearly for both search engines and users.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Global Authority Building",
            content:
              "We strengthen domain authority through regionally relevant link acquisition and brand mentions that support visibility beyond your primary market.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Creation",
            content:
              "We create and optimise content aligned to each market’s language nuances, buyer expectations, and decision criteria - built to earn trust and action.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Conversion Rate Optimisation",
            content:
              "We refine structure, messaging, and user journeys so improved visibility converts into qualified enquiries and measurable growth.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Performance Reporting",
            content:
              "We measure visibility, traffic quality, and conversions by country and language - connecting activity directly to commercial outcomes.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
        ]}
        CTA={{
          ctaText2: "Schedule a Consultation",
        }}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your International SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Choosing an international SEO agency is not just about technical execution; it’s about bringing structure and control to complex growth. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              At Seek Marketing Partners, we focus on clarity, prioritisation, and measurable progress. That means identifying the right markets, aligning localisation with conversion goals, and implementing technical foundations that scale without creating risk. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              If you’re looking for worldwide SEO services that stay accountable to commercial outcomes, without hiding behind jargon, our approach is built for you.
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Win in New Markets?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Let’s build a global SEO strategy that’s clean, scalable, and designed to drive revenue - market by market.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Schedule a Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"whiteLabelPPC2.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What are global SEO services?",
            answer: "Global SEO services focus on improving visibility across multiple countries and/or languages by aligning site structure, localisation, technical setup, and market-level performance tracking.",
          },
          {
            question: "Is global SEO the same as international SEO services?",
            answer: "They’re closely related. “International SEO services” typically focus on country and language targeting, while “global SEO” often describes the broader strategy of scaling visibility across multiple markets.",
          },
          {
            question: "Do we need a different domain for each country?",
            answer: "Not necessarily. Some businesses use country-specific domains, while others use subdirectories or subdomains to consolidate authority. The right approach depends on goals, resources, and long-term scalability.",
          },
          {
            question: "What is hreflang, and when do we need it?",
            answer: "Hreflang is a technical signal that helps search engines understand which language or regional version of a page should be shown to users. It’s commonly used in multi-language or multi-region setups to reduce duplication and mis-targeting.",
          },
          {
            question: "Can we just translate our existing pages?",
            answer: "Translation alone often underperforms. Effective international SEO typically requires localisation - aligning keywords, messaging, and content structure to how users search in each market.",
          },
          {
            question: "How long does international SEO take to show results?",
            answer: "Timelines vary depending on competition, technical readiness, and the number of markets involved. Sustainable performance improvements typically build progressively rather than appearing overnight.",
          },
          {
            question: "How do you measure success across markets?",
            answer: "We track visibility, traffic quality, and conversions by country or language - ensuring performance is measured at market level, not blended into a single global average.",
          },
        ]}
      />
    </Layout>
  );
};

export default globalSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "global-seo" }) {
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
