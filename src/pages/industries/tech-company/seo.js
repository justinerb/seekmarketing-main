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

const techCompanySEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Scalable SEO for Tech Companies in Competitive Markets"
        Content="Tech growth stalls when search visibility doesn’t match product value. Our SEO services for tech companies help SaaS and technology brands cut through noise, reach high-intent audiences and support sustainable growth. We focus on commercial keywords, technical performance, and content that converts - not traffic for traffic’s sake."
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why SEO Matters for Tech Companies"}
        htmlContent={(
          <>
            <p className="text-left">
              Most buyers discover, research, and shortlist technology providers long before they speak to sales. They compare features, pricing models, integrations, and use cases through search.
            </p>
            <p className="text-left">
              Without a strong strategy for SEO for tech companies, your product is invisible at the exact moment prospects are forming buying decisions. Effective SEO helps you rank for high-intent searches, attract qualified traffic, and support pipeline growth without relying solely on paid media.
            </p>
          </>
        )}
        Image="web-dev-perfopt.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"How SEO Can Build Long-Term Demand for Your Tech Company"}
        htmlContent={(
          <>
            <p className="text-left">
              Search is where technology buyers validate decisions. A structured approach to tech company SEO ensures your brand appears across key touchpoints - from solution discovery to shortlist evaluation. We improve site performance, clarity, and relevance so your product pages and content work harder in competitive search environments.  
            </p>
            <p className="text-left">
              For growth-stage businesses and tech startups, SEO creates steadier demand, lower acquisition costs, and a more resilient pipeline compared to short-term, campaign-led channels.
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
        Header={"Our Proven Approach to Tech Company SEO"}
        subHeader={[
          "Our approach to SEO focuses on strong foundations, commercially driven content, and ongoing optimisation guided by real performance data. Everything we do is designed to ensure organic search supports revenue, pipeline, and long-term growth - not just rankings.",
          "Here’s how the process works:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website & Market Audit",
            content:
              "We analyse your site, competitors, and search data to identify technical issues, content gaps, and missed commercial opportunities.",
          },
          {
            cardNumber: "2",
            cardTitle: "Strategy Built Around Buyers",
            content:
              "We create a practical SEO roadmap aligned to your products, audiences, and sales cycle so every action supports demand generation.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Improvements",
            content:
              "We resolve crawl, indexing, speed, and mobile issues to ensure search engines can access, trust, and prioritise your site.",
          },
          {
            cardNumber: "4",
            cardTitle: "Content Built for Search Intent",
            content:
              "We optimise and create content based on real search behaviour, addressing buyer questions, comparisons, and use cases.",
          },
          {
            cardNumber: "5",
            cardTitle: "Continuous Performance Optimisation",
            content:
              "We monitor performance and continuously improve pages, content, and internal linking to maintain momentum.",
          },
        ]}
        CTACard={{
          content: "If you’re ready to strengthen your organic visibility and generate consistent demand, book a short consultation with Seek Marketing Partners to discuss your goals.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Our SEO Services for Tech Companies"}
        subHeader={
          "Once your roadmap is in place, we deploy the SEO services that deliver measurable impact. Our approach to SEO is built to support revenue teams, reduce reliance on paid channels, and create sustainable inbound demand."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We improve local visibility for offices, regions, and service areas so prospects can find and trust your business quickly.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We optimise page structure, messaging, and internal links to reflect buyer intent and strengthen conversion paths.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              `We build authority through <a href="https://help.ahrefs.com/en/articles/852499-what-makes-a-high-quality-backlink">high-quality links</a> and digital PR placements that support rankings in competitive spaces.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Technical SEO",
            content:
              "We address site health issues that block performance, ensuring your platform meets search engine standards.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO",
            content:
              "We build sustainable visibility across key commercial and informational searches that influence buying decisions.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Content Writing",
            content:
              `We create <a href="https://www.searchenginejournal.com/16-content-writing-tips-from-experts/560623/">content that answers real buyer questions</a> and supports evaluation, comparison, and trust.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "White Label SEO",
            content:
              "We deliver white-label SEO for agencies supporting tech clients, handling execution and reporting under your brand.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/white-label-digital-marketing/seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "We work alongside in-house teams with audits, prioritised roadmaps, and ongoing guidance to keep SEO aligned with growth goals.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Tech Companies Choose Us"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              We work with tech businesses that need more than surface-level optimisation. Our clients value straight answers, realistic planning, and SEO that supports pipeline and growth targets, not vanity metrics.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              As a specialist tech SEO agency, we prioritise actions that move performance forward - supported by clear reporting and ongoing collaboration with your internal teams. There’s no overpromising, just a focus on steady, measurable progress.   
            </p>
            <p className="text-_1626 text-white font-poppins">
              With Seek Marketing Partners, you get an experienced team that blends technical SEO, content, and analytics, while staying close to the data and open about results at every stage.   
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
        Header={"Ready to Grow Your Tech Pipeline?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you want more of the right buyers discovering and choosing your product, our tech SEO specialists are ready to help.  
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation to review your current search visibility, growth goals, and next steps.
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
        faqTitle={"FAQs About SEO for Tech Companies"}
        faqData={[
          {
            question: "How does SEO support demand generation for tech companies?",
            answer: "SEO supports demand generation by making your product visible during research, comparison, and validation stages. For tech companies, this means showing up for solution-based searches, competitor comparisons, and use-case queries that influence buying decisions long before sales conversations begin.",
          },
          {
            question: "Can SEO work alongside product-led growth and sales teams?",
            answer: "Yes. Tech SEO works best when aligned with product, sales, and content teams. By optimising product pages, solution pages, and supporting content, SEO strengthens product-led growth and gives sales teams better-qualified inbound demand to work with.",
          },
          {
            question: "What types of tech websites benefit most from SEO?",
            answer: "SEO is particularly effective for SaaS platforms, multi-product tech companies, and businesses with complex site structures or multiple markets. These environments benefit most from structured optimisation, technical improvements, and search-led content planning.",
          },
          {
            question: "How do you prioritise SEO work on large or complex tech sites?",
            answer: "We prioritise SEO activity based on technical risk, commercial opportunity, and impact on visibility. That means fixing issues that limit performance first, then focusing on pages and keywords that directly support pipeline and revenue.",
          },
          {
            question: "Is SEO suitable for tech startups that are scaling quickly?",
            answer: "Yes - provided it’s approached strategically. For scaling businesses, SEO helps build authority early, reduce long-term reliance on paid acquisition, and support sustainable growth as competition increases.",
          },
          {
            question: "What should tech companies expect from SEO reporting?",
            answer: "Tech teams should expect clear reporting tied to visibility, traffic quality, and conversions - not just rankings. Our reports focus on progress, priorities, and what actions are driving measurable improvement.",
          },
        ]}
      />
    </Layout>
  );
};

export default techCompanySEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "tech-company-seo" }) {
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
