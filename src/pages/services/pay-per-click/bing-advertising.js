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

const bingAdvertising = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Boost & Drive Revenue with a Bing Advertising Agency",
        subText:
          "As a performance-led Bing advertising agency, we help turn Microsoft Advertising into a reliable revenue channel through precise targeting, stronger ad messaging, and continuous performance optimisation.",
        button: {
          text: "Get a Free Bing Ads Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"Why Bing Advertising Still Matters for Growth"}
        content={(
          <>
            <p>
              Most businesses pour budget into Google, then miss the incremental demand sitting on Microsoft’s search network. Advertisers who diversify can capture incremental opportunities and reach audiences across Bing, Yahoo, and Microsoft’s partner placements.
            </p>
            <p>
              Most businesses pour budget into Google, then miss the incremental demand sitting on Microsoft’s search network. Advertisers who diversify can capture incremental opportunities and reach audiences across Bing, Yahoo, and Microsoft’s partner placements.
            </p>
          </>
        )}
        ctaText="Get a Free Bing Ads Consultation"
        image="bingAds3.webp"
        images={images}
      />
      <SeoServicesSection
        header="What’s Included in Our Bing Ads Services"
        subText={[
          "Our services are built for speed, clarity, and measurable revenue impact. Here’s what you get when you work with a specialist Bing PPC agency like us."
        ]}
        cards={[
          {
            header: "Account Audit & Setup  ",
            content: "We audit your Microsoft Advertising account, fix structural and tracking gaps, and set up campaigns designed for clean reporting and scalable performance.",
            image: "DisplayAds.png"
          },
          {
            header: "Keyword Research",
            content: "We research high-intent search terms, map them to your offers, and build keyword strategies designed to attract qualified traffic.",
            image: "DisplayAds.png"
          },
          {
            header: "Ad Copy Creation & Optimisation",
            content: "We write persuasive ads, test messaging variations, and refine copy based on performance data to improve engagement and conversion potential.",
            image: "DisplayAds.png"
          },
          {
            header: "Bing Shopping Ads",
            content: "We build and optimise Shopping campaigns, improving feed quality and campaign structure to increase efficiency and support stronger conversion performance.",
            image: "DisplayAds.png"
          },
          {
            header: "Targeting & Bid Optimisation",
            content: "We refine audience targeting, locations, devices, and bidding strategies to improve efficiency and maximise return on ad spend.",
            image: "DisplayAds.png"
          },
          {
            header: "Reporting & Analytics",
            content: "We track key performance metrics such as cost per lead, conversion rate, and return on ad spend, translating results into clear, decision-ready insights.",
            image: "DisplayAds.png"
          },
        ]}
        images={images}
        ctaText={"Get a Free Bing Ads Consultation"}
      />
      <PPCApproachSection
        header="Our Approach to Bing Ads Management"
        subText={[
          "As an expert Bing Ads Agency, we don’t “set and forget” campaigns. We build a structured plan, launch with intent, and continuously optimise based on performance data.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            title: "Diagnose the opportunity",
            content: "We review your market, competitors, and current account performance to identify opportunities for improvement and reduce inefficient spend.",
            image: "bingAds2.webp"
          },
          {
            count: "2",
            title: "Build clean campaign structure",
            content: "We create tightly themed campaigns and ad groups so performance is easier to measure, manage, and optimise.",
            image: "bingAds1.webp"
          },
          {
            count: "3",
            title: "Optimise for real outcomes",
            content: "We refine keywords, ad creatives, audience targeting, and bids to improve efficiency and increase conversion potential.",
            image: "ineff-lead-quality-image.webp"
          },
          {
            count: "4",
            title: "Report with clarity",
            content: "You see what’s driving performance and where improvements are needed, supported by clear reporting and actionable insights.",
            image: "services-data-bg1.webp"
          },
        ]}
        ctaText="Get a Free PPC Consultation"
      />
      <WhyChooseSection
        header="Why Choose Us as Your Bing Advertising Agency?"
        content={(
          <>
            <p>
              Bing can be a powerful growth channel, but only when managed strategically rather than treated as an afterthought.
            </p>
            <p>
              At Seek Marketing Partners, our Bing Ads services are built on specialist-led management, transparent reporting, and business-focused performance measurement. We provide clear insight into what’s working, what isn’t, and what actions come next.
            </p>
            <p>
              If you want a Microsoft Ads agency that’s focused on measurable business outcomes, our approach is designed to support sustainable growth.
            </p>
          </>
        )}
        images={images}
        ctaText="Learn More About Us"
      />
      <WhatToDoSection
        header="Ready to Scale Microsoft Advertising?"
        content={(
          <>
            <p>
              Let’s turn Bing and Microsoft Advertising into a consistent pipeline for leads and sales, supported by ongoing optimisation and transparent reporting.
            </p>
          </>
        )}
        ctaLink1="/contact"
        ctaText1="Get a Free Bing Ads Consultation"
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "Is Bing advertising the same as Microsoft Advertising?",
            answer: "Microsoft Advertising, formerly known as Bing Ads, is the platform. It’s often referred to as “Bing advertising” because ads appear across Bing and Microsoft’s wider search and partner network.",
          },
          {
            question: "Where do my ads actually show?",
            answer: "Bing campaigns can reach users across Bing, Yahoo, and partner placements within Microsoft’s network.",
          },
          {
            question: "How do Bing Ads work?",
            answer: "Microsoft Advertising operates on a pay-per-click model: you bid on relevant searches, your ad may appear, and you pay when someone clicks through to your website.",
          },
          {
            question: "Is Bing worth doing if we already run Google Ads?",
            answer: "Many advertisers use Microsoft Advertising alongside Google Ads to reach additional audiences, increase visibility, and capture incremental demand.",
          },
          {
            question: "Can Microsoft Ads targeting be more specific?",
            answer: "Microsoft Advertising offers advanced targeting options, including LinkedIn profile targeting for certain campaign types, which can help refine audience reach.",
          },
          {
            question: "How do you measure success?",
            answer: "We focus on business outcomes such as cost per lead, conversion rate, and return on ad spend, then report performance with clear, decision-ready insights.",
          },
        ]}
      />
    </Layout>
  );
};

export default bingAdvertising;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "bing-advertising" }) {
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
