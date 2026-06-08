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

const Magento = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Expert Magento Web Design and Development Services"}
        subText={"Seek Marketing Partners is an award-winning web design agency specialising in Magento website builds. Our Magento web design and development services help ecommerce brands create fast, stable, conversion-ready stores that are easy to manage, integrate with operations and support serious, sustainable growth."}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"Why Choose Magento for Your Ecommerce Store?"}
        content={(
          <>
            <p>Magento is a powerful ecommerce platform designed for brands that need more than a basic storefront. It offers deep flexibility, advanced product handling and robust tools for growing online retailers.</p>
            <p>Key benefits of Magento include:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "Support for complex catalogues, variants and pricing rules." },
                { content: "Multi-store and multi-language capabilities for international growth." },
                { content: "Advanced promotion, discount and customer segmentation options." },
                { content: "Strong integration potential with ERPs, CRMs and fulfilment systems through extensions or APIs." },
                { content: "Fine-grained control over performance, caching and key technical settings." },
              ]}
            />
            <p>When configured and maintained properly, Magento becomes a dependable ecommerce engine rather than a platform that constantly needs firefighting. It gives you the control, scalability and technical foundation needed to support serious trading volumes and long-term digital growth.</p>
          </>
        )}
        image={null}
        images={images}
      />
      <WebDevBannerSection
        header={"The Advantage of Working With Magento Specialists"}
        content={(
          <>
            <p>
              Our team doesn't just build Magento sites - we design and develop stores that stand up to real trading conditions. Our Magento web design and development services are geared towards operational reality, so your store supports campaigns, customers and internal teams day in, day out.
            </p>
          </>
        )}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"Our Web Development & Design Philosophy"}
        subText={[
          "Our Magento website development and design services are built around what your customers, operations team and marketing function actually need from the platform, not just theme-level changes.",
          "We prioritise stability, speed and clarity, then add the creative and commercial details that turn Magento into a dependable growth engine."
        ]}
        cards={[
          {
            title: "Technical Discovery and Architecture Planning",
            content: "We map your catalogue, integrations and operational needs to define the right Magento setup from the start.",
            image: "icon_path.webp",
          },
          {
            title: "UX, UI and Conversion-Focused Design",
            content: "We design journeys, layouts and components that support browsing, comparison and secure checkout across devices.",
            image: "icon_seo.webp",
          },
          {
            title: "Performance-First Development and Integrations",
            content: "We build and integrate with performance in mind, avoiding unnecessary bloat while keeping critical systems connected.",
            image: "icon_promo.webp",
          },
          {
            title: "Testing, Launch and Continuous Optimisation",
            content: "We test thoroughly before launch and refine post go-live, using data and feedback to guide ongoing improvements.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"What Our Magento Web Design Services Include"}
        subText={"Our Magento web design and development services cover the full lifecycle of an ecommerce build:"}
        columns={[
          {
            title: "Front-end Development",
            content: "We implement fast, accessible Magento front-ends that showcase products clearly and keep journeys smooth across devices and connection speeds.",
          },
          {
            title: "Migration",
            content: "We plan and execute Magento migrations, mapping URLs, data and integrations so you can replatform or upgrade without losing performance or SEO.",
          },
          {
            title: "Support & Maintenance",
            content: "We provide ongoing Magento support and maintenance, handling updates, fixes and checks so your store stays stable, secure and trading reliably.",
          },
          {
            title: "Design, UX & CRO",
            content: "We refine design, UX and conversion flows, simplifying journeys, clarifying messaging and testing changes that increase basket value and completed orders.",
          },
          {
            title: "Strategic Ecommerce Roadmap",
            content: "We work with your team to build a strategic Magento roadmap that aligns technical improvements with commercial goals, campaigns and long-term growth.",
          },
        ]}
        ctaText={"Explore our Other Services"}
        ctaLink={"/services/web-development-services/"}
      />
      <WebDevSliderSection
        header={"What We Can Achieve Together"}
        subText={"Working together, we can turn Magento into a fast, intuitive and commercially focused storefront that supports your wider growth plans."}
        cards={[
          {
            id: 1,
            title: "Frictionless UX, No Cookie-Cutter Templates",
            description:
              "We design Magento experiences around your products, customers and journeys, not off-the-shelf themes, removing friction, confusion and dead ends so browsing, comparison and checkout feel smooth on every device.",
            image: "slider-wordpress.webp",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 2,
            title: "Performance-First Magento Website Development",
            description:
              `We build Magento sites with lean code, <a href="https://www.cloudflare.com/learning/cdn/what-is-caching/">smart caching</a> and a scalable setup that supports growth, so pages load quickly, handle traffic spikes gracefully and keep trading even when campaigns and busy seasons push demand higher.`,
            image: "slider-shopify.webp",
            imageBg: "#95BF47",
          },
          {
            id: 3,
            title: "SEO Built-In from Day One",
            description:
              `We bake technical SEO into your Magento build from the start, with clean URL structures, schema, fast templates and <a href="https://www.smartinsights.com/search-engine-optimisation-seo/internal-linking-strategy/">smart internal linking</a> that help search engines discover, index and rank key pages.`,
            image: "slider-magento.webp",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Conversion Strategy at the Core",
            description:
              "We map your ecommerce funnel, identify key drop-off points and design content, layouts and prompts that encourage visitors to add to basket, complete checkout and return, turning traffic into reliable revenue.",
            image: "slider-wix.webp",
            imageBg: "#1C1C1C",
          },
        ]}
        ctaText={"Explore Platforms We Service"}
        ctaLink={"/digital-marketing-services"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"Why Choose Us for Your Magento Ecommerce Build"}
        subText={"As a web design and development service provider with Magento expertise, we ensure your Magento experience is fast, intuitive and conversion-focused across mobile and desktop, not an afterthought bolted on at the end."}
        cards={[
          {
            title: "Data-Driven Strategy and Execution",
            content: "We use analytics, tracking and clear KPIs to decide what to improve on mobile, so changes directly support conversion, revenue and long-term customer value.",
            image: "web-dev-datadriven.webp",
          },
          {
            title: "Scalability and Future-Proofing",
            content: "We design your Magento setup to handle growing traffic, products and markets without breaking mobile journeys, keeping performance and usability strong as demands increase.",
            image: "web-dev-marketing.webp",
          },
          {
            title: "Seamless Integration with Digital Marketing",
            content: "We align your mobile Magento experience with SEO, paid, email and social campaigns, ensuring traffic lands on fast, relevant pages that match the message and intent.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Focus on UX and Conversion Optimisation",
            content: "We refine mobile UX, layouts and forms around real user behaviour, reducing friction so more visitors browse, add to basket and complete secure checkout on smaller screens.",
            image: "web-dev-proofing.webp",
          },
          {
            title: "Ongoing Performance Optimisation",
            content: "We monitor mobile speed, reliability and engagement over time, applying targeted fixes and enhancements so your store stays responsive, resilient and competitive across devices.",
            image: "web-dev-perfopt.webp",
          },
        ]}
        ctaTitle={"See Our Case Studies"}
        ctaContent={"Want to see how this works in practice? Our case studies highlight Magento projects where performance, UX and integrations have led to stronger revenue, better scalability and happier teams."}
        ctaText={"View Our Case Studies"}
        ctaLink={"/digital-marketing-case-studies"}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Your Success Story Starts With a Better Website"}
        content={(
          <>
            <p>
              If your Magento store feels slow, unstable or hard to work with, it is time to rethink the build. Our Magento web design and development services focus on real trading conditions and operational reality, not just aesthetics.   
            </p>
            <p>
              We help you stabilise the platform, improve journeys and prepare for growth without throwing everything away. Whether you need a rescue project, a replatform or a structured optimisation roadmap, we will prioritise the changes that protect revenue and unlock long-term potential. 
            </p>
            <p>
              Book a Magento consultation with Seek Marketing Partners today to find your next best step.
            </p>
          </>
        )}
        ctaText2={"Get a Web Development Consultation"}
        ctaLink2={"/contact"}
      />
    </Layout>
  );
};

export default Magento;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "magento" }) {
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