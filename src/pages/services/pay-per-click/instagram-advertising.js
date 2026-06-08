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

const instagramAdvertising = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Instagram Marketing Agency: Building Brands That Perform",
        subText:
          "Instagram is one of the most powerful platforms for discovery, connection, and conversion. As a data-led Instagram marketing agency, Seek Marketing Partners helps enterprise brands cut through the noise with strategies that drive measurable growth – not just likes and follows. From Reels and Stories to ads and shopping features, we turn engagement into business impact. ",
        button: {
          text: "Get an Instagram Advertising Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"The Challenges of Instagram Marketing for Enterprise Brands"}
        content={(
          <>
            <p>
              Instagram offers an opportunity at scale, but managing it effectively is a complex task.
              Without expert support from a specialised Instagram marketing agency, even top brands
              struggle to maintain visibility, consistency, and conversion performance.
            </p>
            <p className="font-bold">
              Here’s where most campaigns fall short, and how we help fix them:
            </p>
            <InfinityList
              theme="dark"
              list={[
                { title: "Constant algorithm updates:", content: "Instagram’s changing algorithm can bury even great content. We adapt fast, keeping your Reels, Stories, and posts visible and relevant." },
                { title: "Content overload:", content: "With millions of posts daily, it’s easy to get lost. Our creative team produces thumb-stopping visuals that stand out in competitive feeds." },
                { title: "Underperforming ad spend:", content: "If your ad performance is flat, poor targeting is usually to blame. As an experienced Instagram ads agency, we optimise audience segmentation, creative rotation, and placement for maximum ROI." },
                { title: "Disconnected marketing efforts:", content: "Instagram shouldn’t exist in isolation. We integrate your campaigns with SEO, PPC, and other digital strategies to create a unified brand experience." },
                { title: "Ecommerce complexity:", content: "Instagram Shopping is powerful when set up properly. We streamline catalogue setup, tagging, and checkout flow to turn your profile into a revenue channel." },
              ]}
            />
          </>
        )}
        ctaText="Get an Instagram Advertising Consultation"
        image="instagramAds1.webp"
        images={images}
      />
      <SeoServicesSection
        header="What You Can Expect from Our Instagram Marketing Agency"
        subText={[
          "Working with Seek Marketing Partners means partnering with an Instagram marketing agency that’s focused on long-term results. Every campaign we run is measurable, scalable, and designed to strengthen your brand presence across all of Instagram’s touchpoints."
        ]}
        cards={[
          {
            header: "Increased Brand Awareness",
            content: "We position your brand in front of high-value audiences ready to engage. Our campaigns boost recognition and keep your business top of mind.",
            image: "DisplayAds.png"
          },
          {
            header: "Higher Engagement Rates",
            content: `Our creative team blends trend insights, <a href="https://www.forbes.com/councils/forbestechcouncil/2024/10/02/using-visual-storytelling-to-future-proof-marketing-strategies/">visual storytelling</a>, and strategic timing to build stronger connections. The result? More comments, saves, shares, and authentic interactions.`,
            image: "DisplayAds.png"
          },
          {
            header: "Improved ROI from Ads",
            content: "As a performance-focused Instagram ads agency, we maximise every penny of your ad spend. Whether your goal is sales, lead generation, or app installs, we deliver clear ROI.",
            image: "DisplayAds.png"
          },
          {
            header: "More Conversions & Sales",
            content: `We don’t just grow audiences – we convert them. With smart CTAs, retargeting, and <a href="https://help.instagram.com/191462054687226/">Instagram Shopping</a> integration, we turn engagement into measurable sales.`,
            image: "DisplayAds.png"
          },
          {
            header: "Scalable Campaigns",
            content: "As a full-service IG marketing agency, we create frameworks that grow with your business. Whether you’re expanding product lines or new markets, we’ll scale your campaigns with precision.",
            image: "DisplayAds.png"
          },
          {
            header: "Data-Led Decision Making",
            content: "We provide detailed performance reports with actionable insights – not vanity metrics. You’ll always know where your budget is going and what it’s delivering.",
            image: "DisplayAds.png"
          },
        ]}
        images={images}
        ctaText="Get an Instagram Advertising Consultation"
      />
      <PPCApproachSection
        header="Our Approach: Insight-Led, Creative-Driven, and Results-Focused"
        subText={[
          "At Seek Marketing Partners, we combine data and creativity to deliver Instagram marketing that actually converts. We don’t chase fleeting trends; we build scalable systems grounded in research, strategy, and performance.",
          "Every campaign starts with understanding your audience and ends with measurable outcomes that strengthen your brand’s presence and ROI.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We analyse your audience, competitors, and market trends to uncover growth opportunities and define your creative direction.",
            image: "globalSEO3.webp"
          },
          {
            count: "2",
            content: "We craft a tailored Instagram strategy aligned with your goals – whether that’s brand awareness, engagement, or conversions.",
            image: "nationalSEO2.webp"
          },
          {
            count: "3",
            content: "We create high-impact visuals, Reels, and Stories designed to capture attention and communicate your brand identity effectively.",
            image: "instagramAds2.webp"
          },
          {
            count: "4",
            content: "We continuously monitor performance, optimise campaigns, and deliver transparent reports so you always know what’s driving results.",
            image: "nationalSEO3.webp"
          },
        ]}
        ctaText="Get an Instagram Advertising Consultation"
      />
      <WhyChooseSection
        header="Why Choose Seek Marketing Partners"
        content={(
          <>
            <p>
              Partnering with Seek Marketing Partners, a UK-based Instagram advertising agency, 
              gives you access to platform specialists, proven systems, and measurable results.
            </p>
            <p>
              Why top brands choose us:
            </p>
            <InfinityList 
              theme="dark"
              list={[
                { content: "Proven experience managing enterprise-level Instagram campaigns" },
                { content: "Expert creative and ad management teams focused on ROI" },
                { content: "Fully integrated marketing approach across digital channels" },
                { content: "Transparent communication, continuous reporting, and measurable performance" },
              ]}
            />
            <p>
              We’re not here to chase likes. We’re here to build brands that last.
            </p>
          </>
        )}
        images={images}
        ctaText="Learn More About Us"
      />
      <WhatToDoSection
        header="What To Do Next"
        content={(
          <>
            <p>
              Instagram is where your customers spend time, and where your brand should stand out. Partner 
              with Seek Marketing Partners, a data-driven Instagram advertising agency in the UK, and let’s 
              turn your Instagram presence into a profit centre.
            </p>
            <p>
              With our Instagram advertising services, you’ll get more than visibility. You’ll gain conversions, 
              community, and a competitive edge.
            </p>
            <p>
              Ready to scale your brand on Instagram? Let’s build a strategy that delivers growth, not just 
              engagement.
            </p>
          </>
        )}
        ctaLink1="/contact"
        ctaText1="Get an Instagram Advertising Consultation"
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What does an Instagram marketing agency do?",
            answer: "An Instagram marketing agency manages your brand’s strategy, content, advertising, and analytics to grow your audience and drive measurable ROI. At Seek Marketing Partners, we plan every move around your goals and data. From creative direction to reporting, every detail is designed to deliver results that scale.",
          },
          {
            question: "Why should large brands invest in Instagram advertising?",
            answer: "Instagram connects you with highly engaged audiences ready to discover and buy. Paid campaigns let you target by demographics, interests, and behaviour, turning attention into conversions. For established brands, it’s one of the most powerful platforms for sustained visibility and measurable growth.",
          },
          {
            question: "Can you manage both organic and paid Instagram campaigns?",
            answer: "Yes, we manage both organic content and paid advertising for complete consistency across your brand. Our team handles post scheduling, creative strategy, and ad optimisation under one plan. This ensures your organic engagement supports your paid performance for maximum impact.",
          },
          {
            question: "How do you measure success on Instagram?",
            answer: "We track what actually matters – reach, engagement, conversions, and cost efficiency. Each campaign’s performance is analysed through data dashboards and clear reporting. You’ll always know how your content and ads contribute to growth and ROI.",
          },
          {
            question: "How often are campaigns optimised?",
            answer: "We review performance daily and refine campaigns weekly to maintain efficiency and momentum. Adjustments to creative, targeting, and budgets are made based on what the data shows. This constant optimisation ensures your campaigns stay relevant and competitive.",
          },
        ]}
      />
    </Layout>
  );
};

export default instagramAdvertising;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "instagram-advertising" }) {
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
