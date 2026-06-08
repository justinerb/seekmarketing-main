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

const facebookAdvertising = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Your Strategic Facebook Ads Agency for UK Enterprise Growth",
        subText:
          "Seek Marketing Partners is a UK-based Facebook ads agency helping enterprise-level companies turn ad spend into measurable growth. Our campaigns are built on strategy, analytics, and experience. By combining precise data insights with Meta’s advanced ad technology, we deliver campaigns that attract, convert, and retain your most valuable customers.",
        button: {
          text: "Get a Facebook Advertising Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"The Challenges of Managing Facebook Ads at Scale"}
        content={(
          <>
            <p>
              Running Facebook campaigns for enterprise brands is complex.
              With multiple audiences and markets, even small mistakes can
              waste budget fast. That’s where Seek Marketing Partners steps
              in. We’re a Facebook ads agency in the UK built for structure,
              precision, and measurable ROI.
            </p>
            <InfinityList
              theme="dark"
              list={[
                { title: "Inefficient Budget Use:", content: "Poor setup and weak targeting drain spend. We optimise bidding, placements, and audiences so every pound works harder." },
                { title: "Complex Audience Targeting:", content: "Enterprise campaigns need precision. We segment by intent, behaviour, and demographics to reach high-value prospects." },
                { title: "Ad Fatigue and Competition:", content: "Standing out in crowded feeds takes strategy. Our creative testing and storytelling keep engagement strong." },
                { title: "Cross-Channel Integration:", content: `Facebook works best as part of a system. We align <a href="https://business.meta.com/?locale=en_UK">Meta ads</a> with SEO, email, and search for unified performance.` },
                { title: "Platform Changes:", content: "Facebook evolves fast. We stay ahead of updates to maintain compliance, relevance, and your competitive edge." },
              ]}
            />
            <p>
              <span className="font-bold">Our goal?</span> Predictable, scalable ROI from every campaign.
            </p>
          </>
        )}
        ctaText="Get a Facebook Advertising Consultation"
        image="facebookAds1.webp"
        images={images}
      />
      <SeoServicesSection
        header="What to Expect from Our Facebook Advertising Services"
        subText={[
          "Partnering with Seek Marketing Partners means working with a specialist ads agency that’s driven by data and committed to tangible outcomes. We don’t just run campaigns. We build profit engines for your brand."
        ]}
        cards={[
          {
            header: "Increased Qualified Traffic",
            content: "Our targeting strategies attract high-intent users who are already primed to convert. You’ll see more relevant traffic and stronger engagement from audiences that matter most.",
            image: "DisplayAds.png"
          },
          {
            header: "Improved Conversion Rates",
            content: "Better targeting, stronger messaging, and tested creatives translate into more conversions. Every ad is crafted with one goal: turning clicks into customers.",
            image: "DisplayAds.png"
          },
          {
            header: "Higher ROI and Lower Wasted Spend",
            content: "As an experienced Facebook ads agency based in the UK, we make every penny count. By analysing performance data daily, we cut inefficiencies and focus your investment where it delivers maximum impact.",
            image: "DisplayAds.png"
          },
          {
            header: "Scalable Campaigns Built for Growth",
            content: "Your campaigns should evolve as your business does. Whether it’s entering new markets or launching new products, our Facebook advertising agency structure allows fast scaling without losing control or quality.",
            image: "DisplayAds.png"
          },
          {
            header: "Integrated Marketing Impact",
            content: "We ensure your ads complement other marketing channels, amplifying performance across SEO, PPC, and email. The result: a more cohesive digital strategy and stronger ROI across all platforms.",
            image: "DisplayAds.png"
          },
          {
            header: "Transparent Insights for Smarter Decisions",
            content: "We provide actionable insights, not vague summaries. With Seek Marketing Partners, you always know where your money goes – and what it’s delivering.",
            image: "DisplayAds.png"
          },
        ]}
        images={images}
      />
      <PPCApproachSection
        header="Our Approach: Expert-Led Facebook Ads Management"
        subText={[
          "As a leading Facebook ads agency in the UK, we focus on structure, testing, and analytics to drive continuous growth. Our process is built around strategy and scalability, ensuring every campaign we manage aligns with your wider business objectives.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We start by analysing your ad account, audience data, and performance history to identify inefficiencies.",
            image: "services-image1.webp"
          },
          {
            count: "2",
            content: "We build layered campaigns that align with your customer journey, intent, and location, ensuring your ads reach the right people at the right time for maximum impact.",
            image: "wl-cro.webp"
          },
          {
            count: "3",
            content: "Through continuous testing and refinement, we improve performance and reduce costs. Every element is optimised for measurable results.",
            image: "offPageSEO1.webp"
          },
          {
            count: "4",
            content: "We provide real-time performance insights and adapt quickly to market changes, ensuring clarity, accountability, and sustained growth from every campaign.",
            image: "nationalSEO3.webp"
          },
        ]}
        ctaText="Get a Facebook Advertising Consultation"
      />
      <WhyChooseSection
        header="Why Choose Seek Marketing Partners"
        content={(
          <>
            <p>
              Businesses need more than creative ideas. They need precision, accountability,
              and growth that scales. That’s what we deliver. As a data-driven Facebook ads
              agency in the UK, we translate analytics into results, giving you a clear path
              from investment to impact.
            </p>
            <p>
              We’ve built our reputation on smart strategy and transparent collaboration. Our
              clients trust us because we speak their language: measurable outcomes, clear
              reporting, and campaigns that perform.
            </p>
            <p>
              When you work with Seek Marketing Partners, you get more than Facebook advertising 
              – you get a long-term growth partner.
            </p>
          </>
        )}
        images={images}
        ctaText="Learn More About Us"
      />
      <WhatToDoSection
        header="Ready to Elevate Your Facebook Advertising?"
        content={(
          <>
            <p>
              If your current Facebook campaigns aren’t delivering the performance your brand 
              deserves, it’s time to take control. Seek Marketing Partners is a trusted Facebook 
              ads agency in the UK, helping enterprise and B2B brands turn ad spend into measurable 
              growth. We combine data-driven strategy, creative precision, and continuous 
              optimisation to maximise ROI and reduce wasted budget. 
            </p>
            <p>
              Whether you’re scaling an established brand or restructuring underperforming campaigns, 
              our tailored approach delivers consistent, predictable results. Partner with Seek Marketing 
              Partners and transform your Facebook advertising into a sustainable, high-performing 
              growth channel.
            </p>
          </>
        )}
        ctaLink1="/contact"
        ctaText1="Get a Facebook Advertising Consultation"
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What does a Facebook ads agency do?",
            answer: "A Facebook ads agency manages every aspect of your Meta advertising, from strategy and creative development to targeting and optimisation. At Seek Marketing Partners, we build data-driven campaigns that attract, convert, and retain your most valuable customers.",
          },
          {
            question: "Why should we work with an agency specialising in Meta ads?",
            answer: "Managing Facebook campaigns at scale requires expertise, structure, and precision. Our agency helps large businesses reduce wasted spend, improve targeting accuracy, and achieve measurable ROI across multiple markets.",
          },
          {
            question: "How does Seek Marketing Partners improve Facebook ad performance?",
            answer: `We combine in-depth audits, advanced <a href="https://www.researchgate.net/publication/330568352_Posting_blocking_double_profiles_audience_segmentation_on_Facebook">audience segmentation</a>, and ongoing creative testing to maximise results. Every campaign is refined using real-time performance data to ensure continuous growth and efficiency.`,
          },
          {
            question: "Can you help with cross-channel marketing?",
            answer: "Yes. We integrate Facebook advertising with SEO, PPC, and email strategies to create a cohesive marketing ecosystem. This unified approach amplifies reach, strengthens brand messaging, and improves overall campaign performance.",
          },
          {
            question: "How often are Facebook campaigns optimised?",
            answer: "Campaigns are reviewed and adjusted weekly for maximum efficiency. We analyse targeting, creative elements, and bidding strategies to maintain strong performance and keep costs under control.",
          },
          {
            question: "What results can I expect from your agency?",
            answer: "Expect increased qualified traffic, higher conversion rates, and stronger ROI from every campaign. Our focus is on scalable, measurable growth that turns Facebook into a predictable profit engine for your business.",
          },
        ]}
      />
    </Layout>
  );
};

export default facebookAdvertising;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "facebook-advertising" }) {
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
