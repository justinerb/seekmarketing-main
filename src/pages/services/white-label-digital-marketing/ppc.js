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

const whiteLabelPPC = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Professional & Scalable White Label PPC Services",
        subText: [
          "If your agency or in-house team needs reliable, scalable paid search capability without the overhead, Seek Marketing Partners offers white label PPC services that plug seamlessly into your offering.",
          "We manage campaign setup, bidding, creative testing, analytics, and reporting – all under your brand. You keep the client relationship while we deliver the white label PPC management expertise behind the scenes."
        ],
        button: {
          text: "Get a Free Consultation Today",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"What is White Label PPC?"}
        content={(
          <>
            <p>
              White label PPC means we run paid ads for your clients, but it all looks like it came from 
              your agency. You stay the main contact. We stay in the background. You get expert PPC work 
              without hiring a full in-house team.
            </p>
            <p>
              Here’s what that means in practice:
            </p>
            <InfinityList
              theme="dark"
              list={[
                { content: "We manage Google Ads, Shopping, Display, YouTube and paid social under your agency name." },
                { content: "We handle tracking, budgets, testing and compliance so you don’t have to." },
                { content: "We create reports that you can send straight to clients." },
                { content: "We keep you updated so you have the answers and look like a strategist in every call." },
              ]}
            />
            <p>
              You keep the client and the margin. We quietly deliver the results.
            </p>
          </>
        )}
        ctaText="Get a Free Consultation Today"
        image="whiteLabelPPC1.webp"
        images={images}
      />
      <SeoServicesSection
        header="What Our White Label PPC Services Deliver"
        subText={[
          "We provide full-lifecycle white label PPC services, from onboarding through optimisation to reporting. Key deliverables include:"
        ]}
        cards={[
          {
            header: "Campaign Strategy",
            content: "We develop tailored strategies across search, display, shopping, remarketing, and video channels. Our approach ensures your campaigns reach the right audience with maximum impact.",
            image: "DisplayAds.png"
          },
          {
            header: "Keyword Research & Targeting",
            content: "Comprehensive keyword research and precise audience targeting form the foundation of effective campaigns. We continuously test creatives to optimise performance.",
            image: "DisplayAds.png"
          },
          {
            header: "Bid & Budget Management",
            content: "We actively manage bids and pacing to maximise ROI while staying within budget. Conversion optimisation is integral to every decision we make.",
            image: "DisplayAds.png"
          },
          {
            header: "Landing Page & CRO Collaboration",
            content: `Our team provides landing page recommendations to improve user experience and conversion rates. We work collaboratively with your team to enhance <a href="https://www.forbes.com/councils/forbesbusinessdevelopmentcouncil/2023/09/05/the-strategic-position-of-a-cro--competitive-data/">CRO</a> efforts.`,
            image: "DisplayAds.png"
          },
          {
            header: "Reporting & Dashboards",
            content: "You receive detailed weekly and monthly reports presented via clean, brandable dashboards. This transparency keeps you informed and confident in campaign progress.",
            image: "DisplayAds.png"
          },
          {
            header: "Compliance & Tracking",
            content: `We handle compliance matters, <a href="https://martech.org/tag-management-care/">tag management</a>, and ensure accurate conversion tracking. This guarantees your campaigns meet industry standards and your data is reliable.`,
            image: "DisplayAds.png"
          },
        ]}
        images={images}
        ctaText={"Get a Free Consultation Today"}
      />
      <PPCApproachSection
        header="Our Direct, Proven Approach to White Label PPC Management"
        subText={[
          "We don’t chase vanity metrics. Our white label PPC services focus on measurable commercial outcomes – lower cost per acquisition, higher return on ad spend, and consistent month-on-month performance. For white label PPC management, we:",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "Audit existing accounts and identify quick wins.",
            image: "lead-flow-image"
          },
          {
            count: "2",
            content: "Build scalable campaign structures that support multiple client goals.",
            image: "wl-cro.webp"
          },
          {
            count: "3",
            content: "Establish measurement and reporting that informs both tactical changes and strategic planning.",
            image: "bingAds2.webp"
          },
          {
            count: "4",
            content: "Test ads, audiences, and landing pages rigorously, iterating only on what delivers results.",
            image: "whiteLabelPPC2.webp"
          },
        ]}
        ctaText="Get a Free Consultation Today"
      />
      <WhyChooseSection
        header="Why Choose Seek Marketing Partners"
        content={(
          <>
            <p>
              We’ve been in the agency world long enough to know what actually helps an agency 
              grow and what just burns time. When you choose Seek Marketing Partners as your white 
              label PPC agency, you’re not buying a freelancer on standby. You’re getting a senior 
              paid media team that knows how to operate under real pressure.
            </p>
            <p>
              We handle strategy, build, optimisation, tracking and reporting, and we do it in a 
              way that fits your process – not ours. You stay the lead contact, you keep the client, 
              and you keep the credit for the wins.
            </p>
            <p>
              We’re honest about performance, clear on money and focused on outcomes you can show 
              to your clients’ leadership. If something won’t move the needle, we don’t recommend it.
            </p>
          </>
        )}
        images={images}
        ctaText="Learn More About Us"
      />
      <WhatToDoSection
        header="Ready to Scale Your Paid Search Offering Without Hiring?"
        content={(
          <>
            <p>
              If you need dependable white label PPC services that let you keep the client, 
              expand your offering, and protect your margins, talk to Seek Marketing Partners. 
              We focus on measurable results and operate as a true extension of your team.
            </p>
            <p>
              Book a consultation and we’ll conduct a free intake audit for one client account – 
              no jargon, just quick wins and a clear, actionable plan. When you choose us as your 
              white label PPC agency, you gain clearer reporting, improved ROI, and a partner who 
              solves problems instead of creating them.
            </p>
          </>
        )}
        ctaLink1="/contact"
        ctaText1="Get a Free Consultation Today"
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What are the benefits of partnering with an expert PPC agency?",
            answer: "You get a senior PPC strategy without needing to hire full-time. We handle planning, optimisation, testing and reporting under your brand. That means better results for your clients, less time pressure on your team, and a stronger service offering you can confidently sell.",
          },
          {
            question: "How does white label PPC management work?",
            answer: "We act as your behind-the-scenes PPC department. You stay the client-facing contact, we build and manage the campaigns, fix tracking, optimise performance and produce reports you can forward. Your client sees you as the strategist. We do the work under your name.",
          },
          {
            question: "How do you access my clients’ Google Ads accounts?",
            answer: "We either request access via our agency manager account, or you add us with the right permissions. You stay the owner. We don’t lock you out, take control of billing or move accounts. You always keep full access and visibility.",
          },
          {
            question: "Will you have any contact with my white label clients?",
            answer: "Most agencies prefer to keep us fully invisible, and that’s standard. We brief you, you brief the client. If you ever want us on a call as “your PPC team,” we can do that,  but only if you request it.",
          },
          {
            question: "How much should I charge for white label Google Ads?",
            answer: "You control final pricing. Most agencies either apply a margin on top of our fee or bundle PPC into a wider retainer. We’ll give you performance proof, positioning angles and reporting packs so you can confidently justify your pricing and close the deal.",
          },
          {
            question: "How does invoicing work for white label PPC?",
            answer: "We invoice you, not your client. You bill your client however you choose. Ad spend is always paid directly by the client through their own ad account, so you’re never stuck fronting media costs or chasing reimbursement.",
          },
          {
            question: "Will my clients get a report every month?",
            answer: "Yes. We deliver reports and dashboards you can send as-is. They include spend, conversions, cost per lead/sale and next steps. We can also supply weekly highlights if you offer higher-touch retainers or need talking points for check-in calls.",
          },
          {
            question: "What if my client needs immediate changes to their Google Ads?",
            answer: "You tell us the change, and we action it within agreed response times. Need to pause the spend, update ad copy, react to stock issues or push an urgent promo? We handle that so you’re not scrambling after-hours to “fix it now.”",
          },
        ]}
      />
    </Layout>
  );
};

export default whiteLabelPPC;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "white-label-ppc" }) {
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
