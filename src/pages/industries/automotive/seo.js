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

const automotiveSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Specialist Automotive SEO Agency for Car Dealers in The UK"
        Content={[
          "Seek Marketing Partners is a full-service SEO agency offering tailored automotive SEO services for companies and car dealers across the UK. We help dealerships, garages and automotive brands turn search visibility into booked test drives, fuller service bays and long-term customer value.",
          "By combining analytics, specialist content and technical SEO – with an eye on how AI-driven search is changing the results page, we build strategies that keep you ahead of local competitors, not chasing them."
        ]}
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why is SEO Important for Automotive Industries?"}
        htmlContent={(
          <>
            <p className="text-left">
              Most drivers now start their journey online, researching models, finance and service options long before they contact a dealer or garage. <a href="https://www.thinkwithgoogle.com/consumer-insights/consumer-trends/digital-car-research-statistics/">Studies report</a> that over 90% of car buyers use digital channels for research. Without strong automotive SEO, your business risks disappearing from those early, high-intent searches.
            </p>
            <p className="text-left">
              Effective SEO makes sure you appear when people search for vehicles, MOTs, servicing or repairs in your area. It helps you win more local enquiries, support other channels like PPC and protect margins by reducing reliance on constantly rising ad spend.
            </p>
          </>
        )}
        Image="automotiveSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"How SEO Drives Traffic to Your Automotive Business?"}
        htmlContent={(
          <>
            <p className="text-left">
              SEO drives traffic by aligning your website with the searches real drivers make at each stage of the buying and ownership journey. We research the terms people use for models, finance, servicing and repairs.
            </p>
            <p className="text-left">
              From there, we optimise your site structure, on-page content and local signals, so search engines clearly understand who you are, where you operate and what you sell or service.
            </p>
            <p className="text-left">
              As a full-service automotive SEO agency, we also provide dedicated car dealer SEO services designed to grow qualified visits, leads and booked test drives.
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
        Header={"Our Approach to Automotive SEO"}
        subHeader={[
          "Our automotive SEO approach focuses on foundations that actually move units: technically sound sites, clear local signals, search-led content and ongoing optimisation tied to enquiries, bookings and sales.",
          "Here’s what that process looks like:"
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your website, analytics and search presence to uncover technical issues, weak messaging and missed local visibility opportunities.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We define a realistic SEO roadmap around your locations, stock and services, focusing effort where it most impacts revenue.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl, indexing and speed issues so search engines can easily access key model, service and location pages.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We plan and optimise content around real automotive searches, covering model research, comparisons, finance, servicing and aftersales questions.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We monitor rankings, traffic and enquiries, then refine pages and internal links so performance improves steadily against local competitors.",
          },
        ]}
        CTACard={{
          content: "If you have an automotive business or you are a car dealer who’s ready to improve their local visibility online, talk to one of our SEO experts today.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Automotive SEO Services We Offer"}
        subHeader={
          "At Seek Marketing Partners, we support busy dealers, garages and automotive brands with a mix of strategy, technical fixes and content support. Our automotive SEO services include:"
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We optimise your Google Business Profile, local listings and location pages so nearby drivers find your dealership or garage first when searching for vehicles, servicing or repairs.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "AI SEO",
            content:
              "We use AI-driven keyword research, content analysis and forecasting to uncover new opportunities, prioritise key pages and continually sharpen your automotive SEO strategy for better returns.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/ai-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We refine titles, headings, copy, metadata and internal links so key model, service and location pages align with search intent and drive relevant enquiries or bookings.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We build high-quality backlinks and digital PR coverage from relevant automotive, local and business sites to strengthen domain authority, brand visibility and trust with potential customers.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Organic SEO",
            content:
              "We plan integrated organic SEO campaigns around the full automotive buyer journey, turning non-branded research searches into trackable visits, qualified leads and showroom or workshop bookings.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "We fix crawl errors, index bloat, slow templates and mobile issues so search engines can reliably access, understand and prioritise your most important automotive pages and content.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "White Label SEO",
            content:
              "We deliver white label automotive SEO for agencies, handling research, implementation and reporting under your brand so you can offer specialist SEO without expanding in-house teams.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/white-label-digital-marketing/seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We write optimised landing pages, blog posts and support content that explain your vehicles and services clearly, address buyer questions and support both sales and aftersales revenue.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Automotive SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners is a UK-based digital agency focused on measurable growth for complex brands. We bring that same results-first mindset to every automotive SEO campaign.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              We understand multi-location dealers, busy workshops and independent garages that need more of the right enquiries, not just more clicks. Our team joins up SEO with PPC, content and reporting so you can see exactly what supports test drives, service bookings and long-term customer value.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your automotive SEO agency, we act as a partner beside your in-house team, giving clear recommendations, honest feedback and performance reports leaders can actually use. 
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
        Header={"Ready to Accelerate Your Automotive SEO?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you want more test drives booked, service bays filled and enquiries from the right drivers, speak to our automotive SEO expert.  
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation below to review your visibility, priorities and next steps today.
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
        faqTitle={"FAQs about Automotive SEO"}
        faqData={[
          {
            question: "What is automotive SEO?",
            answer: "Automotive SEO is the process of improving how your dealership, garage or automotive brand appears in search results, so more high-intent drivers find your vehicles, services and locations without relying solely on paid ads.",
          },
          {
            question: "How important is local SEO for automotive businesses and car dealers?",
            answer: "Local SEO is critical because most buyers search for dealers, garages and services near them. Strong local optimisation helps you appear in map results, win more calls and drive footfall from nearby, ready-to-buy customers.",
          },
          {
            question: "How can SEO services benefit my car dealership?",
            answer: "SEO services help your dealership appear when drivers research models, prices and servicing. Done well, it increases qualified website visits, test drive requests and enquiries, supporting both new vehicle sales and profitable aftersales work.",
          },
          {
            question: "How long does it take to see results from SEO?",
            answer: "Most automotive businesses start seeing positive movement within three to six months, with stronger, more stable growth typically building over six to twelve months, depending on competition, budget and your starting point.",
          },
          {
            question: "How can I track the success of my SEO strategy?",
            answer: `You can track success through rankings, <a href="https://www.semrush.com/blog/organic-traffic/">organic traffic</a>, calls, form fills and booked visits, alongside analytics that show which pages and keywords are driving the most valuable actions on your site.`,
          },
        ]}
      />
    </Layout>
  );
};

export default automotiveSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "automotive-seo" }) {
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
