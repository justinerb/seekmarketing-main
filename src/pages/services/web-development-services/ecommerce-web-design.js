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

const EcommerceWebDesign = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Expert Ecommerce Web Design that Drives Results"}
        subText={"At Seek Marketing Partners, we design custom online storefronts tailored for growing and enterprise-level businesses, focused on delivering real results. From strategy to launch, we combine smart ecommerce web design with deep platform expertise - resulting in an online shopping experience that is fast, seamless, and aligned with your business goals."}
        ctaText={"Get a Free Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"What Problems Does Ecommerce Web Design Solve?"}
        content={(
          <>
            <p>Most businesses outgrow template-based websites. They’re slow, inflexible, and built to be basic - not for your specific business model or customer journey. Without ecommerce website design, you may be facing:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "High bounce rates due to poor mobile usability" },
                { content: "Frustrating navigation that kills conversion rates" },
                { content: "A generic shopping experience that doesn’t reflect your brand" },
                { content: "Limited backend control or poor scalability" },
                { content: "Security and compliance risks from outdated frameworks" },
              ]}
            />
            <p>Our ecommerce web design services address these challenges by creating tailored, optimised, scalable online stores designed to support sustained business growth.</p>
          </>
        )}
        image={null}
        images={images}
      />
      <WebDevBannerSection
        header={"Why Ecommerce Web Design Matters"}
        content={(
          <>
            <p>
              Off-the-shelf solutions might look good on the first day, but they rarely keep up with growing demands. Ecommerce web design ensures that every part of your website, from product filtering to checkout flows, is built to serve your unique business goals.
            </p>
          </>
        )}
        ctaText={"Get a Free Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"Our Ecommerce Web Design Philosophy"}
        subText={[
          "As an ecommerce web design agency, we believe every store should be built around how your customers actually browse, compare and buy, not just how a template looks.",
          "We combine data, UX and technology choices to create ecommerce experiences that feel fast, intuitive and trustworthy from first click to checkout."
        ]}
        cards={[
          {
            title: "Customer-Led Experience Design",
            content: "We map real user journeys, then design category structures, product pages and checkouts that reduce friction and make buying feel effortless.",
            image: "icon_path.webp",
          },
          {
            title: "Performance and Reliability First",
            content: "We focus on fast load times, stable infrastructure and clean code, so your store performs well during everyday trading and peak campaigns.",
            image: "icon_seo.webp",
          },
          {
            title: "Integrated Marketing and Tracking",
            content: "We build with SEO, paid media and analytics in mind, so campaigns send traffic to pages that load quickly and convert reliably.",
            image: "icon_promo.webp",
          },
          {
            title: "Scalable, Future-Ready Foundations",
            content: "We design and develop with future ranges, markets and features in mind, so your ecommerce platform can grow without constant rebuilds.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"What’s Included in Our Ecommerce Web Design Services"}
        subText={"Our web design services cover the essential components your store needs to perform reliably, convert effectively and scale with your business. Here’s what you get with every project:"}
        columns={[
          {
            title: "Brand-Aligned Ecommerce Design",
            content: "We create on-brand visuals, layouts and components that reflect your identity, strengthen recognition and present your products clearly across every page.",
          },
          {
            title: "Conversion-Focused UX & UI",
            content: `We design intuitive shopping and <a href="https://www.shopify.com/ph/enterprise/blog/44326851-designing-the-new-customer-experience-what-happens-after-checkout">checkout experiences</a> that reduce friction, guide users naturally and support higher conversion rates.`,
          },
          {
            title: "Product & Category Page Design",
            content: "We craft clear, persuasive product pages and structured category layouts that help customers browse, compare and understand options quickly.",
          },
          {
            title: "Mobile-First Responsive Design",
            content: "We design every ecommerce journey to work beautifully on mobile, tablet and desktop, ensuring clarity, speed and usability across all devices.",
          },
          {
            title: "Visual Content & Page Structure Planning",
            content: "We map out content, imagery, calls to action and page hierarchy so every element supports clarity, trust and smoother buying journeys.",
          },
        ]}
        ctaText={"Explore Our Services"}
        ctaLink={"/services/web-development-services/#webServices"}
      />
      <WebDevSliderSection
        header={"Ecommerce Platforms and Channels We Support"}
        subText={"We work across leading ecommerce platforms and marketing channels, ensuring your store and campaigns deliver a consistent, high-performing experience wherever customers discover and buy from you."}
        cards={[
          {
            id: 1,
            title: "Shopify",
            description:
              "We build and refine Shopify stores that balance brand, usability and speed. From theme selection to app use and checkout optimisation, we create buying journeys that feel slick on both desktop and mobile.",
            image: "slider-shopify.webp",
            imageBg: "#95BF47",
          },
          {
            id: 2,
            title: "Wordpress",
            description:
              `We design and optimise WordPress ecommerce sites with lean themes, <a href="https://wordpress.org/plugins/">smart plugins</a> and strong performance foundations, so your store stays flexible, secure and fast as your catalogue, content and traffic grow.`,
            image: "slider-wordpress.webp",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 3,
            title: "Magento",
            description:
              "We support complex Magento deployments with performance-focused design and development. That means clean architecture, optimised catalogues and robust integrations for businesses handling large product ranges or high transaction volumes.",
            image: "slider-magento.webp",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Wix",
            description:
              "We help you get more from Wix by structuring pages clearly, tightening design and optimising media, creating lighter, faster ecommerce sites that still benefit from the platform’s flexibility and built-in tools.",
            image: "slider-wix.webp",
            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "Gatsby",
            description:
              "We design and implement Gatsby-powered storefronts that take advantage of static and headless architectures, delivering very fast load times, strong Core Web Vitals and modern, app-like buying experiences.",
            image: "slider-gatsbyjs.webp",
            imageBg: "#663399",
          },
          {
            id: 6,
            title: "Joomla",
            description:
              "We design and optimise Joomla-based ecommerce sites by refining templates, extensions and page structures, ensuring your store remains fast, stable and easy to manage as products, traffic and customer expectations grow.",
            image: "slider-joomla.webp",
            imageBg: "#1B63A2C",
          },
        ]}
        ctaText={"Explore Platforms We Service"}
        ctaLink={"/digital-marketing-services"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"Why Choose Us as Your Ecommerce Web Design Agency"}
        subText={"At Seek Marketing Partners, we deliver expert ecommerce web design through a collaborative, data-informed process. Every stage is focused on creating a seamless, conversion-friendly experience that reflects your brand and business priorities. deliver some of the best ecommerce web development services for brands that want stable, scalable platforms rather than short-term fixes."}
        cards={[
          {
            title: "Data-Driven Strategy and Execution",
            content: "We use analytics, user behaviour insights and performance data to shape decisions at every stage of design and build.",
            image: "web-dev-datadriven.webp",
          },
          {
            title: "Seamless Integration with Digital Marketing",
            content: "We ensure your store works hand in hand with SEO, paid media and email, so campaigns send traffic to pages that load quickly and convert.",
            image: "web-dev-marketing.webp",
          },
          {
            title: "Focus on UX and Conversion Optimisation",
            content: "We design journeys that feel clear and intuitive, making it easy for visitors to find products, compare options and complete purchases.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Scalability and Future-Proofing",
            content: "We build platforms that can handle new ranges, markets and campaigns without needing to be rebuilt from scratch every year.",
            image: "web-dev-proofing.webp",
          },
          {
            title: "Ongoing Performance Optimisation",
            content: "We can support continuous improvement through monitoring, testing and refinement, so your ecommerce store stays fast and effective as expectations evolve.",
            image: "web-dev-perfopt.webp",
          },
        ]}
        ctaTitle={"Case Study Snapshots"}
        ctaContent={"See how our ecommerce web design work translates into real results, from stronger conversion rates to improved site performance."}
        ctaText={"View Our Case Studies"}
        ctaLink={"/digital-marketing-case-studies"}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Let’s Build Your Ecommerce Platform"}
        content={(
          <>
            <p>
              If your current store feels limiting, slow or hard to manage, it is time to move beyond basic templates. As an ecommerce web design agency, we help you plan, design and launch a platform built around your products, processes and customers.  
            </p>
            <p>
              Our web design services combine strategy, UX, development and optimisation to create an online store that is ready for serious, sustainable growth.
            </p>
          </>
        )}
        ctaText1={"Explore Our Services"}
        ctaLink1={"/services/web-development-services/#webServices"}
        ctaText2={"Get a Free Consultation"}
        ctaLink2={"/contact"}
      />
    </Layout>
  );
};

export default EcommerceWebDesign;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "ecommerce-web-design" }) {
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