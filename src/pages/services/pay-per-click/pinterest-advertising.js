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

const pinterestAdvertising = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Boost Sales with a Pinterest Advertising Agency",
        subText: [
          "Seek Marketing Partners is a full-service pay-per-click marketing agency offering expert Pinterest advertising services for serious brands. We help you turn casual scrollers into ready-to-buy customers with data-led campaigns that actually move the needle.",
          "From strategy to reporting, we handle every stage so your team can stay focused on running the business while we drive measurable growth from Pinterest."
        ],
        button: {
          text: "Get a Free Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"What is Pinterest Advertising and Why Do I Need It?"}
        content={(
          <>
            <p>
              Pinterest advertising lets you place highly visual, targeted ads directly in front of people who are already planning what to buy next. Instead of interrupting them, you appear as inspiration while they actively search, save, and compare ideas.
            </p>
            <p>
              Without a structured Pinterest strategy, you risk leaving <a href="https://www.seoptimer.com/blog/high-intent-keywords/">high-intent traffic</a>, sales, and brand visibility on the table. Partnering with a specialist Pinterest advertising agency like Seek Marketing Partners gives you clear targeting, creative that fits the platform, and campaigns tuned for ROI, not just clicks.
            </p>
          </>
        )}
        ctaText="Get a Free Consultation"
        image="pinterestPPC1.webp"
        images={images}
      />
      <SeoServicesSection
        header="Our Pinterest Advertising Services"
        subText={[
          "Our Pinterest advertising service is built as a fully managed, end-to-end solution. We handle everything, so you always know how Pinterest is contributing to your bottom line. Here’s what’s included",
        ]}
        cards={[
          {
            header: "Audience & Keyword Research",
            content: "We analyze your existing data, search behavior, and Pinterest trends to define high-intent audiences and keyword themes that underpin every campaign decision.",
            image: "DisplayAds.png"
          },
          {
            header: "Campaign Strategy",
            content: "We map clear objectives, funnel stages, budgets, and messaging so Pinterest supports your wider marketing plan and drives measurable, commercially relevant outcomes.",
            image: "DisplayAds.png"
          },
          {
            header: "Ad Creation",
            content: "We design scroll-stopping, on-brand pin creatives and write keyword-optimised copy that fits naturally into the feed while still prompting users to click and take action.",
            image: "DisplayAds.png"
          },
          {
            header: "Landing Page Optimisation",
            content: `We review and refine your landing pages to reduce friction, align messaging with ad promises, and <a href="https://support.google.com/google-ads/answer/2404198?hl=en-GB">improve conversion rates</a> from Pinterest traffic.`,
            image: "DisplayAds.png"
          },
          {
            header: "Conversion Tracking Setup",
            content: "We implement and test Pinterest tags and conversion events, ensuring your campaigns are optimised against the metrics that actually matter to the business.",
            image: "DisplayAds.png"
          },
          {
            header: "Ad Management",
            content: "We monitor performance daily, adjust bids and budgets, refine audiences, and pause underperformers so your spend flows into the strongest opportunities.",
            image: "DisplayAds.png"
          },
          {
            header: "Ongoing Testing & Optimization",
            content: "We continuously test creatives, formats, audiences, and placements, using meaningful data to improve performance over time, not just in the first month.",
            image: "DisplayAds.png"
          },
          {
            header: "Reporting & Analysis",
            content: "We deliver clear, honest reports that translate campaign data into commercial insight, highlighting wins, issues, and next steps for sustainable growth.",
            image: "DisplayAds.png"
          },
        ]}
        ctaText="Get a Free Consultation"
        images={images}
      />
      <PPCApproachSection
        header="Our Proven Approach to Pinterest Advertising"
        subText={[
          "We don’t treat Pinterest as a vanity channel. We treat it as a performance engine. Our approach combines audience insight, creative testing, and rigorous measurement so every decision is based on data, not guesswork.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            title: "Discovery & Goal Alignment",
            content: "We clarify your commercial goals, understand your buyers, and define the role Pinterest should play in your wider marketing mix.",
            image: "globalSEO3.webp"
          },
          {
            count: "2",
            title: "Audience & Keyword Blueprint",
            content: "We build audience segments and keyword themes that mirror how your ideal customers search, save, and plan on Pinterest.",
            image: "onPageSEO2.webp"
          },
          {
            count: "3",
            title: "Creative & Offer Development",
            content: "We design and test scroll-stopping creatives and offers that feel native to Pinterest while still pushing users toward action.",
            image: "onPageSEO1.png"
          },
          {
            count: "4",
            title: "Continuous Optimisation & Reporting",
            content: "We refine bids, audiences, and creatives based on performance data and share clear, honest reporting so you always know what’s working.",
            image: "nationalSEO2.webp"
          },
        ]}
        ctaText="Get a Free Consultation"
      />
      <WhyChooseSection
        header="Why Choose Us as Your Pinterest Advertising Agency?"
        content={(
          <>
            <p>
              Most brands know Pinterest has potential, but struggle to turn saves and clicks into reliable revenue. That’s where we come in.
            </p>
            <p>
              As a specialist Pinterest ads agency, Seek Marketing Partners connects the dots between your products, your audiences, and the moments they’re ready to act. We focus on sales, not vanity metrics.
            </p>
            <p>
              You get senior-level strategy, hands-on campaign management, and transparent reporting from a team that treats your budget like our own. No smoke and mirrors, just accountable performance.
            </p>
          </>
        )}
        images={images}
        ctaText="About Us"
        ctaLink="/about"
      />
      <WhatToDoSection
        header="Start Getting More From Pinterest Today"
        content={(
          <>
            <p>
              Ready to see what Pinterest can really do for your brand? Speak to our team today and book a consultation to review your goals, current performance, and growth opportunities.
            </p>
          </>
        )}
        ctaText1="View Our Case Studies"
        ctaLink1="/digital-marketing-case-studies"
        ctaText2="Get a Free Consultation"
        ctaLink2="/contact"
      />
      <Faqs
        faqTitle={"FAQs about Pinterest Advertising"}
        faqData={[
          {
            question: "How do Pinterest ads work?",
            answer: "Pinterest ads appear in users’ home feeds, search results, and related pins. You choose objectives, audiences, and budgets, then promote high-quality pins so they’re shown to people most likely to save, click, and convert. advertising allows businesses to reach professionals based on industry, job title, and company size. It’s ideal for generating qualified leads and building brand authority within professional networks.",
          },
          {
            question: "How do I create a Pinterest ad?",
            answer: "In Pinterest Ads Manager, you select a campaign objective, define your audience and budget, then choose or upload pins as ad creatives. From there, you set bids, tracking, and launch your campaign.",
          },
          {
            question: "How much do Pinterest ads cost?",
            answer: "Pinterest uses an auction model, so costs vary by industry, audience, and competition. You can start with modest daily budgets, then scale once you see consistent results and profitable cost-per-action.",
          },
          {
            question: "How do I get noticed on Pinterest?",
            answer: "Consistent pinning, strong visuals, relevant keywords, and optimized boards all help. Paid campaigns accelerate this by putting your best content in front of users already searching for products like yours.",
          },
          {
            question: "How do I promote my business on Pinterest?",
            answer: "You can combine organic content with paid campaigns. Share helpful, inspirational pins, then use Pinterest ads to boost key products, seasonal offers, and lead magnets to highly targeted audiences.",
          },
          {
            question: "What are the best practices for Pinterest ads?",
            answer: "Use clear, vertical visuals, strong hooks, and keyword-rich descriptions. Test multiple creatives, audiences, and formats, and keep a close eye on downstream metrics like add-to-cart and purchases, not just clicks.",
          },
        ]}
      />
    </Layout>
  );
};

export default pinterestAdvertising;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "pinterest-advertising" }) {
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
