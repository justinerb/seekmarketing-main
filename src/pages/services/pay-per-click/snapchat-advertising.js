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

const snapchatAdvertising = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Boost Leads and Sales with Snapchat Ads Agency",
        subText: [
          "Seek Marketing Partners is a full-service pay-per-click marketing agency offering expert Snapchat advertising services for ambitious brands. We help you reach the right people, at the right moment, with creative that actually turns views into clicks, leads, and sales.",
        ],
        button: {
          text: "Get a Free Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"What is Snapchat Advertising and Why Do I Need It?"}
        content={(
          <>
            <p>
              Snapchat advertising allows you to place full-screen, vertical video and image ads directly in front of people who are already watching, scrolling, and sharing with friends. Instead of hoping they find you elsewhere, you meet them where their attention really is.
            </p>
            <p>
              Without a clear strategy, it’s easy to burn budget on impressions that never turn into action. Working with a specialist Snapchat advertising agency like Seek Marketing Partners provides you with structured campaigns, accurate tracking, and creatives designed for performance – not just views.
            </p>
          </>
        )}
        ctaText="Get a Free Consultation"
        image="snapchatPPC1.webp"
        images={images}
      />
      <SeoServicesSection
        header="Our Snapchat Advertising Services"
        subText={[
          "At Seek Marketing Partners, our Snapchat advertising service includes everything, from strategy and creative to daily optimisation and transparent reporting.",
        ]}
        cards={[
          {
            header: "Strategy & Account Setup",
            content: "We structure campaigns, objectives, and account architecture so your Snapchat activity is aligned with commercial goals and set up correctly from day one.",
            image: "DisplayAds.png"
          },
          {
            header: "Audience Targeting",
            content: "We define and refine audiences using interests, behaviors, locations, and demographics to reach people most likely to engage, swipe up, and convert.",
            image: "DisplayAds.png"
          },
          {
            header: "Ad Creative Production",
            content: `We produce <a href="https://www.forbes.com/sites/forbescommunicationscouncil/2018/02/02/the-rise-of-vertical-video-how-top-brands-are-adopting-a-new-content-format/">thumb-stopping vertical videos</a> and images tailored to Snapchat, matching your brand while clearly communicating the offer and next step.`,
            image: "DisplayAds.png"
          },
          {
            header: "Pixel & Conversion Tracking",
            content: "We implement, test, and maintain the Snapchat pixel and events so you can accurately track key actions and optimise against meaningful outcomes.",
            image: "DisplayAds.png"
          },
          {
            header: "Full-Funnel Management",
            content: "We build and manage campaigns across awareness, consideration, and conversion, ensuring audiences see the right message at each stage of the buyer journey.",
            image: "DisplayAds.png"
          },
          {
            header: "A/B Testing",
            content: "We routinely test creatives, audiences, bids, and placements, using meaningful results to double down on winners and reduce wasted spend.",
            image: "DisplayAds.png"
          },
          {
            header: "Retargeting & Lookalikes",
            content: "We re-engage warm audiences and build high-quality lookalikes from converters, turning past engagement into a steady stream of qualified traffic.",
            image: "DisplayAds.png"
          },
          {
            header: "Reporting & Insights",
            content: "We turn campaign data into clear, jargon-free reporting that highlights performance, learnings, and practical recommendations for next steps.",
            image: "DisplayAds.png"
          },
        ]}
        ctaText="Get a Free Consultation"
        images={images}
      />
      <PPCApproachSection
        header="Our Proven Approach to Snapchat Advertising"
        subText={[
          "We treat Snapchat as a performance channel, not a playground. Our approach combines audience insight, creative testing, and rigorous measurement so every decision is led by data and aligned with your commercial goals.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            title: "Discovery & Goal Setting",
            content: "We map out your objectives, audiences, and offers so Snapchat supports your wider marketing and revenue targets.",
            image: "nationalSEO1.webp"
          },
          {
            count: "2",
            title: "Audience & Creative Blueprint",
            content: "We define who to reach, how to segment them, and what creative angles will earn attention and action.",
            image: "localSEO2.webp"
          },
          {
            count: "3",
            title: "Test, Learn & Scale",
            content: "We run controlled tests across audiences, bids, and creatives, then scale what works while cutting wasted spend fast.",
            image: "PPC-Approach-3.png"
          },
          {
            count: "4",
            title: "Transparent Reporting & Iteration",
            content: "We share straightforward reports and action plans, then refine strategy so performance improves month after month.",
            image: "nationalSEO2.webp"
          },
        ]}
        ctaText="Get a Free Consultation"
      />
      <WhyChooseSection
        header="Why Choose Us as Your Snapchat Ads Agency?"
        content={(
          <>
            <p>
              Most brands know their audience lives on Snapchat but struggle to turn views and swipes into consistent, measurable revenue.
            </p>
            <p>
              At Seek Marketing Partners, as a specialist Snapchat advertising agency, we connect your offers with the right audiences through smart targeting, strong creative, and clear, commercially focused targets.
            </p>
            <p>
              You get senior-level strategy, hands-on management, and honest reporting from a team that treats your budget like our own. No smoke and mirrors—just accountable performance and a clear view of what Snapchat is really delivering.
            </p>
          </>
        )}
        images={images}
        ctaText="About Us"
        ctaLink="/about"
      />
      <WhatToDoSection
        header="Ready To Drive Online Growth? Talk To Us"
        content={(
          <>
            <p>
              Ready to see what Snapchat could do for your pipeline? Talk to our team today and book a consultation to review your goals, challenges, and growth opportunities.
            </p>
          </>
        )}
        ctaText1="View Our Case Studies"
        ctaLink1="/digital-marketing-case-studies"
        ctaText2="Get a Free Consultation"
        ctaLink2="/contact"
      />
      <Faqs
        faqTitle={"FAQs about Snapchat Advertising"}
        faqData={[
          {
            question: "How does advertising on Snapchat work?",
            answer: `Snapchat ads appear between or alongside organic content as full-screen vertical formats. You choose your objective, audience, placements, and budget, then run campaigns through <a href="https://businesshelp.snapchat.com/s/article/global-navigation?language=en_GB">Snapchat Ads Manager</a>.`,
          },
          {
            question: "How can Snapchat advertising services help?",
            answer: "Snapchat advertising can increase brand awareness, drive traffic, and generate leads or sales by reaching highly engaged users with creative built for mobile, vertical viewing.",
          },
          {
            question: "How much does it cost to advertise on Snapchat?",
            answer: "Snapchat uses an auction model, so costs vary by industry, audience, and competition. You can start with modest daily budgets, then scale as you see profitable results.",
          },
          {
            question: "Is Snapchat ad management suitable for small businesses?",
            answer: "Yes. With the right targeting, creative, and budget controls, Snapchat ads can work for small businesses as well as larger brands, especially those targeting younger demographics.",
          },
        ]}
      />
    </Layout>
  );
};

export default snapchatAdvertising;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "snapchat-advertising" }) {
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
