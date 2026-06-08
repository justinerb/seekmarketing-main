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

const constructionSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="SEO for Construction Firms Focused on Sustainable Growth"
        Content="Growth
Winning work today means being visible long before tenders are submitted. Our SEO services for construction businesses help established firms strengthen their online presence, attract the right commercial clients, and build a pipeline that supports long-term growth. At Seek Marketing Partners, we don’t guess - we execute proven strategies that deliver results."
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why SEO for Construction Plays a Critical Role in Winning Work"}
        htmlContent={(
          <>
            <p className="text-left">
              Construction clients don’t make fast decisions - they research, compare and validate before committing. Today, search engines are often the first place they look for proof, experience and reassurance. Without targeted SEO, your construction expertise can be overlooked in favour of more visible competitors.
            </p>
            <p className="text-left">
              A focused SEO strategy positions your construction company as credible, established and commercially capable. By aligning SEO content with real buyer intent, search becomes a trust-building channel that supports tender submissions, enquiries and long-term growth.
            </p>
          </>
        )}
        Image="construction01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"How Construction Company Demand Is Captured Using SEO"}
        htmlContent={(
          <>
            <p className="text-left">
              Modern construction buyers actively search for contractors, specialists and proven capability long before making contact. SEO captures that demand by positioning your construction company in front of decision-makers at the exact moment they’re researching suppliers, comparing expertise and shortlisting firms.
            </p>
            <p className="text-left">
              A focused SEO strategy aligns your construction services, locations and authority signals with high-intent searches, supported by strong technical foundations and clear commercial messaging. The outcome is higher-quality traffic, more relevant enquiries and a more predictable pipeline - without relying solely on referrals or paid campaigns.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get Your SEO Consultation Today
                </button>
              </Link>
            </div>
          </>
        )}
        Image="nationalSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Structured Approach to Construction SEO"}
        subHeader={[
          "Our SEO approach for construction firms focuses on building visibility that supports real commercial outcomes, combining technical clarity, search-led content and continuous optimisation to strengthen your lead pipeline.",
          "Here’s how we do it:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "In-Depth SEO Audit",
            content:
              "We analyse your website, search performance and competitive landscape to uncover technical risks, content gaps and growth opportunities.",
          },
          {
            cardNumber: "2",
            cardTitle: "Tailored SEO Strategy",
            content:
              "We design a realistic SEO plan around your services, locations and business objectives, prioritising actions that influence enquiries and revenue.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Execution",
            content:
              "We improve site speed, crawlability, indexing and mobile usability so search engines can confidently rank your most important pages.",
          },
          {
            cardNumber: "4",
            cardTitle: "Content Aligned to Buyer Intent",
            content:
              "We optimise content to reflect how construction clients research, compare and validate contractors during the decision-making process.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Performance Refinement",
            content:
              "We track performance data and continually refine strategy to improve visibility, traffic quality and enquiry consistency.",
          },
        ]}
        CTACard={{
          content: "If you’re ready to strengthen your organic visibility and generate consistent demand, book a short consultation with Seek Marketing Partners to discuss your goals.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Construction SEO Services We Offer"}
        subHeader={
          "At Seek Marketing Partners, once the strategy is defined, we apply the right mix of SEO services to increase visibility, support sales teams and generate higher-quality enquiries. Our construction SEO services are designed to attract serious buyers, reinforce credibility and support long sales cycles."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              `We optimise <a href="https://business.google.com/en-all/business-profile/">local profiles</a>, listings and location pages so construction buyers can easily find, verify and shortlist your business.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "e refine page structure, headings and copy so service pages reflect search intent and guide visitors towards enquiries.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We build authority through relevant industry backlinks and brand mentions that strengthen rankings, credibility and long-term search visibility.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Technical SEO",
            content:
              "We fix crawl, indexing, speed and mobile issues so search engines can properly access, understand and trust your website.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO",
            content:
              "We deliver long-term organic campaigns targeting services and locations, attracting buyers actively researching contractors and suppliers.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Content Writing",
            content:
              `We create optimised service pages and supporting content that demonstrates expertise, answers buyer questions and <a href="https://nytlicensing.com/latest/methods/authority-content-build-credibility/">builds trust.</a>`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "White Label SEO",
            content:
              "We provide white-label SEO delivery for agencies serving construction clients, managing strategy, implementation and reporting under your brand.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/white-label-digital-marketing/seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "We support in-house teams with audits, prioritised roadmaps and guidance so SEO activity stays commercially focused.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners works with construction companies that need clear priorities, honest advice and a direct link between marketing activity and commercial outcomes. We understand long sales cycles, multiple service lines and the importance of maintaining a consistent pipeline across regions and sectors.
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your trusted SEO agency, we focus on practical recommendations, transparent reporting and long-term collaboration. You get a specialist partner who is prepared to challenge assumptions, fix issues properly and report clearly on what’s working - and what isn’t.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Scale Your Construction Marketing?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If your construction company is ready to attract higher-value enquiries and improve visibility across key services and regions, we can help.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation to review your current position, growth objectives and how SEO can support long-term results.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"fintech2.webp"}
      />
      <Faqs
        faqTitle={"FAQs About SEO for Construction"}
        faqData={[
          {
            question: "What is SEO for construction firms?",
            answer: "SEO for construction improves how your business appears in search results when potential clients research contractors, services and capabilities. It combines technical optimisation, content, authority building and analytics to increase visibility and generate qualified enquiries.",
          },
          {
            question: "How does SEO help construction businesses win more work?",
            answer: "SEO helps construction firms appear earlier in the buying process, when clients are researching options and shortlisting suppliers. This visibility supports credibility, increases enquiry quality and strengthens pipelines before tenders or direct conversations begin.",
          },
          {
            question: "Is SEO suitable for commercial and large construction firms?",
            answer: "Yes. SEO is particularly effective for established companies with multiple services, regions or sectors. It supports long sales cycles, reinforces authority and helps buyers validate your experience before making contact.",
          },
          {
            question: "Do construction companies need local SEO?",
            answer: "Local SEO is important for construction firms operating in specific regions or service areas. It improves visibility in location-based searches and helps buyers confirm coverage, legitimacy and proximity before reaching out.",
          },
          {
            question: "What makes specialist SEO for construction different from other industries?",
            answer: "SEO for construction must account for complex services, technical credibility, longer decision-making cycles and procurement-driven research. It focuses less on volume and more on authority, relevance and enquiry quality.",
          },
        ]}
      />
    </Layout>
  );
};

export default constructionSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "construction-seo" }) {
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
