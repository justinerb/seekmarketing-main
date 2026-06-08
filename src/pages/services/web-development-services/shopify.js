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

const Shopify = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Growth-Driven Shopify Web Design and Development Services"}
        subText={"Seek Marketing Partners delivers Shopify web design and development services to help your website offer engaging, frictionless online shopping experiences. We combine creative, conversion-led layouts with robust builds, so your Shopify store feels fast, reliable and easy to manage."}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"What is UX Design and its Importance for Shopify Websites?"}
        content={(
          <>
            <p>UX design shapes how people navigate your Shopify store, from initial impression to completed purchase. Strong UX makes it easier for customers to find what they need and feel confident buying from you.</p>
            <p>Shopify website design and development services are important because they help you:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "Remove friction from browsing, search and checkout journeys." },
                { content: "Present products, pricing and offers clearly on every device." },
                { content: "Build trust with consistent, on-brand visuals and messaging." },
                { content: "Reduce abandonment through clearer forms, states and feedback." },
                { content: "Support accessibility needs and different levels of digital confidence." },
              ]}
            />
            <p>When UX is treated as a core part of website design and development, your store becomes more than a catalogue. It turns into a reliable sales engine that feels simple and reassuring to use.</p>
          </>
        )}
        image={null}
        images={images}
      />
      <WebDevBannerSection
        header={"Seek Marketing Partners is Your Expert Shopify Partner"}
        content={(
          <>
            <p>
              Seek Marketing Partners is one of the best agencies offering expert Shopify web design and development services for ambitious brands. Our team designs and launches engaging, commercially driven Shopify stores, blending specialist Shopify knowledge with performance, UX and analytics expertise so your store can support serious growth rather than just looking the part.
            </p>
          </>
        )}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"Our Shopify Web Design and Development Philosophy"}
        subText={[
          "Our Shopify web design services are built around what your customers and internal teams actually need, not just the latest theme trends.",
          "We line up strategy, UX and engineering so your Shopify store stays fast, flexible and easy to work with as campaigns, products and markets evolve."
        ]}
        cards={[
          {
            title: "Discovery and Customer Journey Mapping",
            content: "We clarify your audiences, value propositions and key journeys, then translate them into practical requirements before we touch page layouts, content hierarchy or code.",
            image: "icon_path.webp",
          },
          {
            title: "Conversion-Led UX and Interface Design",
            content: "We design page templates, navigation and components that guide visitors smoothly towards key actions like adding to basket, starting checkout or requesting support.",
            image: "icon_seo.webp",
          },
          {
            title: "Technical Build and Smart Integrations",
            content: "We implement clean Shopify builds and only the integrations you actually need, reducing bloat while keeping data, payments and workflows joined up behind the scenes.",
            image: "icon_promo.webp",
          },
          {
            title: "Testing, Launch and Continuous Improvement",
            content: "We test thoroughly before launch and continue to refine after go-live, using analytics and real behaviour instead of guesswork to guide improvements.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"What Our Shopify Web Design & Development Services Include"}
        subText={"Our  web design and development services are delivered by a team that understands both the platform and what growing ecommerce brands need day to day."}
        columns={[
          {
            title: "Experienced Shopify Specialists",
            content: "We give you direct access to certified Shopify specialists who advise on architecture, apps, UX and performance, so decisions are based on experience rather than guesswork.",
          },
          {
            title: "Dedicated Account Manager",
            content: "We assign a dedicated account manager who understands your roadmap, coordinates work across disciplines and keeps communication clear, timely and focused on agreed priorities.",
          },
          {
            title: "Pre-purchase Discount",
            content: "We offer transparent pre-purchase discounts on agreed service bundles, helping you forecast costs accurately while still accessing senior Shopify expertise and ongoing optimisation support.",
          },
          {
            title: "Unlimited Support",
            content: `We provide ongoing support, handling questions, minor tweaks and <a href="https://www.techtarget.com/whatis/definition/troubleshooting">troubleshooting</a> quickly so issues are resolved before they disrupt trading or campaigns.`,
          },
          {
            title: "Rapid ticket turnaround time",
            content: "We work to rapid ticket response and resolution times, so fixes, changes and investigations move quickly instead of clogging internal queues for weeks.",
          },
        ]}
        ctaText={"Explore our Other Services"}
        ctaLink={"/services/web-development-services/"}
      />
      <WebDevSliderSection
        header={"Why You Need Our Shopify Web Design and Development Services"}
        subText={"We help you build a stable, flexible storefront that can keep up with your marketing, product and revenue ambitions."}
        cards={[
          {
            id: 1,
            title: "A Better User Experience",
            description:
              "We streamline navigation, search and checkout, reducing friction and dead ends so visitors find what they need quickly and feel confident completing tasks on any device.",
            image: "slider-wordpress.webp",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 2,
            title: "Your Brand, Actually Visible",
            description:
              "We align design, content and structure with your brand positioning, making key messages and products visible instead of buried, so your site reflects who you are now.",
            image: "slider-shopify.webp",
            imageBg: "#95BF47",
          },
          {
            id: 3,
            title: "Stronger Security, Fewer Headaches",
            description:
              "We tighten security, updates and theme settings, reducing vulnerabilities, outages and random errors that tie up internal teams and undermine trust with customers and stakeholders.",
            image: "slider-magento.webp",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Room to Scale Without Starting Over",
            description:
              "We design your Shopify setup to accommodate new products, markets and channels without constant rebuilds, so growth feels structured rather than chaotic and technically fragile.",
            image: "slider-wix.webp",
            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "More Conversions, Less Guesswork",
            description:
              "We use data to identify leaks in your funnel, then refine UX, messaging and performance to increase conversions and revenue, replacing hunches with measurable improvements.",
            image: "slider-gatsbyjs.webp",
            imageBg: "#663399",
          },
        ]}
        ctaText={"Explore Platforms We Service"}
        ctaLink={"/digital-marketing-services"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"Why Choose Our Shopify Web Design Services?"}
        subText={"Our Shopify website design and development services are built for brands that want more than a theme tweak, combining strategy, UX, engineering and analytics to support serious, sustainable ecommerce growth."}
        cards={[
          {
            title: "Seamless Integration with Digital Marketing",
            content: "We align your Shopify store with SEO, paid, email and social activity, so campaigns land on fast, relevant pages that match the message and make it easy to buy.",
            image: "web-dev-datadriven.webp",
          },
          {
            title: "Data-Driven Strategy and Execution",
            content: `We use <a href="https://www.forbes.com/councils/forbesbusinesscouncil/2024/04/12/unlocking-the-power-of-analytics-how-to-adopt-a-data-driven-mindset/">analytics</a>, tracking and clear KPIs to prioritise changes, focusing effort on improvements that move meaningful metrics like revenue, conversion rate, average order value and customer lifetime value.`,
            image: "web-dev-marketing.webp",
          },
          {
            title: "Scalability and Future-Proofing",
            content: "We design your Shopify setup so you can add products, markets, channels and integrations without constant rebuilds, firefighting or technical dead ends that restrict how far you can grow.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Focus on User Experience and Conversion Optimisation",
            content: "We refine navigation, layouts and messaging around real user behaviour, making journeys feel smoother and more intuitive so more visitors complete key actions instead of dropping out.",
            image: "web-dev-proofing.webp",
          },
          {
            title: "Ongoing Performance Optimisation",
            content: "We continue to monitor site speed, reliability and behaviour post-launch, implementing targeted fixes and enhancements that keep your store responsive, resilient and competitive over time.",
            image: "web-dev-perfopt.webp",
          },
        ]}
        ctaTitle={"Our Case Studies"}
        ctaContent={"Curious how this plays out in the real world? Our case studies show how better Shopify UX, performance and integrations have helped brands lift conversions and reduce friction."}
        ctaText={"View Our Case Studies"}
        ctaLink={"/digital-marketing-case-studies"}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Get a Free Shopify Consultation Today"}
        content={(
          <>
            <p>
              If your Shopify site feels slow, dated or hard to manage, it is holding your brand back. Our Shopify web design and development services help you rebuild with purpose, combining strategy, UX and robust engineering.  
            </p>
            <p>
              Whether you need a full redesign, a migration or a structured optimisation plan, we focus on the changes that will move the numbers that matter. 
            </p>
            <p>
              Ready to see what a stronger Shopify presence could deliver? Speak to Seek Marketing Partners today to book a Shopify consultation.
            </p>
          </>
        )}
        ctaText2={"Get a Web Development Consultation"}
        ctaLink2={"/contact"}
      />
    </Layout>
  );
};

export default Shopify;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "shopify" }) {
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