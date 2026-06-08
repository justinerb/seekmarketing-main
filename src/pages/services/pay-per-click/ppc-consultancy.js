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

const ppcConsultancy = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Strategic PPC Consultancy That Drives Real Growth Advertising Agency: Turning Attention into Action",
        subText:
          "If your paid media is active but not delivering meaningful business results, it’s time to rethink your approach. At Seek Marketing Partners, our expert PPC consultancy combines deep platform knowledge with enterprise-grade analytics to eliminate wasted spend, enhance lead quality, and build a dependable growth engine tailored to your goals. is where attention turns into action. Seek Marketing Partners is a TikTok advertising agency, helping brands cut through the noise with data-led, creative ad campaigns that build awareness, drive conversions, and generate real growth and not just views. We transform engagement into measurable business results.",
        button: {
          text: "Get a Free PPC Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"What is PPC Consultancy?"}
        content={(
          <>
            <p>
              PPC consulting is the strategy and governance behind your paid media. 
              Instead of simply “running ads,” we review spend, simplify account structure, 
              fix tracking and build a roadmap that links paid activity directly to revenue. 
              The aim is to make your media measurable, defensible and scalable.
            </p>
            <p>
              When you work with Seek Marketing Partners, our AdWords and PPC consulting 
              typically includes:
            </p>
            <InfinityList
              theme="dark"
              list={[
                { content: "Analysing the current performance, wasted spend and missed demand." },
                { content: "Defining what a qualified lead or sale actually looks like for your business." },
                { content: "Mapping priority audiences, offers and messaging." },
                { content: "Building a controlled test plan, and leadership can sign off." },
              ]}
            />
            <p>
              The goal isn’t clicks. It’s commercial efficiency and confidence at board level.
            </p>
          </>
        )}
        ctaText="Get a Free PPC Consultation"
        image="whiteLabelPPC2.webp"
        images={images}
      />
      <SeoServicesSection
        header="Our PPC Consulting Services"
        subText={[
          "Your situation is unique; your plan should be too. Our PPC consulting services cover the full lifecycle from audit to scale, with the right specialists involved at every stage.",
        ]}
        cards={[
          {
            header: "Paid Media Strategy",
            content: `We look at your offer, target market and budget, then build a plan around real business goals – not just “getting traffic.” We decide who you should reach, what to say to them and how much it should cost.`,
            image: "DisplayAds.png"
          },
          {
            header: "Campaign Management",
            content: "We set up, run and improve paid search, shopping, social and display campaigns. We control budgets, keep naming and targeting clean, test what works and scale the ads that bring real leads and sales.",
            image: "DisplayAds.png"
          },
          {
            header: "Tracking, Analytics, and Reporting",
            content: "We fix broken tracking and link ad data to your pipeline. We build clear reports so you can see what you spent, what came back and which channels are doing the real work.",
            image: "DisplayAds.png"
          },
          {
            header: "Conversion Rate Optimisation",
            content: `We review <a href="https://support.google.com/google-ads/answer/14086?hl=en">landing pages</a>, forms and user flow to remove friction and get more people to take action. We run focused tests so more of your current traffic turns into calls, enquiries and sales – without increasing ad spend.`,
            image: "DisplayAds.png"
          },
          {
            header: "Commercial Analysis",
            content: "We turn campaign data into plain, useful answers. We highlight what’s profitable, what’s wasting money and what your ideal cost per lead should be, so decisions are based on revenue, not guesses. thrives on creativity, and our content does too. We produce native-style video ads that feel authentic, entertaining, and true to your brand. By testing visuals, hooks, and messaging, we create scroll-stopping ads that not only engage but inspire action – turning attention into real conversions and measurable growth.We ensure your ads complement other marketing channels, amplifying performance across SEO, PPC, and email. The result: a more cohesive digital strategy and stronger ROI across all platforms.",
            image: "DisplayAds.png"
          },
          {
            header: "Design and Copywriting",
            content: "We create ads, messaging and landing page content that match what your buyers want and how your brand should sound. We write to convert (clear offer, strong hook, obvious next step), then improve it using real results.",
            image: "DisplayAds.png"
          },
        ]}
        images={images}
        ctaText="Get a Free PPC Consultation"
      />
      <PPCApproachSection
        header="Our Approach at Seek Marketing Partners"
        subText={[
          "PPC success isn’t just about what you change, but when you change it. Our PPC consultancy process follows a deliberate order that protects revenue and ensures data stays reliable. Each step builds on the last, so your campaigns grow cleaner, smarter, and stronger over time.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We audit spend, tracking, targeting and messaging first, then rank problems by commercial impact and urgency.",
            image: "nationalSEO2.webp"
          },
          {
            count: "2",
            content: "We fix tracking, clean account structure and lock budgets so wasted spend stops before scaling campaigns.",
            image: "globalSEO1.webp"
          },
          {
            count: "3",
            content: "We run controlled tests on ads, offers and landing pages to prove lift before rolling changes wider.",
            image: "organicSEO3.webp"
          },
          {
            count: "4",
            content: "We scale what works, report in plain language, and repeat the cycle to drive steady, compounding growth.",
            image: "services-data-bg1.webp"
          },
        ]}
        ctaText="Get a Free PPC Consultation"
      />
      <WhyChooseSection
        header="Why Choose Seek Marketing Partners"
        content={(
          <>
            <p>
              At Seek Marketing Partners, we approach PPC consulting with a single aim: 
              scalable, profitable growth. You don’t need random tactics; you need a 
              repeatable acquisition model you can explain to senior stakeholders. We 
              prioritise clarity, cost control and long-term efficiency, especially for 
              multi-brand and multi-location organisations where consistency and governance 
              matter.
            </p>
            <p>
              Our senior specialists operate across search, shopping, display, video and paid 
              social. We build the operating system behind your channels (tracking, targeting, 
              creative direction and test cadence), then tie performance back to qualified 
              pipeline, conversion velocity and revenue contribution.
            </p>
            <p>
              When you choose PPC consultancy, you should expect direct guidance, transparent 
              reporting and a strategy built around commercial impact – not surface-level 
              vanity metrics.
            </p>
          </>
        )}
        images={images}
        ctaText="Learn More About Us"
      />
      <WhatToDoSection
        header="Plan Your Next PPC Wins"
        content={(
          <>
            <p>
              Ready to reset and scale? Book a 20‑minute discovery call and we’ll map your biggest 
              opportunities, risks and next steps. If you want a PPC consultancy that’s transparent, 
              accountable and built around your KPIs, let’s talk today.
            </p>
          </>
        )}
        ctaLink1="/contact"
        ctaText1="Get a Free PPC Consultation"
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What is PPC consultancy, and when do I need it?",
            answer: "PPC consultancy is expert guidance on how to run paid media in a way that protects budget and grows revenue. You need it when spend is high but results are unclear, leads are poor quality, reporting doesn’t line up with sales, or internal teams are stretched and guessing.",
          },
          {
            question: "Why should I hire a PPC consultant?",
            answer: "A PPC consultant gives you senior-level strategy without hiring a full-time head. You get auditing, direction and accountability. We identify wasted spend, fix tracking, define what a good lead actually looks like and build a realistic growth plan you can explain to stakeholders and finance. is one of the most powerful platforms for engagement and discovery. It helps brands build visibility, shape consumer perception, and drive meaningful conversions.",
          },
          {
            question: "What’s included in PPC consulting services?",
            answer: `PPC consulting usually covers spend audits, account clean-up, tracking and attribution fixes, audience and keyword strategy, landing page and messaging recommendations, test planning and reporting. The goal is to align paid activity with pipeline, cost per acquisition and revenue targets – not just “get more clicks.”`,
          },
          {
            question: "Is AdWords consulting still relevant with Google Ads?",
            answer: `Yes. “AdWords” was renamed <a href="https://support.google.com/google-ads/answer/6319?hl=en-GB">Google Ads</a>, but the need for expert control hasn’t changed. You still need someone who understands bidding models, match types, conversion signals, Performance Max behaviour and policy limits – and can tie that back to qualified leads and profit, not vanity metrics.`,
          },
        ]}
      />
    </Layout>
  );
};

export default ppcConsultancy;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "ppc-consultancy" }) {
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
