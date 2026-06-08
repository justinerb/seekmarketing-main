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

const lawFirmPPC = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "UK Law Firm PPC Services That Bring New Cases",
        subText: [
          "Seek Marketing Partners is a full-service PPC advertising agency offering tailored PPC services for law firms. We target high-intent searches, cut wasted spend, and turn clicks into enquiries - so you win more of the cases you actually want.",
        ],
        button: {
          text: "Get a Free Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"How Our PPC Strategies Deliver New Cases to Your Law Firm"}
        content={(
          <>
            <p>
              Partnering with a specialised law firm PPC agency means gaining fast, measurable growth. We build campaigns that target high-intent clients actively seeking legal help, maximise conversions, and deliver strong returns on investment.
            </p>
            <p>
             Every ad is crafted with precision, guided by data and legal industry insight to drive real business results. You’ll see exactly where your budget goes and how it turns into consistent enquiries and new cases for your firm.
            </p>
            <p>
             Speak to our PPC specialists today and start turning your advertising spend into a steady flow of new cases.
            </p>
          </>
        )}
        ctaText="Get a Free Consultation"
        image="localSEO2.webp"
        images={images}
      />
      <SeoServicesSection
        header="Law Firm PPC Services We Offer"
        subText={[
          "At Seek Marketing Partners, we provide PPC services for lawyers that drive results throughout the client journey, from initial search to consultation. Explore our core services below to see how we can help your firm grow through paid advertising.",
        ]}
        cards={[
          {
            header: "Google Ads Management",
            content: "We create and manage Google Ads campaigns to place your firm prominently in search results, targeting relevant legal keywords to attract high-intent clients and generate consistent new enquiries.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/google-ads-management/"
          },
          {
            header: "Bing Ads Management",
            content: "We run Bing Ads to reach clients beyond Google, mirroring your best Google campaigns and tapping into a typically less competitive platform that can deliver additional leads more efficiently.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/bing-advertising/"
          },
          {
            header: "Facebook Advertising",
            content: "We create Facebook ad campaigns to connect with people in their newsfeeds and generate quality enquiries, continually testing and refining content to deliver real leads - not just likes.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/facebook-advertising/"
          },
          {
            header: "LinkedIn Advertising",
            content: "Our LinkedIn campaigns reach decision-makers by targeting specific industries and job titles, generating high-quality B2B leads and cementing your firm’s authority with corporate clients.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/linkedin-advertising/"
          },
          {
            header: "Instagram Advertising",
            content: "We showcase your firm on Instagram with visual ads targeted to relevant audiences, boosting engagement and turning followers into new enquiries.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/instagram-advertising/"
          },
          {
            header: "TikTok Advertising",
            content: "We create eye-catching TikTok video ads to reach a broad audience quickly, building brand awareness for your firm and building brand awareness and supporting enquiry generation.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/tiktok-advertising/"
          },
        ]}
        ctaText="Get a Free Consultation"
        images={images}
      />
      <PPCApproachSection
        header="Our Law Firm PPC Approach"
        subText={[
          "Our team develops PPC campaigns tailored to your law firm’s goals and practice areas. We use data-driven insights to refine targeting and continuously adjust bids and ads to maximise conversions and ROI. Each campaign is closely monitored and optimised so your ads reach the right clients at the right time, delivering measurable growth in enquiries and new cases.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We design campaigns around your firm’s specific objectives and practice areas to drive engagement, conversions, and growth.",
            image: "globalSEO3.webp"
          },
          {
            count: "2",
            content: "Campaigns are continuously optimised to improve performance, eliminate wasteful spend, and maximise your ROI.",
            image: "onPageSEO2.webp"
          },
          {
            count: "3",
            content: "We leverage each advertising platform’s strengths to reach the right prospects with precision and intent.",
            image: "onPageSEO1.png"
          },
          {
            count: "4",
            content: "Every action focuses on meaningful results – more enquiries and new cases – with clear reporting to show your ROI.",
            image: "nationalSEO2.webp"
          },
        ]}
        ctaText="Get a Free Consultation"
      />
      <WhyChooseSection
        header="Why Choose Us as Your Law Firm PPC Agency?"
        content={(
          <>
            <p>
              At Seek Marketing Partners, we don’t just run ads – we build performance. Our data-driven approach uses precise targeting and constant optimisation to turn your ad spend into measurable growth.
            </p>
            <p>
              We combine creative marketing with legal industry insight to craft campaigns that stand out and convert. Before we launch, we dive into your firm to uncover unique opportunities and address any issues that could hinder results.
            </p>
            <p>
              Our team continually refines your campaigns using data and insight to maximise performance, <a href="https://www.shopify.com/uk/enterprise/blog/how-to-increase-conversion-rate">boost conversion rates</a>, and drive sustainable growth for your practice. You get more qualified leads and an agency partner invested in your success.
            </p>
          </>
        )}
        images={images}
        ctaText="Meet The Team"
        ctaLink="/about"
      />
      <WhatToDoSection
        header="Start Bringing in New Cases with PPC Today"
        content={(
          <>
            <p>
              Ready to turn your marketing budget into new cases? Speak with our PPC specialists today and get a tailored strategy that brings more enquiries, higher returns, and measurable results to your firm.
            </p>
          </>
        )}
        ctaText1="View Our Case Studies"
        ctaLink1="/digital-marketing-case-studies"
        ctaText2="Get a Free Consultation"
        ctaLink2="/contact"
      />
      <Faqs
        faqTitle={"FAQs about Law Firm PPC"}
        faqData={[
          {
            question: "What is PPC and why is it important for law firms?",
            answer: "PPC, also known as pay-per-click, is an online advertising model where your firm pays only when someone clicks your ad. It matters for law firms because it provides immediate visibility on search engines and targets people actively seeking legal services, resulting in quick, high-quality enquiries.",
          },
          {
            question: "Which PPC advertising channels work best for law firms?",
            answer: "Google Ads and Microsoft Bing Ads are the top PPC channels, since people search for legal services on search engines. Social media PPC on LinkedIn or Facebook can also generate leads by targeting specific audiences. Additionally, remarketing campaigns help re-engage visitors to your site.",
          },
          {
            question: "Is PPC cost-effective for solicitors?",
            answer: "Yes, if it’s managed properly. Legal keywords can be pricey, but PPC lets you set your budget and only pay for clicks. By targeting the right terms and optimising campaigns, law firms often see a strong return on investment – with the right targeting and optimisation, PPC can deliver a return that justifies the advertising cost.",
          },
          {
            question: "How do you measure success in a law firm PPC campaign?",
            answer: `We focus on metrics tied directly to new clients. Key measures include the number of conversions (enquiries from your ads), cost per conversion (how much you spend per lead), and your <a href="https://corporatefinanceinstitute.com/resources/valuation/return-on-ad-spend-guide-finance/">return on ad spend</a>. In short, success means your PPC campaigns are bringing in new cases at a cost that makes sense for your firm.`,
          },
          {
            question: "How quickly will we see results from PPC?",
            answer: "PPC ads can go live quickly, allowing you to start generating clicks and early enquiries shortly after launch. Clear performance trends usually emerge within the first few weeks as data is gathered and campaigns are optimised.",
          },
          {
            question: "Can PPC work for any legal practice area?",
            answer: "Yes. PPC can be effective for virtually any legal practice area. We tailor campaigns to your specific services with relevant keywords and audience targeting. Even in very competitive fields (where clicks cost more), a well-optimised PPC strategy can still deliver valuable client enquiries.",
          },
        ]}
      />
    </Layout>
  );
};

export default lawFirmPPC;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "law-firm-ppc" }) {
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
