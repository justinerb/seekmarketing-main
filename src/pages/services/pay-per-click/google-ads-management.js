import React from "react";
import { Link } from "gatsby";
import Layout from "../../../components/Layout";

import InfinityIcon from "../../../components/InfinityIcon";

import ServicesHeroTemplate from "../../../components/Services/ServicesHeroTemplate";
import WhyAdvertisingSection from "../../../components/Services/PPCServices/WhyAdvertisingSection";
import SeoServicesSection from "../../../components/Services/PPCServices/SeoServicesSection";
import PPCApproachSection from "../../../components/Services/PPCServices/PPCApproachSection";
import WhyChooseSection from "../../../components/Services/PPCServices/WhyChooseSection";
import WhatToDoSection from "../../../components/Services/PPCServices/WhatToDoSection";

import Faqs from "../../../components/Faqs";
import InfinityList from "../../../components/InfinityList";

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

const googleAdsManagement = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Data-Driven Google Ads Management Services in the UK",
        subText:
          "Most agencies can set up Google Ads. But few can make them perform at scale. At Seek Marketing Partners, we deliver Google Ads management services built for measurable performance, scalability, and return on investment. As an agency with proven expertise in Google Ads management, we help established businesses turn paid search into a consistent, predictable source of growth.",
        button: {
          text: "Get a Google Ads Management Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"The Common Issues with Managing Google Ads"}
        content={(
          <>
            <p>
              Many businesses pour thousands into Google Ads each month without
              seeing meaningful ROI. Here’s what usually goes wrong:
            </p>
            <InfinityList
              theme="dark"
              list={[
                { title: "Wasted Budget:", content: "Poor structure, broad keywords, and inefficient bidding waste spend fast. Without professional AdWords management services, you’re paying for clicks that never turn into conversions." },
                { title: "Overcomplicated Campaigns:", content: "Enterprises often manage multiple products, regions, and customer segments. Without proper account architecture, ads become chaotic, performance drops, and costs rise." },
                { title: "Ad Fatigue and Rising Competition:", content: "Audiences stop responding when your ads stay the same. Without constant testing and optimisation, competitors win the clicks and the customers." },
                { title: "Poor Channel Integration:", content: "You shouldn’t rely on Google Ads alone. Without alignment with SEO, social, and email, you lose valuable synergy across your digital channels." },
                { title: "Policy and Platform Updates:", content: "Google changes its advertising rules and tools frequently. With dedicated experts for AdWords management in the UK, you stay compliant, agile, and ahead of the curve." },
              ]}
            />
          </>
        )}
        ctaText="Get a Google Ads Management Consultation"
        image="googleAds1.webp"
        images={images}
      />
      <SeoServicesSection
        header="What to Expect from Our Google Ads Management Services"
        subText={[
          "Seek Marketing Partners delivers more than ad management. We provide a scalable performance system built on precision and strategy. Our Google Ads campaigns are engineered to attract, convert, and retain customers while delivering measurable ROI."
        ]}
        cards={[
          {
            header: "High-Intent Traffic Growth",
            content: "We focus on searches that matter most, driving qualified traffic aligned with your business objectives.",
            image: "DisplayAds.png"
          },
          {
            header: "Conversion-Optimised Campaigns",
            content: "Each ad and landing page is tested and refined to improve engagement and increase conversion rates.",
            image: "DisplayAds.png"
          },
          {
            header: "Improved ROI",
            content: "We optimise bidding, audience segments, and creative assets to maximise returns and minimise wasted spend.",
            image: "DisplayAds.png"
          },
          {
            header: "Scalable Growth Framework",
            content: "Our campaigns evolve with your business, supporting market expansion and new product launches seamlessly.",
            image: "DisplayAds.png"
          },
          {
            header: "Integrated Channel Performance",
            content: "We connect paid search with your SEO and content strategies to create a unified growth engine.",
            image: "DisplayAds.png"
          },
          {
            header: "Full Transparency & Control",
            content: "From reporting to budget management, you’ll always have clarity, insight, and confidence in your results.",
            image: "DisplayAds.png"
          },
        ]}
        ctaText="Get a Google Ads Management Consultation"
        images={images}
      />
      <PPCApproachSection
        header="Our Approach to Google Ads Management"
        subText={[
          "Our process is simple: analyse, refine, and scale. Every campaign starts with data, strategy, and a clear understanding of your business goals. We identify what’s working, remove what’s not, and build a performance framework designed for consistent, measurable growth.",
          "Everything we do is focused on outcomes. From keyword targeting to creative testing and optimisation, every action we take is intentional.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We start with a comprehensive account audit to identify inefficiencies and build a strategy tailored to your objectives.",
            image: "ecommerce3.webp"
          },
          {
            count: "2",
            content: "We design scalable, precisely segmented campaigns that maximise relevance, control spend, and drive high-intent traffic.",
            image: "localSEO2.webp"
          },
          {
            count: "3",
            content: "Our team refines targeting, creatives, and bidding daily to boost conversions, reduce costs, and sustain long-term performance.",
            image: "nationalSEO2.webp"
          },
          {
            count: "4",
            content: "You get clear reports, actionable data, and regular reviews, ensuring full visibility and measurable business growth.",
            image: "nationalSEO3.webp"
          },
        ]}
        ctaText="Get a Google Ads Management Consultation"
      />
      <WhyChooseSection
        header="Why Choose Seek Marketing Partners"
        content={(
          <>
            <p>
              As a trusted Google Ads management agency, we combine analytics,
              creative strategy, and years of real-world experience to deliver
              high-performing campaigns for enterprise-level clients.
            </p>
            <p>
              We don’t hide behind jargon. We show you what works and why. Our
              team handles everything from complex bidding structures to multi-market
              campaigns, turning your ad spend into tangible business growth.
            </p>
          </>
        )}
        images={images}
        ctaText="Learn More About Us"
      />
      <WhatToDoSection
        header="Ready to Take Your Google Ads Further?"
        content={(
          <>
            <p>
              If your Google Ads campaigns aren’t delivering the results you expect,
              it’s time to take control. Seek Marketing Partners is an experienced
              AdWords management agency in the UK, specialising in performance-driven
              strategies that turn ad spend into measurable growth. We analyse every
              click, keyword, and conversion to uncover wasted spend and hidden
              opportunities.
            </p>
            <p>
              Our team combines data insights with strategic optimisation to deliver
              consistent ROI, higher-quality leads, and scalable results. Whether you’re
              restructuring existing campaigns or starting fresh, we’ll help your business
              achieve stronger visibility, smarter performance, and sustainable long-term
              growth through Google Ads.
            </p>
          </>
        )}
        ctaLink1="/contact"
        ctaText1="Get a Google Ads Management Consultation"
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What do your Google Ads management services include?",
            answer: "Our services cover everything from account audits and keyword research to campaign setup, optimisation, and reporting. We handle every step to ensure your ads deliver measurable performance and ROI.",
          },
          {
            question: "How do you improve underperforming Google Ads campaigns?",
            answer: "We begin with a full account audit to identify inefficiencies, wasted spend, and missed opportunities. Then we refine targeting, ad copy, and bidding strategies to boost conversions and lower costs.",
          },
          {
            question: "Can Google Ads work for both B2B and B2C businesses?",
            answer: "Yes! Google Ads is highly effective for both. We tailor campaigns to your audience type, ensuring the right message reaches the right people at the right time.",
          },
          {
            question: "How long does it take to see results from Google Ads management services?",
            answer: "Most clients begin seeing measurable improvements within the first few weeks of optimisation. However, long-term growth and ROI typically strengthen over several months of continuous refinement.",
          },
          {
            question: "Do I need a large budget to use Google Ads effectively?",
            answer: "Not necessarily. Our team designs campaigns that fit your budget while prioritising efficiency and return on investment, regardless of spend level.",
          },
          {
            question: "How will I know if my Google Ads are performing well?",
            answer: "You’ll receive clear, transparent reports showing key metrics like clicks, conversions, and ROI. We provide actionable insights so you always understand what’s working and what’s being optimised.",
          },
        ]}
      />
    </Layout>
  );
};

export default googleAdsManagement;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "google-ads-management" }) {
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
