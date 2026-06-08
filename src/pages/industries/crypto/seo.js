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

const cryptoSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Crypto SEO Agency Focused on Real Organic Growth"
        Content="At Seek Marketing Partners, our crypto SEO agency builds durable organic visibility that lowers CAC, increases qualified sign-ups, and turns research queries into wallet installs, transactions, and TVL growth. We align technical excellence, education-led content, and authority building, so exchanges, wallets, DeFi protocols, NFT marketplaces, and blockchains win intent-driven searches and convert them into on-chain actions."
        CTA={{ Text: "Get an SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Is SEO Crucial to Crypto Companies?"}
        htmlContent={(
          <>
            <p className="text-left">
              Paid channels are restricted and volatile, while owned visibility compounds over time. A disciplined cryptocurrency SEO stabilises acquisition costs, builds brand credibility in a sceptical market, and captures full-funnel demand – from educational queries like “what is staking?” to transactional “best non-custodial wallet UK.”
            </p>
            <p className="text-left">
              When misinformation spreads, educational content is your moat. AI-driven search requires clean entities, concise answers, and structured data; we architect content, schemas, and answer patterns to keep your expertise visible as Web3 discovery evolves.
            </p>
          </>
        )}
        Image="cryptoSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Proven Marketing Tactics That Power Crypto SEO Growth"}
        htmlContent={(
          <>
            <p className="text-left">
              To succeed in an evolving Web3 landscape, crypto SEO experts must combine technical depth with growth-driven creativity.
            </p>
            <InfinityList 
              theme="dark"
              list={[
                { content: "Create value-driven, educational content that builds authority and converts sceptical audiences into active community participants." },
                { content: "Optimise for intent-based keywords like “DeFi staking guide” or “best crypto wallets” to capture transactional searches." },
                { content: "Use analytics and on-chain data to refine campaigns, targeting high-value user segments and acquisition paths." },
                { content: "Build partnerships and PR features on reputable crypto platforms to strengthen backlinks and brand trust." },
                { content: "ntegrate SEO insights with paid, influencer, and community strategies for consistent, multi-channel growth." },
              ]}
            />
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get an SEO Consultation
                </button>
              </Link>
            </div>
          </>
        )}
        Image="cryptoSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach Cryptocurrency SEO"}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We check structure, speed, content and indexing to find issues limiting visibility and holding the site back.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We build a data-led plan shaped around your product, audience and search behaviour to guide all improvements.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl problems, rendering issues and Web Vitals, and clean sitemaps and canonicals for stronger indexing.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We create or refine pages that match real search behaviour and help users understand your product clearly.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We track performance, update pages, and refine the structure to keep organic growth steady and reliable.",
          },
        ]}
        CTACard={{
          content: "Ready to fix your crypto SEO and bring in real users? Tell us what you need and we’ll walk you through the steps that move results forward.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Our Full Crypto SEO Services"}
        subHeader={
          "Our stack is built for Web3 websites. These crypto SEO services improve organic traffic, rankings and user journeys that support real product growth. We focus on crawl health, page quality and search behaviour across the site. Every action aims to drive qualified visitors who are ready to explore and engage."
        }
        Cards={[
          {
            title: "Technical SEO",
            content:
              "We fix crawl gaps, rendering issues and Core Web Vitals common in SPA and dApp builds. Clean sitemaps, consistent canonicals and safe parameter rules prevent index traps. We guide crawlers through the structure in a controlled way, which protects performance and improves discovery across complex Web3 environments.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We refine titles, headings, schema and internal links across key templates. Category, comparison and integration pages gain clearer structure, stronger relevance and better click behaviour. Every improvement focuses on how users search and what they expect to see, which helps your pages earn more traffic and guide more visitors to convert.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Digital PR and Link Building ",
            content:
              "We earn coverage through on-chain data studies, partner announcements and community-focused stories. These pieces attract real attention and secure links that reflect genuine interest. The goal is to build authority in a safe, steady way that avoids risk and supports long-term trust with search engines and audiences.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/digital-pr-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "International SEO",
            content:
              "We scale sites with subfolders, accurate hreflang and consistent localisation. Key pages are adapted for real user language, search patterns and regional expectations. We also apply compliance wording that fits each market, so search engines understand the structure and users trust what they read in their own region.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/global-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting",
            content:
              "We provide senior guidance for strategy, governance and long-term decision-making. Clear frameworks, playbooks and training sessions help in-house teams improve their own processes. The aim is to give teams the confidence to spot issues early, prioritise correctly and run SEO in a way that fits wider business goals.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Copywriting",
            content:
              "We write clear, useful copy that targets real search behaviour and supports conversions. Every line aims to explain the product, answer user questions and remove friction. Pages are structured for readability, supported by strong internal linking and shaped to meet search intent without adding filler or vague statements.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Local SEO",
            content:
              "When needed, we optimise profiles, listings and location pages for offices, meetups and events. This supports regional demand and helps communities find you quickly. We focus on accuracy, relevance and search behaviour in each area, so local signals remain consistent and help the wider site perform better.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Enterprise SEO ",
            content:
              "We create templates, workflows and reporting that keep quality consistent across chains, tokens and regions. Large structures stay organised, and repeated tasks become easier to manage. Teams get clearer processes and better visibility of performance, which helps them handle scale without losing accuracy or slowing growth.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/enterprise-seo",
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
              Seek Marketing Partners Is a leading crypto SEO agency that blends blockchain expertise with performance-driven SEO.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              We work with exchanges, wallets and DeFi products to improve visibility, strengthen trust signals and support user growth. Our approach is data-led, with every action tied to clear outcomes such as stronger rankings, accurate indexing and better on-site performance.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              We handle audits, technical fixes, content planning and enterprise frameworks that keep large teams aligned. The goal is simple: turn organic search into a reliable acquisition channel and help your Web3 brand stand out in a competitive market. 
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Speak to a Crypto SEO Expert"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If your protocol or product is invisible in search results, let’s change that.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Talk to our team about working with a crypto SEO agency, see where the quick wins are, and plan the fastest route to predictable installs, transactions, and TVL.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get an SEO Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"fintech2.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What is SEO for crypto agencies?",
            answer: "SEO for crypto helps blockchain and Web3 projects rank higher in search results, build authority, and attract targeted investors, users, or community members through organic traffic.",
          },
          {
            question: "Why is SEO important for cryptocurrency websites?",
            answer: "Crypto is crowded and fast-moving. SEO builds long-term visibility, trust, and traffic—helping your project stand out, stay compliant, and earn credibility in a volatile space.",
          },
          {
            question: "What is blockchain in SEO?",
            answer: "While blockchain isn’t used in SEO, blockchain companies use SEO to educate, drive token interest, or promote utility. It’s about making your ecosystem easy to find and trust online.",
          },
          {
            question: "Is SEO still worth it in 2025?",
            answer: "Absolutely. As ads get more expensive and users get more cautious, SEO remains one of the most cost-effective ways to build authority, drive traffic, and grow sustainably.",
          },
        ]}
      />
    </Layout>
  );
};

export default cryptoSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "crypto-seo" }) {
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
