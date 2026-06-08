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

const financialSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Financial SEO Services That Help You Win More Business"
        Content="Low visibility, weak organic leads, and strict compliance rules slow financial brands down. Seek Marketing Partners fixes these problems with our financial SEO services that improve rankings, increase qualified enquiries, and support full compliance. You get clearer growth paths, stronger lead pipelines, and organic performance that contributes directly to revenue without wasted effort."
        CTA={{ Text: "Get a SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"The Importance of SEO for Financial Services"}
        htmlContent={(
          <>
            <p className="text-left">
              SEO matters in financial services because users rely on search to judge trust, pick providers, and compare solutions. Strong visibility puts you in front of people who are ready to act. Clear content builds confidence. Reliable technical performance shows you take security and compliance seriously. 
            </p>
            <p className="text-left">
              Search also reduces reliance on paid channels, which protects margins in a crowded market. Good SEO improves discoverability, increases qualified enquiries, and supports long-term growth because the gains compound over time. For financial brands, it is one of the few channels that can improve trust, demand quality, and revenue at the same time without wasted spend.
            </p>
          </>
        )}
        Image="financialSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"The Results You Get With Financial SEO"}
        htmlContent={(
          <>
            <p className="text-left">
              Financial SEO gives you results that matter to growth. You get stronger visibility in the searches that drive real demand. Enquiry quality improves because users find clear answers that match their intent. Trust builds faster when your content is accurate and compliant.
            </p>
            <p className="text-left">
              Organic traffic becomes a reliable source of leads instead of short bursts that fade. Conversion rates rise when users move through your site without friction. You also protect margins by reducing dependency on paid channels. Over time, these gains compound and create a steady pipeline of high-value prospects.
            </p>
            <p className="text-left">
              The outcome is simple: more visibility, better leads, and stronger revenue.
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
        Image="fintech1.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach Financial SEO"}
        subHeader={[
          "We focus on the problems that limit your organic performance. Financial brands face strict rules, heavy competition, and users who expect clear answers. Our approach fixes these issues in a simple and structured way. The goal is to improve visibility, increase qualified enquiries, and support safe and accurate communication.",
          "Here is what that process looks like:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your site’s structure, speed, content, and compliance signals to uncover what limits rankings and trust.",
          },
          {
            cardNumber: "2",
            cardTitle: "Strategy Built Around Your Market",
            content:
              "No generic advice. We build a clear plan based on your audience, search demand, and the rules your content must follow.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Fixes",
            content:
              "We resolve crawl issues, speed problems, indexing gaps, and any technical faults that affect visibility and user experience.",
          },
          {
            cardNumber: "4",
            cardTitle: "Content That Supports Search and Compliance",
            content:
              "We create or improve content that answers user needs and follows financial promotion rules. This improves clarity, trust, and visibility.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "SEO changes often. We monitor performance, update content, and refine the strategy to keep your organic growth moving forward.",
          },
        ]}
        CTACard={{
          content: "Ready to fix your organic performance and bring in better enquiries? Tell us what you need and we will guide you with a clear, simple financial SEO plan.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Our Comprehensive Financial SEO Services"}
        subHeader={
          "Our comprehensive financial SEO services fix visibility issues, improve lead quality, and support full compliance. We focus on growth, stronger rankings, and better user journeys so your business attracts motivated prospects and turns organic traffic into reliable revenue."
        }
        Cards={[
          {
            title: "Ecommerce SEO",
            content:
              "We optimise plan/pricing pages, sign-up flows, and product detail content for fintech offerings to rank on high-intent queries and convert efficiently. Structured data, social proof, and fee transparency are paired with fast, mobile-first performance to reduce abandonment.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/ecommerce-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Organic SEO",
            content:
              "We build authority with a search-driven content plan, on-page optimisation, and technical fixes that lift rankings across your portfolio. Topics are prioritised by commercial value and mapped to pages that attract links and generate qualified enquiries.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Global SEO",
            content:
              "We target international demand using multilingual content, hreflang, and geo-specific keyword strategies. Domain/subfolder architecture, currency conventions, and compliance nuances are aligned to prevent cannibalisation and maintain clarity.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/global-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing",
            content:
              `We produce SME-reviewed articles, product explainers, FAQs, and calculators that meet <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content#:~:text=We%20call%20these%20%22Your%20Money%20or%20Your%20Life%22%20topics%2C%20or%20YMYL%20for%20short." className="text-seekred hover:!underline">YMYL standards</a> and answer high-intent questions. Every asset includes citations, disclaimers, and clear next steps to drive conversion and trust.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We refine titles, headings, internal links, and structured data to signal topical relevance clearly. Compliant microcopy, fee/risk patterns, and UX tweaks improve click-through and on-page conversion.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We earn authoritative links and mentions from finance publications, associations, partners, and events. Outreach is ethical, relevance-led, and documented, so authority compounds safely through algorithm changes.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "National SEO",
            content:
              "We grow your visibility using region and city landing pages, programmatic internal linking, and consistent NAP across offices. Messaging is localised while protecting the brand.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/national-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Local SEO",
            content:
              "We strengthen branch and advisor discovery through Google Business Profiles, citations, and locally optimised landing pages. Reviews, Q&A, and GBP posts are managed to build trust signals and channel searchers into appointments or calls.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"What Makes Seek Marketing Partners Different?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners focuses on clarity, data, and practical results. We study your analytics to understand what blocks your organic growth, then we fix those issues with a clear plan you can track. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              Every action is supported by data, not guesswork. You see how search behaviour, content quality, and site performance affect your pipeline. We avoid vanity metrics and focus on what improves visibility, enquiry quality, and revenue. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              Our team works like troubleshooters who solve real problems instead of adding noise. You get a direct link between SEO work and business outcomes, supported by transparent reporting and simple explanations that help you make better decisions. 
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Get Your Financial Brand Seen by the Right People"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If your firm is not showing up where prospects search, it is time to fix it.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Speak with our team to review your financial SEO needs, identify quick wins, and create a clear plan that improves visibility, compliance, and enquiry quality without wasted effort.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get a SEO Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"globalSEO2.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What do financial SEO services include for regulated firms?",
            answer: "A governed mix of technical fixes, compliant content, local SEO, and authority building that increases qualified enquiries.",
          },
          {
            question: "How does an SEO agency for financial services reduce CPA while staying compliant?",
            answer: "By winning brand and non-brand intent with clear, accurate content, then measuring what converts, so spend shifts to the channels that work.",
          },
          {
            question: "Do you support SEO for financial advisors?",
            answer: "Yes, advisor/office pages, local SEO, reviews governance, and conversion-focused forms help IFAs turn search into meetings.",
          },
          {
            question: "How long will it take to see results?",
            answer: "Quick wins can land in weeks; competitive product terms and content clusters compound over 3-6+ months.",
          },
          {
            question: "How do you handle approvals and disclaimers?",
            answer: "We run an editorial workflow with SME review, promotion checks, and documented approvals.",
          },
          {
            question: "Can you migrate legacy sites without losing rankings?",
            answer: "Yes, redirects, canonical rules, and testing are standard to protect equity.",
          },
          {
            question: "What do you measure?",
            answer: "Forms, calls, booked consults, lead quality, and pipeline contribution with consent-aware tracking.",
          },
          {
            question: "Can you coordinate with PPC and compliance?",
            answer: "Absolutely! Channels should amplify each other; we collaborate on brand protection and demand capture.",
          },
        ]}
      />
    </Layout>
  );
};

export default financialSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "financial-seo" }) {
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
