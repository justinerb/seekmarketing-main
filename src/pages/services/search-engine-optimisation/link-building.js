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

const linkBuilding = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Strategic Link Building Services to Improve Site Visibility"
        Content="Struggling to earn high-quality backlinks? Our link building services focus on securing relevant links through structured outreach and editorial-quality placements. This helps strengthen your site’s authority and improve visibility using ethical, strategy-led methods."
        CTA={{ Text: "Schedule a Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why High-Quality Backlinks Are Difficult to Secure"}
        htmlContent={(
          <>
            <p className="text-left">
              If you’ve tried building links in-house, you already know the reality that it’s slow, unpredictable, and full of dead ends. Editors ignore cold emails, decent sites have strict rules, and the easiest links to “buy” are often the ones you don’t want pointing at your brand. 
            </p>
            <p className="text-left">
              Even when you do land a placement, it can be the wrong page, the wrong anchor text, or the wrong audience, and you’re back to square one next month. That’s where our strategic link building services can help.
            </p>
          </>
        )}
        Image="linkBuilding01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"What You Gain with Strategic Link Building"}
        htmlContent={(
          <>
            <p className="text-left">
              Great link building isn’t about collecting URLs. It’s about earning trust at scale – so your best pages become easier to discover, easier to believe, and easier to choose. When it’s properly done, it can strengthen authority, improve visibility, and bring in traffic that’s far more likely to convert.
            </p>
            <p className="text-left">
              Just as importantly, smart link building reduces risk over the long term. You avoid low-value placements, keep your link profile looking natural, and build a foundation you can scale. 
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
        Image="whiteLabelPPC2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach Strategic Link Building"}
        subHeader={[
          "At Seek Marketing Partners, every campaign starts with your goals, your current link profile, and what it will realistically take to outperform competitors in your space. From there, we build a plan that balances quick momentum with sustainable authority.",
          "Here’s what that process looks like:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Backlink Audit",
            content:
              "We review your existing backlinks, identify gaps, and assess potential risks to establish a clear baseline.",
          },
          {
            cardNumber: "2",
            cardTitle: "Strategy and Targets",
            content:
              "We align link acquisition priorities with your key pages and business objectives.",
          },
          {
            cardNumber: "3",
            cardTitle: "Prospecting and Qualification",
            content:
              "We identify relevant websites and opportunities that align with your industry and standards.",
          },
          {
            cardNumber: "4",
            cardTitle: "Content and Outreach",
            content:
              "We develop outreach strategies and secure relevant placements within useful, relevant content.",
          },
          {
            cardNumber: "5",
            cardTitle: "Tracking and Optimisation",
            content:
              "We monitor performance, evaluate outcomes, and refine strategy to support ongoing SEO improvement.",
          },
        ]}
        CTACard={{
          content: "We always keep everything transparent. From what we’re targeting, what we’re building, and why it matters – so you have clear visibility into progress and performance.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Link Building Services We Offer"}
        subHeader={
          "Our link building services scale with your goals, your market, and your risk tolerance, helping strengthen your site’s authority through structured, ethical strategies."
        }
        Cards={[
          {
            title: "Local Citations and Directory Listings",
            content:
              "We build consistent citations across trusted directories to support local visibility and improve search accuracy.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Resource Link Building",
            content:
              "We secure placements on relevant resource pages and curated lists that strengthen your site’s authority and support long-term SEO performance.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Editorial Backlinks",
            content:
              "We focus on securing editorial placements through outreach, relevance-driven targeting, and content alignment.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Strategic Linking Opportunities",
            content:
              "Where appropriate, we identify relevant linking opportunities that align with your content and audience.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Guest Posting",
            content:
              "We focus on securing editorial placements through outreach, relevance-driven targeting, and content alignment.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Link Outreach",
            content:
              "We identify relevant opportunities, build prospect lists, and manage outreach campaigns to support backlink acquisition.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Seek Marketing Partners as Your Link Building Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Working with us means you’re hiring the perfect partner to protect your brand while increasing your authority. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              Our backlinks services combine research, editorial thinking, and experienced outreach so every link has a reason to exist and a role in your wider SEO plan. Plus, you’ll get clear reporting, consistent communication, and a campaign that adapts as your site grows. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              And if you need a backlink building agency that’s comfortable operating in competitive niches, we build smart, safe strategies that prioritise relevance over volume. 
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Build Links That Actually Drive Growth?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you’re tired of link building that feels random, risky, or impossible to scale, let’s fix that. We’ll review what you’ve got, identify what’s holding you back, and recommend a strategy that fits your site and your goals. 

            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Then we’ll do the heavy lifting, so you can focus on running the business.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Schedule a Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"onPageSEO1.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What are link building services?",
            answer: "Link building services involve strategy, outreach, and placement to secure relevant backlinks that support your SEO performance and authority.",
          },
          {
            question: "How do you decide which sites to target?",
            answer: "Involve strategy, outreach, and placement to secure relevant backlinks that support your SEO performance and authority.",
          },
          {
            question: "Do you offer local link building?",
            answer: "Yes. Local citations and geographically relevant link opportunities help improve visibility for location-based searches and multi-location businesses.",
          },
          {
            question: "Can you guarantee specific links or rankings?",
            answer: "While publishers and search engines cannot be controlled, we maintain strict quality standards and a consistent, structured link building process.",
          },
          {
            question: "How long does link building take to show results? ",
            answer: "Link building delivers cumulative benefits. Some improvements may appear early, while stronger results typically develop through consistent, long-term activity.",
          },
          {
            question: "Will this work alongside my existing SEO or content team?",
            answer: "Yes. We work alongside your internal team or agency partners to support your existing SEO and content strategy.",
          },
          {
            question: "What do you need from me to get started?",
            answer: "Yes. We work alongside your internal team or agency partners to support your existing SEO and content strategy.",
          },
        ]}
      />
    </Layout>
  );
};

export default linkBuilding;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "link-building" }) {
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
