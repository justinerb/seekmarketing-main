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

const CustomWebDesign = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Custom Web Design Services for UK Brands & Businesses"}
        subText={"Seek Marketing Partners offers user-friendly custom web design services for UK brands and businesses. We create tailored, conversion-focused websites that reflect your identity and support real-world growth."}
        ctaText={"Get a Free Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"Why Custom Web Design Matters"}
        content={(
          <>
            <p>Template websites can only take you so far. They often fall short in representing your brand accurately. You may find yourself frustrated by:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "A generic website that doesn’t reflect your brand" },
                { content: "Slow load times or poor mobile responsiveness" },
                { content: "A rigid CMS that limits content updates" },
                { content: "Low engagement or high bounce rates" },
                { content: "Outdated design or broken user flows" },
              ]}
            />
            <p>…then it’s time to invest in professional custom web design services that are tailored to your needs.</p>
            <p>Our team works closely with you to understand your business, your users, and your goals - so every design decision moves you closer to measurable results.</p>
          </>
        )}
        image={null}
        images={images}
      />
      <WebDevBannerSection
        header={"Maximise Your Potential with a Stunning New Website"}
        content={(
          <>
            <p>
              With our custom website design services, we go beyond basic templates to build a site around your brand, content and customers. We refine structure, visuals and messaging so visitors can quickly understand who you are, what you offer and why it matters, turning casual clicks into meaningful enquiries and sales.
            </p>
          </>
        )}
        ctaText={"Get a Free Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"How We Approach Custom Web Design"}
        subText={[
          "Our services for custom web designing are built on a simple idea: every element should have a job, not just look good on a layout.",
          "We blend strategy, UX, design and development to create sites that feel polished, intuitive and aligned with your wider marketing and sales activity."
        ]}
        cards={[
          {
            title: "Discovery and Strategy",
            content: "We dig into your audiences, competitors and goals to define a clear direction for your new website.",
            image: "icon_path.webp",
          },
          {
            title: "UX and Information Architecture",
            content: "We organise content and journeys so visitors can find what they need quickly and without friction.",
            image: "icon_seo.webp",
          },
          {
            title: "Visual Design and Brand Alignment",
            content: "We create on-brand visuals, layouts and components that feel modern, credible and consistent across devices.",
            image: "icon_promo.webp",
          },
          {
            title: "Development and Optimisation",
            content: "We build clean, secure, fast-loading sites, then refine them using analytics and real-world user behaviour.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"What Our Custom Web Design Services Include"}
        subText={"We design websites that mirror your brand’s tone, visuals and positioning, creating a coherent presence across pages and devices that builds recognition, trust and confidence."}
        columns={[
          {
            title: "On-Brand Website Designs",
            content: "We build ecommerce sites with clean code, structured data and sensible internal linking, so search engines can crawl them easily and customers land on fast, relevant pages.",
          },
          {
            title: "Custom Functionality",
            content: "We develop custom features and integrations tailored to your workflows, from calculators and portals to booking systems, so your site does what off-the-shelf templates simply cannot.",
          },
          {
            title: "Security and Hosting Guidance",
            content: "We advise on secure, reliable hosting options and implement the security measures your site needs, reducing risk, protecting data and ensuring your website remains available when customers and teams need it most.",
          },
          {
            title: "Evergreen Copywriting and Content Creation",
            content: "We craft evergreen web copy and content that explains what you do clearly, supports SEO and continues to convert long after the initial launch campaign has finished.",
          },
          {
            title: "UX-Centric Designs",
            content: "We design layouts and journeys around real user behaviour, keeping navigation simple, interactions smooth and key actions obvious, so visitors can complete tasks quickly with less friction.",
          },
        ]}
        ctaText={"Explore Our Services"}
        ctaLink={"/services/web-development-services/#webServices"}
      />
      <WebDevSliderSection
        header={"Platforms and Channels We Work With"}
        subText={"We design and optimise websites and campaigns across a range of platforms and channels, so your brand shows up consistently wherever your audience chooses to engage."}
        cards={[
          {
            id: 1,
            title: "Magento",
            description:
              "We design and optimise Magento sites for complex catalogues and high traffic, ensuring robust performance, clear navigation and smooth checkout experiences for demanding ecommerce operations.",
            image: "slider-magento.webp",
            imageBg: "#4D4D4D",
          },
          {
            id: 2,
            title: "Wordpress",
            description:
              "We create tailored WordPress websites using lean themes, smart plugins and solid structure, so your brand stays flexible, secure and easy to manage as you grow.",
            image: "slider-wordpress.webp",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 3,
            title: "Shopify",
            description:
              "We build and refine Shopify storefronts that balance strong branding with simple, fast buying journeys, optimising themes, apps and checkout flows to support higher conversion rates on mobile and desktop.",
            image: "slider-shopify.webp",
            imageBg: "#95BF47",
          },
          {
            id: 4,
            title: "Wix",
            description:
              "We refine Wix sites with clearer layouts, optimised media and sensible app use, turning flexible drag-and-drop builds into faster, more focused experiences for visitors.",
            image: "slider-wix.webp",
            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "Gatsby",
            description:
              `We build Gatsby-powered websites that use static or headless architectures to deliver excellent performance, <a href="https://trends.uxdesign.cc/">modern UX</a> and strong <a href="https://www.searchenginejournal.com/core-web-vitals/">Core Web Vitals</a> for content-heavy or marketing-led brands.`,
            image: "slider-gatsbyjs.webp",
            imageBg: "#663399",
          },
          {
            id: 6,
            title: "Joomla",
            description:
              "We design and optimise Joomla websites by refining templates, extensions and performance settings, ensuring your site stays fast, stable and easy to update while presenting your brand clearly across devices.",
            image: "slider-joomla.webp",
            imageBg: "#1B63A2C",
          },
        ]}
        ctaText={"Explore Platforms We Service"}
        ctaLink={"/digital-marketing-services"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"Why Choose Our Custom Web Design Services"}
        subText={"Our custom website design services are built for brands that want more than a quick reskin. We combine strategy, design and development to create websites that support long-term marketing and commercial goals."}
        cards={[
          {
            title: "Data-Driven Strategy and Execution",
            content: "We use analytics and user behaviour insights to shape decisions at every stage of design and build.",
            image: "web-dev-datadriven.webp",
          },
          {
            title: "Seamless Integration with Digital Marketing",
            content: "We ensure your website works hand in hand with SEO, paid media and email, so campaigns send traffic to pages that load quickly and convert.",
            image: "web-dev-marketing.webp",
          },
          {
            title: "Focus on UX and Conversion Optimisation",
            content: "We design journeys that feel clear and intuitive, making it easy for visitors to find information, understand your offer and take the next step.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Scalability and Future-Proofing",
            content: "We build platforms that can handle new content, campaigns and features without needing to be rebuilt from scratch every year.",
            image: "web-dev-proofing.webp",
          },
          {
            title: "Ongoing Performance Optimisation",
            content: "We can support continuous improvement through monitoring, testing and refinement, so your website stays fast and effective as expectations evolve.",
            image: "web-dev-perfopt.webp",
          },
        ]}
        ctaTitle={"Case Study Snapshots"}
        ctaContent={"See how our custom web design projects perform in the real world, from improved engagement to stronger conversion rates across key pages."}
        ctaText={"View Our Case Studies"}
        ctaLink={"/digital-marketing-case-studies"}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Ready to Build Something One-of-a-Kind?"}
        content={(
          <>
            <p>
              If your current site feels generic, dated or hard to manage, our custom web design services can help. We work with you to define what “good” looks like, then design and build a site that reflects your brand and supports your goals. 
            </p>
            <p>
              Talk to Seek Marketing Partners today about creating a custom website that feels truly yours and is ready for the next stage of growth.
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

export default CustomWebDesign;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "custom-web-design" }) {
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