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

const tiktokAdvertising = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "TikTok Advertising Agency: Turning Attention into Action",
        subText:
          "TikTok is where attention turns into action. Seek Marketing Partners is a TikTok advertising agency, helping brands cut through the noise with data-led, creative ad campaigns that build awareness, drive conversions, and generate real growth and not just views. We transform engagement into measurable business results.",
        button: {
          text: "Get a TikTok Advertising Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"Why Most Brands Get TikTok Wrong"}
        content={(
          <>
            <p>
              TikTok has massive potential, but many businesses still miss the mark. 
              The platform moves fast – and without a strategy, it’s easy to waste 
              time and budget chasing trends that don’t translate into sales.
            </p>
            <p>
              Here’s what usually goes wrong, and how our advertising agency helps 
              fix these common TikTok ad issues:
            </p>
            <InfinityList
              theme="dark"
              list={[
                { title: "No clear strategy:", content: "Most brands post aimlessly. We create structured, goal-driven strategies that align directly with your broader digital objectives. TikTok should drive revenue, not random reach." },
                { title: "Off-brand creative:", content: "TikTok content has its own language. We create videos that feel native to the platform while staying true to your brand identity." },
                { title: "Wasted ad spend:", content: "Without testing and proper targeting, budgets disappear quickly. We use data and audience insights to optimise every penny." },
                { title: "Limited in-house capacity:", content: "If your team can’t keep up with fast trends, we become your dedicated TikTok ads agency – managing everything from creative to analytics." },
                { title: "Disconnected marketing:", content: "TikTok shouldn’t sit in isolation. We integrate your campaigns with SEO, PPC, and content strategies for consistent, cross-channel growth." },
              ]}
            />
          </>
        )}
        ctaText="Get a TikTok Advertising Consultation"
        image="tiktokAds1.webp"
        images={images}
      />
      <SeoServicesSection
        header="What You Get with Our TikTok Marketing Services"
        subText={[
          "At Seek Marketing Partners, we help brands transform TikTok engagement into measurable business growth.",
          "Our marketing services for TikTok blend data, creativity, and strategic targeting to attract the right audiences and drive conversions. Each campaign is tailored to your goals, ensuring every impression, click, and view delivers lasting value and ROI.",
        ]}
        cards={[
          {
            header: "Performance That Drives Results",
            content: `We create TikTok campaigns built for performance. Every ad is designed to exceed benchmarks and prove its worth. From impressions to conversions, we track each step of the <a href="https://online.hbs.edu/blog/post/customer-journey-map">customer journey</a> so you see exactly how TikTok drives engagement, leads, and real revenue growth for your brand.`,
            image: "DisplayAds.png"
          },
          {
            header: "Growth That Scales",
            content: "Our TikTok strategies go beyond trends to build sustainable growth. We focus on scalable content systems and data-led optimisation to expand your reach over time. Whether you’re launching new campaigns or nurturing existing audiences, our approach ensures consistent follower growth, improved visibility, and stronger performance across every stage of your marketing funnel.",
            image: "DisplayAds.png"
          },
          {
            header: "Smarter Spend, Stronger ROI",
            content: "We optimise every pound spent to deliver maximum return. By combining performance tracking, continuous testing, and full-funnel insights, we ensure your TikTok campaigns are both efficient and effective. This approach helps you minimise wasted spend, improve conversion rates, and maintain a clear link between your investment and business outcomes.",
            image: "DisplayAds.png"
          },
          {
            header: "Reporting That’s Actually Useful",
            content: "Forget confusing dashboards. Our reporting is simple, transparent, and actionable. Each report highlights the metrics that matter most to your business, showing how campaigns perform against your KPIs. You’ll receive clear insights, monthly summaries, and strategic recommendations designed to keep your TikTok advertising improving month after month.",
            image: "DisplayAds.png"
          },
          {
            header: "Creative That Converts",
            content: "TikTok thrives on creativity, and our content does too. We produce native-style video ads that feel authentic, entertaining, and true to your brand. By testing visuals, hooks, and messaging, we create scroll-stopping ads that not only engage but inspire action – turning attention into real conversions and measurable growth.We ensure your ads complement other marketing channels, amplifying performance across SEO, PPC, and email. The result: a more cohesive digital strategy and stronger ROI across all platforms.",
            image: "DisplayAds.png"
          },
          {
            header: "Advanced Targeting & Optimisation",
            content: `Precision drives performance. We leverage TikTok’s advanced ad tools (from lookalike audiences to <a href="https://ads.tiktok.com/help/article/behavior-targeting">behaviour-based targeting</a>) to reach users most likely to convert. Combined with real-time optimisation and continuous data analysis, your campaigns stay efficient, relevant, and consistently ahead of audience trends.`,
            image: "DisplayAds.png"
          },
        ]}
        images={images}
        ctaText="Get a TikTok Advertising Consultation"
      />
      <PPCApproachSection
        header="How We Approach TikTok Advertising "
        subText={[
          "We don’t rely on guesswork. Every TikTok campaign we build is guided by research, creative alignment, and constant optimisation. Our process ensures your content connects, converts, and scales.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We align your TikTok activity with your commercial goals and marketing funnel, building a roadmap for performance and scale.",
            image: "localSEO2.webp"
          },
          {
            count: "2",
            content: "We design videos that capture attention fast and blend seamlessly with the feed, while showing your brand’s authenticity.",
            image: "tiktokAds2.webp"
          },
          {
            count: "3",
            content: "We combine creative insight with advanced audience segmentation to reach the people most likely to convert.",
            image: "nationalSEO1.webp"
          },
          {
            count: "4",
            content: "We treat TikTok as a performance channel, not just a social platform. That means constant iteration, data-backed decisions, and transparent reporting.",
            image: "fintech2.webp"
          },
        ]}
        ctaText="Get a TikTok Advertising Consultation"
      />
      <WhyChooseSection
        header="Why Choose Seek Marketing Partners"
        content={(
          <>
            <p>
              TikTok isn’t just another social platform. It’s the engine of today’s attention 
              economy. Partnering with Seek Marketing Partners means gaining a TikTok advertising 
              agency that combines creativity with strategy to deliver meaningful, lasting impact.
            </p>
            <p>
              Why brands choose us:
            </p>
            <InfinityList 
              theme="dark"
              list={[
                { content: "Proven success running TikTok campaigns for growth-focused brands" },
                { content: "Expert creative and strategy teams that move at TikTok speed" },
                { content: "Transparent communication and results you can measure" },
                { content: "Integration with your broader marketing ecosystem for consistency" },
              ]}
            />
            <p>
              Whether you’re a challenger brand or an established leader, we’ll help you turn TikTok 
              into a reliable source of growth.
            </p>
          </>
        )}
        images={images}
        ctaText="Learn More About Us"
      />
      <WhatToDoSection
        header="Ready for the Next Steps?"
        content={(
          <>
            <p>
              TikTok is where your next customers already are. You just need the right strategy to reach 
              them. Partner with Seek Marketing Partners, a results-driven TikTok advertising agency, and 
              we’ll help you build campaigns that capture attention, convert consistently, and scale 
              sustainably.
            </p>
            <p>
              With our advertising services for TikTok, you’ll gain more than reach and real business results. 
              Ready to grow on TikTok? Let’s make it happen.
            </p>
          </>
        )}
        ctaLink1="/contact"
        ctaText1="Get a TikTok Advertising Consultation"
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What does a TikTok advertising agency do?",
            answer: "A TikTok advertising agency manages every stage of your ad campaigns – from strategy and creative development to targeting and optimisation. Our goal is to help your business reach the right audience and achieve measurable growth.",
          },
          {
            question: "Why are TikTok ads important for brands?",
            answer: "TikTok is one of the most powerful platforms for engagement and discovery. It helps brands build visibility, shape consumer perception, and drive meaningful conversions.",
          },
          {
            question: "Can TikTok advertising work for my business?",
            answer: "TikTok’s advanced targeting tools make it effective for both products and services. We tailor campaigns to your goals, ensuring your ads reach audiences most likely to convert.",
          },
          {
            question: "How do you measure TikTok performance?",
            answer: "We track key metrics like ROAS, engagement rate, and conversion value through detailed reporting dashboards. This gives you full transparency and insight into every campaign’s impact.",
          },
          {
            question: "How often are campaigns optimised?",
            answer: "Campaigns are reviewed and optimised weekly to maintain consistent performance. We refine creative, targeting, and budgets based on live data and trend shifts.",
          },
        ]}
      />
    </Layout>
  );
};

export default tiktokAdvertising;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "tiktok-advertising" }) {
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
