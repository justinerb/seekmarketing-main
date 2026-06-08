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

const manufacturingSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Top SEO Agency for Manufacturing Companies in The UK"
        Content="We are Seek Marketing Partners, a full-service SEO agency offering expert services tailored for manufacturing companies. We help improve your online visibility, increase qualified leads and support sustainable growth for complex, technical products."
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why is SEO Important for Manufacturers?"}
        htmlContent={(
          <>
            <p className="text-left">
              Industrial buyers now research suppliers online long before they speak to a sales representative. If your website does not appear when they compare options, you risk being ruled out before you ever receive an enquiry.
            </p>
            <p className="text-left">
              SEO services help manufacturers show up for the searches that matter – from product categories and specifications to industry problems and applications. With the right approach, your website becomes a strong supporting asset for sales, distributors and partners instead of an online catalogue that few people ever find.
            </p>
          </>
        )}
        Image="manufacturingSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"How Does SEO Work in Manufacturing Companies?"}
        htmlContent={(
          <>
            <p className="text-left">
              SEO for manufacturing companies starts with understanding how engineers, procurement teams and decision‑makers search at each stage of the buying process. At Seek Marketing Partners, we align your site structure, product pages and content with those journeys so search engines can clearly understand what you offer.
            </p>
            <p className="text-left">
              From there, we improve technical performance, on‑page optimisation and content so your key pages have a better chance of ranking for high‑value, relevant terms.
            </p>
            <p className="text-left">
              Working with a specialist manufacturing SEO agency like us means you gain a clear strategy, better quality traffic and a more predictable flow of online enquiries and sales conversations.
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
        Header={"Our Approach on Doing SEO for Manufacturers"}
        subHeader={[
          "Our manufacturing SEO approach focuses on the basics to be done well: a solid technical foundation, search‑led content and ongoing optimisation guided by performance data, so organic search reliably supports your wider sales and marketing activity.",
          "Here’s what that process looks like:"
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your site and data to spot technical issues, weak content and missed opportunities on priority pages.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We design a practical SEO plan around products, industries and territories so that effort targets real commercial outcomes.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl, indexing, speed and mobile issues so search engines can access and trust your manufacturing site.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We optimise and create content guided by search data, explaining specifications, uses and industries served in plain language.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We monitor rankings, traffic and enquiries, then refine pages and links so performance improves steadily over time.",
          },
        ]}
        CTACard={{
          content: "If you are a manufacturer who is ready to level up their business, our specialist SEO consultant is here to help. Schedule a short call to review your current visibility, goals and next steps.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"SEO Services We Offer for Manufacturing Sectors"}
        subHeader={
          "At Seek Marketing Partners, once the overall strategy is in place, we apply a mix of SEO services designed for your manufacturing business to increase visibility, support your sales teams and generate better‑qualified inbound opportunities."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We optimise your Google Business Profile, facility pages and key local citations so nearby customers, partners and jobseekers can quickly find, trust and contact your sites.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO",
            content:
              "We design long-term organic campaigns around non‑branded, high‑intent searches related to your products, processes and industries, bringing a steady flow of relevant visitors.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We align page titles, headings, copy and internal links so important product, sector and resource pages match real search behaviour and guide visitors towards enquiry or collaboration.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              `We secure <a href="https://mailchimp.com/resources/what-is-backlinking-and-why-is-it-important-for-seo/">authoritative backlinks</a> and mentions from trade bodies, distributors, partners and industry media to build domain authority and help key pages rank more competitively.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Technical SEO",
            content:
              "We resolve crawl errors, indexing issues, duplication and slow load times so search engines can understand complex sites and surface the right technical content.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We produce optimised product pages, application notes, FAQs and educational articles that explain complex manufacturing concepts clearly and support longer, consultative sales cycles.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "White Label SEO",
            content:
              "We provide white-label manufacturing SEO for agencies, delivering research, implementation and reporting under your brand so you can expand services without increasing headcount.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/white-label-digital-marketing/seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "We advise in‑house marketing and commercial teams with audits, prioritised roadmaps, training and regular check‑ins so manufacturing SEO stays aligned with pipeline and revenue goals.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Manufacturing SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners works with manufacturers that want clear priorities, honest feedback and a direct line between marketing activity and commercial outcomes. We understand the realities of long sales cycles, specialist products and complex buying committees.
            </p>
            <p className="text-_1626 text-white font-poppins">
              Choosing us means you don’t just get a team that combines strategy, content and analytics, but is also prepared to dig into the details, fix issues and report plainly on progress.
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your manufacturing SEO agency, we focus on practical recommendations, transparent measurement and long‑term collaboration, giving you a specialist partner you can rely on rather than another supplier to chase.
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
        Header={"Ready to Grow Your Manufacturing Leads?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you want more of the right projects and customers finding your business, our manufacturing SEO consultant can help. 
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation to review your current position and map out the next phase of growth.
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
        faqTitle={"FAQs about SEO for Manufacturers"}
        faqData={[
          {
            question: "What is SEO for manufacturers?",
            answer: "SEO for manufacturers is the process of improving your website and online presence so engineers, buyers and decision‑makers can find your products and services in search results.",
          },
          {
            question: "Why is local SEO important for manufacturing companies?",
            answer: "Local SEO helps nearby customers, partners and jobseekers discover your sites, check key details and contact you quickly, supporting visits, enquiries and recruitment in your region.",
          },
          {
            question: "How long does it take to see results from SEO efforts?",
            answer: "SEO is a medium to long‑term channel. Many manufacturers see early movement within three to six months, with stronger, more consistent results typically building over six to twelve months.",
          },
          {
            question: "How do I measure the success of my manufacturing SEO campaigns?",
            answer: `You can measure success using tools like Google Analytics and <a href="https://www.searchenginejournal.com/google-search-console-guide/209318/">Google Search Console</a>, along with tracking rankings, organic traffic, enquiries, quote requests and high‑value actions on key pages.`,
          },
        ]}
      />
    </Layout>
  );
};

export default manufacturingSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "manufacturing-seo" }) {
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
