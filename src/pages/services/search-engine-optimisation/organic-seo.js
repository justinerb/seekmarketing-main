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

const organicSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Boosts Your Website’s ROI with Our Organic SEO Services"
        Content="If your growth relies too heavily on paid ads, you may be vulnerable to rising costs, algorithm changes, or budget constraints. At SMP, our organic SEO services help turn your website into a consistent, compounding channel for qualified traffic and measurable enquiries."
        CTA={{ Text: "Schedule a Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Organic SEO Isn’t Delivering the ROI You Expected"}
        htmlContent={(
          <>
            <p className="text-left">
              Most websites don’t underperform because they “need more content” or “more keywords”. They struggle because the foundation is unclear: the wrong pages targeting the wrong intent, technical issues limiting visibility, and content that attracts visits but doesn’t drive action. 
            </p>
            <p className="text-left">
              The result is familiar – traffic plateaus, leads feel inconsistent, and paid spend becomes the primary driver because it appears more predictable.
            </p>
          </>
        )}
        Image="whiteLabelPPC2.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"What You Gain from Organic SEO Done Right"}
        htmlContent={(
          <>
            <p className="text-left">
              When organic SEO is properly executed, your website becomes more than a brochure – it becomes a long-term growth asset. Organic visibility strengthens brand trust, reduces reliance on paid media, and creates a steady flow of people actively searching for what you offer.
            </p>
            <p className="text-left">
              As an experienced agency, we already know that organic SEO can generate strong ROI and deliver long-lasting results once rankings are secured, and that’s the outcome we build towards – sustainably and strategically. 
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
        Image="onPageSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach Organic Search Engine Optimisation"}
        subHeader={[
          "Our team runs an ROI-led plan that connects technical performance, content strategy, and authority building to measurable business outcomes.",
          "Here’s what that looks like:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Audit and Prioritise",
            content:
              "Our team runs an ROI-led plan that connects technical performance, content strategy, and authority building to measurable business outcomes.",
          },
          {
            cardNumber: "2",
            cardTitle: "Build Keyword and Intent Strategy",
            content:
              "We identify what’s limiting performance and map fixes to impact – starting with the actions most likely to improve return efficiently.",
          },
          {
            cardNumber: "3",
            cardTitle: "Fix Technical Barriers",
            content:
              "We target terms aligned with buyer intent, not just traffic volume, and match each keyword theme to the right page type.",
          },
          {
            cardNumber: "4",
            cardTitle: "Create and Optimise Content that Earns Clicks",
            content:
              "We develop helpful, search-aligned content and refine existing pages to capture demand and support enquiry growth.",
          },
          {
            cardNumber: "5",
            cardTitle: "Strengthen Authority and Measure What Matters",
            content:
              "We build credible authority signals, track performance improvements, and report results clearly – so you always understand what’s improving and why.",
          },
        ]}
        CTACard={{
          content: "Let’s talk about how our SEO services can grow your organic traffic and support measurable business outcomes.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"What You Get from Our Organic SEO Services"}
        subHeader={
          "Our organic SEO services are built as a complete system, so each improvement strengthens overall performance. Here’s what our services include:"
        }
        Cards={[
          {
            title: "SEO Auditing",
            content:
              "Comprehensive audit of technical health, content gaps, and competitor landscape, followed by a prioritised roadmap aligned with measurable business impact.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "Improve crawlability, indexing, and performance so search engines can access your pages efficiently and users benefit from a faster, more reliable experience.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Keyword Research",
            content:
              "Identify buyer-intent keywords, map them to the right pages, and build a content plan aligned with real search demand.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "Optimise titles, headings, internal linking, and content structure so each page clearly aligns with search intent and improves engagement potential.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Content Creation",
            content:
              "Develop helpful landing pages and SEO content that answer key questions, demonstrate expertise, and support enquiry growth.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "Strengthen authority through ethical link earning, digital PR, and brand visibility, supporting improved trust and search performance.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Local SEO",
            content:
              "Improve local visibility through accurate listings, location-focused pages, and review optimisation to support stronger regional discoverability.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Tracking & Reporting",
            content:
              "Monthly reporting that connects rankings and traffic to measurable performance outcomes, with a clear action plan for continuous improvement.",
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
        Header={"Why Work with Our Organic SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Choosing the right organic SEO specialists isn’t about who promises the fastest results; it’s about who can build sustainable growth with a clear plan, transparent communication, and accountability to measurable performance. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              At Seek Marketing Partners, we prioritise actions that drive meaningful business impact, communicate clearly, and move campaigns forward with a structured roadmap - so your SEO strategy is disciplined, not uncertain. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              If you want to speak to an organic SEO expert who provides direct answers and a practical plan, we’re ready. 
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Schedule a Consultation
              </button>
            </Link>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Grow Your ROI from Organic SEO?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Let’s turn your website into a consistent source of qualified traffic and enquiries, while reducing reliance on rising paid media costs to hit your targets.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Schedule a Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"whiteLabelPPC1.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What are organic SEO services?",
            answer: "Organic SEO services focus on improving visibility in unpaid search results through a combination of content development, technical optimisation, and authority building, often supported by strategic link acquisition.",
          },
          {
            question: "What does “organic search engine optimisation services” mean?",
            answer: "It’s another way of describing organic SEO – improving your website so it earns visibility in non-paid search results through content optimisation, technical SEO, and authority signals.",
          },
          {
            question: "How long does organic SEO take to work?",
            answer: "Organic SEO is a long-term investment. Many businesses begin to see clearer movement within several months, but timelines vary depending on competition, industry, and your starting position.",
          },
          {
            question: "What’s included in your organic SEO services?",
            answer: "A complete campaign typically includes auditing, competitor research, keyword research, technical improvements, content creation and optimisation, authority building, and ongoing tracking and reporting.",
          },
          {
            question: "Do you guarantee first-page rankings?",
            answer: "No. Organic SEO performance depends on multiple factors, including competition and how effectively improvements are implemented. We focus on measurable KPIs and return on investment rather than ranking guarantees.",
          },
          {
            question: "Is organic SEO better than paid ads?",
            answer: "They serve different purposes. Organic SEO supports sustainable, long-term growth, while paid advertising can drive faster visibility. A balanced strategy often delivers the strongest overall performance.",
          },
        ]}
      />
    </Layout>
  );
};

export default organicSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "organic-seo" }) {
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
