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

const realEstateSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Property Management and Real Estate SEO Services"
        Content="Buying decisions start online. As an award‑winning SEO agency, we deliver SEO services for real estate that help agents rank, get found, and convert. We blend technical SEO, content, and local signals to win valuations, instructions, and qualified enquiries."
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What is SEO for Real Estate Agents?"}
        htmlContent={(
          <>
            <p className="text-left">
              Most agents face familiar hurdles: portals dominate page one, local competitors outrank you, and listings pages don’t convert. SEO makes your site discoverable when sellers, buyers, landlords, and tenants search locally. It blends keyword research, on‑page optimisation, content, local signals, and links to build authority.
            </p>
            <p className="text-left">
              For specialists, property management SEO targets long‑term landlord intent with compliance topics and service pages that drive enquiries—not just views. With focused optimisation, you gain steady organic traffic, stronger local rankings, and more valuation requests and management leads.
            </p>
          </>
        )}
        Image="realEstateSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Does SEO Work for Estate Agents?"}
        htmlContent={(
          <>
            <p className="text-left">
              SEO works for estate agents because search intent is local and time‑sensitive. An agency typically:
            </p>
            <InfinityList 
              theme="dark"
              list={[
                { content: "Researches seller, buyer, and landlord intent; maps keywords to pages." },
                { content: "Optimises service, area, and listings pages for speed, schema, and internal links." },
                { content: `Builds local authority via <a href="https://www.forbes.com/councils/forbesbusinesscouncil/2022/04/26/how-to-use-google-my-business-to-10x-your-local-seo-campaign/" className="text-seekred hover:!underline">Google Business Profile</a>, reviews, and citations.` },
                { content: "Creates content hubs (valuations, mortgages, area guides) that answer real questions." },
                { content: "Earns relevant links and digital PR to outrank portals and rivals." },
                { content: "Tracks calls, forms, and valuations—and iterates from data." },
              ]}
            />
            <p className="text-left">
              The benefits? A higher local visibility, steadier enquiries, lower cost per lead than ads, more valuation requests, increased fully managed instructions, and compounding brand authority.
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
        Image="realEstateSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to Real Estate SEO"}
        subHeader={[
          "We focus on the problems that limit your visibility in local property searches. Real estate users have a clear intent. They want fast answers, trust signals, and guidance that helps them take the next step. Our approach supports that behaviour and improves the quality of your organic enquiries.",
          "Here is what that process looks like:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website and Local Audit",
            content:
              "We check your site, local signals, speed, and tracking to find issues that hold back rankings and lead flow.",
          },
          {
            cardNumber: "2",
            cardTitle: "Strategy Built Around Real Search Demand",
            content:
              "We map the search patterns of sellers, buyers, and landlords. This shapes a clear plan that supports real user needs.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Fixes",
            content:
              "We fix crawl issues, slow pages, weak internal links, and anything else that affects visibility or user experience.",
          },
          {
            cardNumber: "4",
            cardTitle: "Content That Drives Property Enquiries",
            content:
              "We build or refine content such as area guides, valuation advice, and landlord resources. This improves relevance, trust, and lead quality.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We monitor results, update pages, adjust CTAs, and refine the site journey so valuations, viewings, and landlord leads increase steadily.",
          },
        ]}
        CTACard={{
          content: "Ready to increase valuations and viewings through stronger search visibility? Tell us your goals, and we will build a simple real estate SEO plan that brings you leads.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Our Full Suite Of SEO Services"}
        subHeader={
          "Our SEO services tailored to real estate agents span technical audits, local optimisation, content hubs, reviews, citations, and ethical link building—engineered to increase valuations, enquiries, and fully managed instructions across your branches."
        }
        Cards={[
          {
            title: "Organic SEO",
            content:
              "We create a sustainable growth plan blending technical fixes, content strategy, and link building, mapping keywords to journeys and publishing assets that compound traffic, engagement, and conversions over time.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We improve titles, headers, internal links, schema, and content relevance, fix indexation issues and Core Web Vitals, helping search engines understand pages and rank them for commercial intent.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We earn authoritative, relevant links through digital PR, partnerships, and citations, manage anchor text safely, and monitor backlink toxicity—boosting domain authority, trust, and rankings on competitive terms.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Local SEO",
            content:
              "We optimise your Google Business Profile, citations, and location pages, build reviews, and target 'near me' queries to drive valuations, viewings, and qualified local enquiries.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "AI SEO",
            content:
              "We leverage AI responsibly to surface opportunities, cluster keywords, and test copy faster—always human‑reviewed—to accelerate production while maintaining accuracy, E‑E‑A‑T signals, and measurable outcomes.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Mobile SEO",
            content:
              `We optimise for mobile-first indexing with fast pages, responsive layouts, compressed media, and simplified forms—improving <a href="https://developers.google.com/search/docs/appearance/core-web-vitals" className="text-seekred hover:!underline">Core Web Vitals</a> on phones and boosting conversions from on-the-go searchers.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Outsource SEO",
            content:
              "We operate as your embedded SEO team, bringing strategy, specialists, and reporting. We deliver priorities monthly, coordinating content, dev fixes, and links without hiring overhead.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/outsource-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "SEO Content Writing",
            content:
              "We write search-led, brand-safe content that answers real questions and converts—clear structure, topical depth, proof, visuals, and strategic internal links that support rankings and sales.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Real Estate SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              At Seek Marketing Partners, we pair deep property market knowledge with rigorous SEO execution. Expect transparent roadmaps, weekly insights, and reporting tied to valuations and instructions—not vague metrics. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your real estate SEO expert, we coordinate technical fixes, content production, review generation, and link acquisition, while our analysts pressure‑test every move against results. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              We’ve helped independents and multi‑branch networks win page‑one positions across competitive postcodes by focusing on search intent, local authority, and conversion design. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              If you want a partner that treats leads and completions as the north star, we’re ready. 
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Start Your SEO Journey? Let’s Talk!"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Ready to turn organic search into valuation requests and management leads? Book a consultation with our senior team. We’ll review your site, identify quick wins, and map a practical plan to outrank local competitors and portals.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"organicSEO1.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "Is SEO necessary for real estate agents?",
            answer: "Yes. Local search drives vendor and landlord enquiries. SEO increases visibility for “estate agents near me,” valuations, and property management terms—delivering leads at a lower cost than ads.",
          },
          {
            question: "Does page speed affect the search engine rankings on Google?",
            answer: "Yes. Slow pages depress rankings and conversions. We improve Core Web Vitals, compress media, and streamline code to boost visibility and enquiry rates.",
          },
          {
            question: "How can a real estate SEO expert help my agency grow?",
            answer: "They align pages to seller/landlord intent, strengthen local authority (GBP, reviews, citations), create content hubs, and earn links—lifting rankings, valuations, and management instructions.",
          },
          {
            question: "What's the cost of your SEO services for real estate?",
            answer: "It depends on branch count, competitiveness, and scope. After an audit, we’ll quote a transparent plan with deliverables, timelines, and targets.",
          },
        ]}
      />
    </Layout>
  );
};

export default realEstateSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "real-estate-seo" }) {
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
