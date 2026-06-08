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

const cleaningCompaniesSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="SEO Built for Growing Cleaning Companies"
        Content="As cleaning businesses expand into new locations and service areas, search visibility becomes harder to manage - and more critical to get right. Our approach to SEO for cleaning companies is designed to increase qualified demand across multiple regions, align SEO with commercial goals, and deliver measurable returns. "
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"How SEO Helps Cleaning Companies Win More Contracts"}
        htmlContent={(
          <>
            <p className="text-left">
              Most cleaning contracts <a href="https://help.gohighlevel.com/support/solutions/articles/155000004631-spotless-rankings-the-cleaning-maintenance-business-guide-to-dominating-google-search">now begin online</a>. Facilities managers and procurement teams research suppliers, compare service coverage, and assess credibility before they ever make contact.
            </p>
            <p className="text-left">
              Without clear search visibility, even strong cleaning businesses lose ground to competitors that are easier to find. SEO puts your services in front of decision-makers at the right moment, supporting consistent enquiries and long-term contract growth.
            </p>
          </>
        )}
        Image="cleaningCompaniesSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"The Benefits of SEO for Cleaning Companies"}
        htmlContent={(
          <>
            <p className="text-left">
              A strong SEO strategy for cleaning service providers helps your business appear where commercial decisions are made. Instead of relying on referrals or paid ads alone, SEO creates consistent visibility that supports a predictable flow of qualified enquiries across key service areas and target locations. 
            </p>
            <p className="text-left">
              Beyond traffic, SEO improves how your services are positioned - reinforcing credibility, coverage, and trust at every stage of the buying journey. The result is higher-quality leads, better conversion rates, and sustainable growth over time for scaling cleaning organisations.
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
        Header={"Our SEO Process for Scalable Cleaning Company Growth"}
        subHeader={[
          "We approach SEO with a focus on outcomes, not shortcuts. That means building a reliable technical base, shaping content around real search demand, and continuously improving performance so search becomes a dependable growth channel.",
          "Here’s how we do it:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "In-Depth Site & Data Review",
            content:
              "We analyse your site, search data, and competitors to identify technical issues and missed opportunities.",
          },
          {
            cardNumber: "2",
            cardTitle: "Strategic Planning",
            content:
              "We develop a practical SEO roadmap aligned to your services, locations, and revenue targets.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Enhancements",
            content:
              "We improve crawlability, indexing, speed, and mobile usability to strengthen site performance.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Driven Content Development",
            content:
              "We optimise existing pages and create new content to match buyer intent and service demand.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We track results, refine priorities, and continuously improve performance to support steady growth.",
          },
        ]}
        CTACard={{
          content: "If you’re ready to turn organic search into a consistent source of enquiries, speak to our team today to review your opportunities for growth.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"SEO Services We Offer for Cleaning Businesses"}
        subHeader={
          "At Seek Marketing Partners, once the strategy is defined, we apply the right mix of SEO services to increase visibility, support sales teams, and generate consistent inbound enquiries. Our SEO services for cleaning businesses are designed to perform across competitive local and multi-location markets."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "Improve visibility across key locations so buyers can find, verify, and confidently shortlist your cleaning business.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "Refine page structure and messaging so services are clearly understood and search traffic converts into enquiries.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "Build authority and trust through relevant links and coverage that support rankings in competitive search results.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Technical SEO",
            content:
              "Fix structural and performance issues so search engines can properly crawl, index, and prioritise important pages.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO",
            content:
              "Create long-term organic growth by targeting high-intent searches tied to your services and locations.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Content Writing",
            content:
              `Produce <a href="https://www.searchenginejournal.com/product-led-content-strategy/424746/">search-led content</a> that clarifies services, answers buyer questions, and supports conversion.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "White Label SEO",
            content:
              "Deliver SEO strategy and execution under your brand, expanding services without increasing internal workload.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/white-label-digital-marketing/seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "Provide strategic guidance, audits, and prioritisation so internal teams focus on work that drives results.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Seek Marketing Partners"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              We support cleaning businesses that want marketing decisions grounded in data, not guesswork. Our team understands the challenges of standing out in crowded markets while maintaining consistent demand across services and locations.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              Working with Seek Marketing Partners means clear priorities, transparent communication, and SEO activity tied directly to lead generation. We don’t just advise - we take ownership, resolve issues, and provide plain-English reporting so performance is always clear.   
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
        Header={"Ready to Grow Demand for Your Cleaning Business?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you want more decision-makers to find and choose your cleaning services, our SEO specialists are ready to help.  
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation to review your current visibility, priorities, and next steps.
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
        faqTitle={"FAQs About SEO for Cleaning Companies"}
        faqData={[
          {
            question: "What does SEO do for a cleaning company?",
            answer: "SEO improves how your cleaning business appears in search results, helping decision-makers find your services when they’re actively researching suppliers. The goal isn’t traffic for its own sake - it’s visibility that leads to qualified enquiries and contracts.",
          },
          {
            question: "Is SEO useful for commercial and multi-location cleaning businesses?",
            answer: "Yes. SEO is particularly effective for cleaning businesses operating across multiple locations or service lines. It helps structure your site around coverage areas and services, making it easier for buyers to find the right information quickly.",
          },
          {
            question: "How does local SEO fit into an SEO strategy for cleaning businesses?",
            answer: "Local SEO supports visibility in specific service areas, especially when prospects search by location or proximity. This includes optimising location pages and business listings so your company appears credible and relevant in local results.",
          },
          {
            question: "How long does SEO take to deliver results?",
            answer: "SEO is a medium- to long-term channel. Early improvements are often visible within a few months, while stronger, more consistent performance typically builds over six to twelve months, depending on competition and starting position.",
          },
          {
            question: "What makes SEO for cleaning companies different from other industries?",
            answer: "SEO for cleaning service providers must account for geographic coverage, service clarity, and trust signals. Buyers want reassurance around reliability, compliance, and scale - not just keywords - which shapes how content and structure are handled.",
          },
          {
            question: "How do you report on SEO performance?",
            answer: "We report on metrics that matter commercially, including visibility across priority services, organic traffic quality, and enquiry performance. Reporting is clear, honest, and tied back to agreed objectives.",
          },
          {
            question: "How do we get started?",
            answer: `The first step is a <a href="https://seekmarketingpartners.com/contact/">consultation</a>. We review your current visibility, discuss commercial goals, and outline realistic opportunities before recommending next steps.`,
          },
        ]}
      />
    </Layout>
  );
};

export default cleaningCompaniesSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "cleaning-companies-seo" }) {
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
