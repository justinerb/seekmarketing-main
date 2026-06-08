import React from "react";

import WebDevHeroSection from "../../../components/Services/WebDevelopmentServices/WebDevHeroSection";
import WhatIsWebDevSection from "../../../components/Services/WebDevelopmentServices/WhatIsWebDevSection";
import WebDevBannerSection from "../../../components/Services/WebDevelopmentServices/WebDevBannerSection";
import WebDevPhilosophySection from "../../../components/Services/WebDevelopmentServices/WebDevPhilosophySection";
import WebDevServicesSection from "../../../components/Services/WebDevelopmentServices/WebDevServicesSection";
import SmpAdvantageSection from "../../../components/Services/WebDevelopmentServices/SmpAdvantageSection";
import WebDevPresenceSection from "../../../components/Services/WebDevelopmentServices/WebDevPresenceSection";
import WebDevSliderSection from "../../../components/Services/WebDevelopmentServices/WebDevSliderSection";

import { graphql } from "gatsby";
import Layout from "../../../components/Layout";
import SEO from "../../../components/SEO/SEO";
import InfinityList from "../../../components/InfinityList";
import { Breadcrumb } from "../../../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const Wix = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Wix Web Design Agency: Build, Scale, and Succeed on Wix"}
        subText={"Your website should drive measurable results apart from looking good. At Seek Marketing Partners, we combine creative design with data-driven strategy to deliver high-performing web design services that convert. Whether you’re launching a new brand or scaling an established enterprise, our web design agency’s expertise in Wix development ensures your site is built to perform."}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"What Is Wix Web Design? A Smarter Way to Build for Business Growth"}
        content={(
          <>
            <p>Wix web design goes far beyond templates and drag-and-drop tools. It’s a strategic process that merges design, data, and digital performance to help businesses achieve real results. </p>
            <p>As a trusted Wix web design agency, Seek Marketing Partners approaches every project with an enterprise-level strategy. </p>
            <p>For mid-size to large organisations, professional Wix web development can help you:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "Build a credible, consistent online presence across multiple brands or divisions" },
                { content: "Improve operational efficiency with integrated apps, automations, and analytics" },
                { content: "Increase conversions with user-centred design and seamless navigation" },
                { content: "Capture valuable data to inform smarter marketing and sales decisions" },
                { content: "Scale effortlessly as your business and customer base grow" },
              ]}
            />
            <p>Wix is no longer just for startups or small businesses. In the right hands, it’s a flexible and powerful platform for enterprise-level success. When built strategically, your Wix website becomes more than a digital brochure. It’s a 24/7 sales and marketing engine that drives measurable growth and long-term brand impact.</p>
          </>
        )}
        image={"slider-wix.webp"}
        images={images}
      />
      <WebDevBannerSection
        header={"Seek Marketing Partners: Your Expert Wix Web Design Agency"}
        content={(
          <>
            <p>
              At Seek Marketing Partners, we specialise in delivering web design services that go beyond aesthetics. Every element we create is backed by data and built to convert. Our team of experts combines creative design, technical precision, and advanced Wix web development techniques to deliver enterprise-ready results.
            </p>
          </>
        )}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        image={"nationalSEO2.webp"}
        images={images}
      />
      <WebDevPhilosophySection
        header={"Our Web Development Philosophy"}
        subText={[
          "At Seek Marketing Partners, web development is about more than just building pages. It’s about creating digital ecosystems that perform. Every Wix website we develop is engineered with purpose: to engage users, strengthen brands, and deliver measurable returns.",
          "We combine creative thinking with technical precision to design Wix web solutions that look exceptional and function flawlessly."
        ]}
        cards={[
          {
            title: "Insight-Led Strategy",
            content: "We use analytics and user data to guide design choices, improving usability and uncovering opportunities to boost engagement and conversions across your Wix site.",
            image: "icon_path.webp",
          },
          {
            title: "Experience-Driven Design",
            content: "We craft intuitive, conversion-focused designs that enhance satisfaction and make every interaction on your website clear, fast, and rewarding.",
            image: "icon_seo.webp",
          },
          {
            title: "Growth-Ready Architecture",
            content: "Our Wix web development process ensures your site grows with your business, ready to integrate new features, markets, and technologies.",
            image: "icon_promo.webp",
          },
          {
            title: "Performance-First Evolution",
            content: "We don’t stop at launch. We monitor performance, analyse user behaviour, and refine continuously to keep your Wix website ahead of market trends.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"Why Choose Seek Marketing Partners for Wix Development"}
        subText={"As a full-service Wix web design agency, we treat your website as the foundation of your digital ecosystem. Every decision, from design to content hierarchy, is made to enhance performance, improve conversion rates, and deliver a tangible business impact."}
        columns={[
          {
            title: "Strategic Foundations",
            content: "We begin every project with deep discovery. By understanding your audience and business goals, we create Wix websites that drive measurable success.",
          },
          {
            title: "Design that Converts",
            content: "Our Wix web design services are built around user intent – crafting clean, intuitive interfaces that transform visitors into loyal customers.",
          },
          {
            title: "Enterprise-Level Thinking",
            content: "We design for scale. Our Wix web development solutions are robust, flexible, and ready to grow alongside your business.",
          },
          {
            title: "Analytics at the Core",
            content: "Every Wix site we build is informed by analytics and testing, ensuring performance improvements over time.",
          },
          {
            title: "Collaborative Process",
            content: "We act as an extension of your team – honest, transparent, and focused on outcomes, not fluff.",
          },
        ]}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <WebDevSliderSection
        header={"What You Gain with Seek Marketing Partners"}
        subText={"Our Wix web design services deliver more than a digital facelift; they deliver measurable business growth."}
        cards={[
          {
            id: 1,
            title: "Brand Consistency",
            description:
              "We build cohesive, on-brand Wix websites that strengthen your identity and reinforce trust at every interaction. By maintaining design alignment across all platforms, we help your brand deliver a seamless experience that boosts recognition and credibility.",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 2,
            title: "Improved Conversion Rates",
            description:
              "Our data-led layouts, optimised calls-to-action, and engaging visual hierarchy work together to turn visitors into customers. We design each element to serve a purpose, guiding users naturally through the journey towards conversion.",
            imageBg: "#95BF47",
          },
          {
            id: 3,
            title: "Data-Driven Insights",
            description:
              "We integrate advanced analytics tools to track performance and understand user behaviour in real time. These insights inform every future update, helping you refine campaigns, strengthen engagement, and improve ROI across your Wix website.",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Scalable Design Systems",
            description:
              "We create future-ready design frameworks that evolve alongside your business. Adding new products, pages, or campaigns is seamless – no costly rebuilds, just smart scalability that keeps your site performing at its best.",
            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "Better User Experience",
            description:
              "Our design approach focuses on simplicity, clarity, and engagement. By streamlining content and refining navigation, we deliver Wix websites that feel effortless to use, keeping visitors engaged longer and more likely to take action.",
            imageBg: "#1C1C1C",
          },
        ]}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"The Seek Advantage in Web Development & Design"}
        subText={"Our expertise in Wix web design allows us to deliver enterprise-grade websites that combine creativity, performance, and strategy. Here’s what we can do for your Wix website:"}
        cards={[
          {
            title: "Custom Wix Website Design",
            content: "As a trusted Wix web design agency, we build completely bespoke websites – not template clones. Each design reflects your brand identity, audience insights, and conversion goals. The result is a powerful, on-brand presence that enhances recognition and drives measurable results.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Advanced Functionality & Integrations",
            content: "Our Wix web development team connects your site with the tools that keep your business running. From CRM systems and booking apps to marketing automation and analytics dashboards, we deliver seamless integrations that improve performance and scalability.",
            image: "tiktokAds2.webp",
          },
          {
            title: "SEO-Optimised Structure",
            content: `Our web design services prioritise SEO from the start. We build fast-loading, <a href="https://www.wix.com/blog/what-is-a-mobile-website">mobile-friendly websites</a> with structured data and clear architecture that help you rank higher, reach wider, and convert better.`,
            image: "technicalSEO2.webp",
          },
          {
            title: "Conversion-Focused User Experience",
            content: "We design user journeys that guide visitors naturally toward action. Every CTA, layout, and content block is shaped to enhance engagement and encourage conversions.",
            image: "PPC-Approach-4.webp",
          },
          {
            title: "Performance & Security Enhancements",
            content: "We optimise every Wix site for maximum speed, reliability, and security. From SSL setup to uptime monitoring and advanced caching, we keep your website fast, safe, and dependable under any load.",
            image: "PPC-Approach-3.webp",
          },
          {
            title: "Ongoing Management & Optimisation",
            content: "Our long-term web design services include continuous testing, analytics review, and performance updates – ensuring your website evolves with your business goals and continues to deliver exceptional ROI.",
            image: "services-data-bg1.webp",
          },
        ]}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Are You Ready to Elevate Your Digital Presence?"}
        content={(
          <>
            <p>
              A strong web presence is the foundation of digital success. Seek Marketing Partners transforms Wix websites into high-performing business assets that attract, engage, and convert.
            </p>
            <p>
              Our Wix web design agency combines creative expertise with data-led insight to deliver beautiful, functional, and results-driven websites. Whether you’re rebuilding your online presence or scaling your business, our Wix web development services ensure your website remains a powerful driver of growth and credibility. 
            </p>
            <p>
              We don’t just design websites; we build digital experiences that perform, evolve, and deliver measurable impact.
            </p>
          </>
        )}
        ctaText2={"Get a Web Development Consultation"}
        ctaLink2={"/contact"}
      />
    </Layout>
  );
};

export default Wix;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "wix" }) {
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
