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

const AEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Become the Answer Customers Find First with AEO Services"
        Content={[
          "If your customers are asking AI-powered search for recommendations, comparisons, and “best option” answers, and your brand isn’t mentioned, you’re invisible at the exact moment decisions are made. At Seek Marketing Partners, our AEO services help you become the answer across AI-driven discovery. ",
        ]}
        CTA={{ Text: "Schedule a Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Your Brand Isn’t Showing Up in AI Answers"}
        htmlContent={(
          <>
            <p className="text-left">
              Many teams assume they have an “AI visibility problem” when the real issue is how their information is structured, presented, and supported.
            </p>
            <p className="text-left">
              Your most valuable pages may be hidden behind unclear navigation, limited supporting detail, inconsistent messaging, or copy written for internal perspectives rather than the real questions buyers ask.
            </p>
            <p className="text-left">
              When search engines and AI systems cannot easily identify the most relevant page, extract clear answers, or recognise your site as a credible source, your content is less likely to appear in AI-generated responses.
            </p>
          </>
        )}
        Image="AEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"What You Gain from Doing Answer Engine Optimisation the Right Way"}
        htmlContent={(
          <>
            <p className="text-left">
              Effective answer engine optimisation helps your brand compete not just for traditional search rankings, but for visibility within AI-generated answers and answer-led search experiences.
            </p>
            <p className="text-left">
              You earn visibility on search and AI surfaces designed to reduce friction for users, and that visibility compounds over time. The more clearly your site communicates, the easier it is for systems to understand, trust, and reuse your information.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-full 420:w-fit">
                <button className="w-full text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-3 420:px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Schedule a Consultation
                </button>
              </Link>
            </div>
          </>
        )}
        Image="AEO02.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to Answer Engine Optimisation"}
        subHeader={[
          "At Seek Marketing Partners, we treat it as a practical evolution of SEO – built around clearer answers, stronger trust signals, and a measurable visibility framework.",
          "Here’s what that process looks like:"
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Baseline Visibility Audit",
            content:
              "We benchmark current answer-surface visibility, find content gaps, and identify technical blockers affecting discoverability.",
          },
          {
            cardNumber: "2",
            cardTitle: "Query and Intent Mapping",
            content:
              "We map the questions real buyers ask, then prioritise opportunities where concise answers and strong supporting detail can improve visibility.",
          },
          {
            cardNumber: "3",
            cardTitle: "Answer-Led Content Optimisation",
            content:
              "We restructure and improve key pages so the best answer is obvious, scannable, and supported by clear evidence and expertise.",
          },
          {
            cardNumber: "4",
            cardTitle: "Structured Data and Clean Architecture",
            content:
              "We align structured data with visible content and improve internal linking so systems can interpret and surface the right pages more confidently.",
          },
          {
            cardNumber: "5",
            cardTitle: "Measurement and Iteration",
            content:
              "We align structured data with visible content and improve internal linking so systems can interpret and surface the right pages more confidently.",
          },
        ]}
        CTACard={{
          content: "We track impact through Search Console performance data and visibility reviews, then refine priorities based on measurable changes.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"What’s Included in Our AEO Services"}
        subHeader={
          "AEO is not one tactic. It’s a set of coordinated improvements that make your site easier to understand, easier to trust, and easier to reference. Our services include:"
        }
        Cards={[
          {
            title: "GEO Optimisation",
            content:
              "Optimise pages for generative engines by strengthening citations, clarity, and structure so your content is more likely to be referenced in AI-generated answers.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "LLM Optimisation",
            content:
              "Align your site’s entities, brand facts, and topical coverage so LLM-driven search systems can retrieve accurate information about your brand more reliably.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Q&A Style Content",
            content:
              "Write question-led content with clear top-of-page answers and deeper supporting detail – ideal for AI Overviews, featured snippets, and “People Also Ask”.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Clean Site Structure",
            content:
              "Create clear information architecture, internal linking, and crawlable pathways so search engines and AI systems can find and understand your most important pages.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "AI Visibility Monitoring ",
            content:
              "Track where your content appears across AI-powered search features, which pages are referenced, and where competitors have stronger visibility.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical Health Check-Ups",
            content:
              "Audit indexing, structured data accuracy, and performance to remove technical blockers and support efficient crawling and content interpretation.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
        ]}
        CTA={{
          ctaText1: "Explore Our SEO Services",
          ctaText2: "Get an AEO Consultation",
        }}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Seek Marketing Partners as Your AEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              AEO only works when it’s tied to outcomes – not hype. Our approach is built around data-led strategy, measurable reporting, and execution that improves your visibility without relying on tactics that may lose effectiveness as platforms evolve.
            </p>
            <p className="text-_1626 text-white font-poppins">
              We strengthen authority signals, improve clarity, and ensure your core pages communicate accurately and consistently across the journeys that matter.
            </p>
            <p className="text-_1626 text-white font-poppins">
              Most importantly, you’ll know what’s happening. At Seek Marketing Partners, we emphasise clear pricing and detailed performance reporting, and that transparency is critical in an era where visibility is increasingly distributed across search and AI-driven answer surfaces. 
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Be the Answer?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you’re ready to stop being the “best-kept secret” in your category and start earning visibility where decisions are made, our AEO services are designed to help you achieve exactly that.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-3 420:px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get an AEO Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"AEO03.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions about AI SEO"}
        faqData={[
          {
            question: "What are AEO services? ",
            answer: "AEO services are the activities that improve how your content is structured, written, and supported so that answer engines can understand it and surface it directly within answer experiences. This includes classic answer formats like featured snippets or “People Also Ask”, as well as AI-driven search features.",
          },
          {
            question: "Is answer engine optimisation different from SEO? ",
            answer: "It’s best viewed as an evolution of SEO. Search engine optimisation still matters because Google’s AI features documentation confirms foundational SEO best practices remain relevant, and there are no special requirements to appear in AI Overviews or other AI features beyond standard eligibility. AEO adds a sharper focus on answer formatting, clarity, and trust so your information can be interpreted and reused more effectively.",
          },
          {
            question: "Can you guarantee that we will appear in AI Overviews?  ",
            answer: "No credible AEO agency, including us, should guarantee that. Google states there are no special optimisations and that indexing and serving are not guaranteed even when requirements are met. The goal is to improve controllable inputs – clarity, structure, internal linking, technical accessibility, and trust – so your likelihood of visibility improves over time.",
          },
          {
            question: "What’s the difference between AEO, GEO, and LLM optimisation?",
            answer: [
              "AEO focuses on improving visibility across answer formats like featured snippets, knowledge panels, and AI-driven answer features.",
              "GEO is a developing framework focused on improving visibility in generative engine responses.",
              "LLM optimisation focuses on improving how accurately AI systems retrieve and reference your brand and content across conversational search tools."
            ],
          },
          {
            question: "Do we need structured data for AEO?",
            answer: "Structured data isn’t required, but it can help. Google states that structured data provides explicit clues about content meaning and can enable enhanced search features. When implemented correctly and aligned with visible content, it supports clearer interpretation alongside strong page structure and internal linking.",
          },
          {
            question: "Should we add FAQ schema to every page?",
            answer: "Not solely to trigger FAQ rich results. Google reduced FAQ rich result visibility and now limits it primarily to authoritative government and health sites. Instead, focus on clear Q&A formatting to improve clarity and answer extraction. Use schema selectively where it accurately reflects visible content.",
          },
          {
            question: "How do you measure AEO performance?  ",
            answer: "We combine Search Console performance data with structured visibility reviews to understand where your content appears across search and AI-driven features, then connect those insights to engagement, conversions, and business outcomes.",
          },
        ]}
      />
    </Layout>
  );
};

export default AEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "aeo" }) {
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
