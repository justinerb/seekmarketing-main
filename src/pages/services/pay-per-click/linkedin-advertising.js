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

const linkedinAdvertising = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Expert LinkedIn Ads Agency That Drives B2B Growth",
        subText:
          "LinkedIn advertising is one of the most effective ways to reach professionals and decision-makers where they’re most active. With precise targeting and measurable insights, it helps your brand connect with people who have the power to act. For B2B companies, partnering with a reputable LinkedIn ads agency transforms spend into tangible business growth – driving increased visibility, leads, and ROI.",
        button: {
          text: "Get a LinkedIn Advertising Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"Why LinkedIn Advertising Is Essential for B2B Brands"}
        content={(
          <>
            <p>
              LinkedIn is the leading platform for professional networking and B2B 
              engagement. It’s where decision-makers, executives, and industry specialists 
              connect, share insights, and evaluate new business opportunities. With expert 
              LinkedIn ads management, your brand can reach high-value prospects, build 
              authority within your niche, and generate qualified leads that drive real 
              pipeline growth.
            </p>
            <p>
              Partnering with a UK-based LinkedIn ads agency gives your campaigns a strategic 
              edge. We combine data intelligence, creative precision, and continuous optimisation 
              to help you capture attention from the people who matter most to your business.
            </p>
            <InfinityList
              theme="dark"
              list={[
                { title: "Targeted Reach:", content: `Connect with professionals based on role, seniority, company size, and industry – ideal for <a href="https://www.techtarget.com/searchcustomerexperience/feature/What-is-account-based-marketing-The-ultimate-ABM-guide">account-based marketing</a>.` },
                { title: "Qualified Leads:", content: "Engage decision-makers and influencers with tailored messaging that drives genuine business interest." },
                { title: "Budget Efficiency:", content: "Allocate spend strategically with campaign data that identifies top-performing audiences." },
                { title: "Brand Authority:", content: "Build credibility and thought leadership in front of your target market." },
                { title: "Measurable ROI:", content: "Track conversions, leads, and cost per opportunity to prove marketing impact." },
              ]}
            />
            <p>
              Whether you’re scaling a B2B startup or optimising enterprise-level lead generation, 
              LinkedIn advertising delivers the precision, control, and credibility needed to grow 
              your brand and sales pipeline effectively.
            </p>
          </>
        )}
        ctaText="Get a LinkedIn Advertising Consultation"
        image="linkedIn2.webp"
        images={images}
      />
      <SeoServicesSection
        header="What You Get from Our LinkedIn Ads Agency"
        subText={[
          "At Seek Marketing Partners, we help B2B and enterprise brands turn LinkedIn into a powerful lead generation engine. As a trusted LinkedIn ads agency in the UK, we combine audience insights, creative precision, and data-led performance strategies to deliver measurable pipeline growth.",
          "Each campaign is aligned with your business goals and buyer journey, ensuring every click counts.",
        ]}
        cards={[
          {
            header: "LinkedIn Ads Management",
            content: `We manage your LinkedIn advertising from strategy to optimisation, ensuring campaigns perform across every stage of the funnel. From ad creation and <a href="https://business.linkedin.com/marketing-solutions/success/marketing-terms/ab-testing#what-is-ab-testing">A/B</a> testing to ongoing performance analysis, we focus on generating qualified leads and tangible business results.`,
            image: "DisplayAds.png"
          },
          {
            header: "Sponsored Content Campaigns",
            content: "Our sponsored content strategies position your brand as a thought leader within your industry. We craft high-impact posts that drive engagement, spark conversations, and keep your business front-of-mind with the professionals who matter most.",
            image: "DisplayAds.png"
          },
          {
            header: "LinkedIn Lead Gen Forms",
            content: "We streamline lead capture with high-converting, pre-filled forms that make it effortless for prospects to connect. Each campaign is optimised to deliver sales-ready leads directly to your CRM, improving both efficiency and lead quality.",
            image: "DisplayAds.png"
          },
          {
            header: "Message & Conversation Ads",
            content: "Engage prospects in a more personal way with targeted LinkedIn inbox campaigns. Our message and conversation ads open meaningful one-to-one interactions, nurturing relationships and accelerating the path from interest to conversion.",
            image: "DisplayAds.png"
          },
          {
            header: "Dynamic & Personalised Ads",
            content: "We use LinkedIn’s dynamic ad formats to create personalised experiences that resonate with each viewer. By incorporating profile details like job title or company, we increase relevance, engagement, and response rates.",
            image: "DisplayAds.png"
          },
          {
            header: "Retargeting & Account-Based Campaigns",
            content: "Our retargeting and ABM strategies reconnect with decision-makers who have already shown intent. We build multi-touch campaigns that nurture these prospects, strengthen brand recall, and convert warm audiences into high-value opportunities.",
            image: "DisplayAds.png"
          },
        ]}
        ctaText="Get a LinkedIn Advertising Consultation"
        images={images}
      />
      <PPCApproachSection
        header="Our Approach: Audience-Focused, Performance-Driven"
        subText={[
          "Our LinkedIn advertising services turn professional attention into measurable results. We align your strategy with sales goals and audience intent, then execute with creative precision and continuous optimisation – driving qualified leads, stronger pipelines, and clear ROI.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We analyse your objectives, audience, and customer journey to craft a LinkedIn strategy aligned with your business goals.",
            image: "nationalSEO1.webp"
          },
          {
            count: "2",
            content: "Campaigns are continuously refined through testing, data analysis, and weekly optimisation to maintain peak performance.",
            image: "linkedIn1.webp"
          },
          {
            count: "3",
            content: "We leverage LinkedIn’s advanced targeting tools and audience segmentation to reach decision-makers who matter most.",
            image: "PPC-Approach-3.png"
          },
          {
            count: "4",
            content: "Every campaign is designed to generate qualified leads and measurable outcomes, supported by clear, transparent reporting.",
            image: "lead-flow-image.webp"
          },
        ]}
        ctaText="Get a LinkedIn Advertising Consultation"
      />
      <WhyChooseSection
        header="Why Choose Seek Marketing Partners"
        content={(
          <>
            <p>
              Seek Marketing Partners is a trusted LinkedIn ads agency for enterprise 
              and B2B brands. We understand complex sales cycles and how to reach true 
              decision-makers with precision. 
            </p>
            <p>
              Every campaign is bespoke – built around your audience, goals, and industry 
              data. Our platform experts leverage LinkedIn’s full potential to maximise ROI, 
              supported by transparent communication and clear reporting. 
            </p>
            <p>
              We measure what matters – leads, conversions, and revenue. From ambitious 
              startups to established enterprises, leading brands trust us to transform 
              LinkedIn into a consistent, scalable channel for growth.
            </p>
          </>
        )}
        images={images}
        ctaText="Learn More About Us"
      />
      <WhatToDoSection
        header="Contact Us Today to Get Started"
        content={(
          <>
            <p>
              LinkedIn advertising isn’t just another channel. It’s a strategic tool for 
              building credibility, capturing high-quality leads, and generating revenue. 
              Partnering with Seek Marketing Partners, a leading UK-based ads agency, 
              gives your business a measurable edge in B2B marketing.
            </p>
            <p>
              Our customised LinkedIn ads management solutions ensure your campaigns perform 
              at every stage of the funnel, from visibility to conversion.
            </p>
            <p>
              Ready to transform your ad spend into sustainable growth?  Let’s build a LinkedIn 
              strategy that delivers measurable results.
            </p>
          </>
        )}
        ctaLink1="/contact"
        ctaText1="Get a LinkedIn Advertising Consultation"
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What is LinkedIn advertising, and how does it work?",
            answer: "LinkedIn advertising allows businesses to reach professionals based on industry, job title, and company size. It’s ideal for generating qualified leads and building brand authority within professional networks.",
          },
          {
            question: "Why is LinkedIn advertising important for B2B marketing?",
            answer: "It connects brands with verified professionals in a trusted business environment. This targeted approach improves lead quality, engagement, and overall conversion potential.",
          },
          {
            question: "How does your advertising agency measure ad success on Linkedin?",
            answer: "We track KPIs that directly impact revenue, such as conversion rate, cost per lead, and ROI. Our focus is always on measurable performance, not vanity metrics.",
          },
          {
            question: "Can LinkedIn ads work for smaller businesses?",
            answer: "Yes! LinkedIn advertising is scalable for businesses of any size or budget. We tailor every campaign to your growth goals and audience potential.",
          },
          {
            question: "How often do you optimise campaigns?",
            answer: "Campaigns are reviewed weekly to ensure consistent performance and cost efficiency. We refine audience targeting, creative assets, and bidding strategies based on live data.",
          },
          {
            question: "What’s the ideal budget for LinkedIn ads?",
            answer: "Budgets depend on your audience size, objectives, and competitiveness within your sector. We create budget plans that balance cost efficiency with strong, measurable returns.",
          },
        ]}
      />
    </Layout>
  );
};

export default linkedinAdvertising;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "linkedin-advertising" }) {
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
