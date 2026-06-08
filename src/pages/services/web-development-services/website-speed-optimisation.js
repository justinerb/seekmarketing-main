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

const WebSpeedOptimisation = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Professional Website Speed Optimisation Service"}
        subText={"We are a full-service digital marketing agency offering website speed optimisation services for organisations that take performance seriously. This service helps reduce friction, protect rankings and turn slow-loading pages into fast, conversion-ready experiences."}
        ctaText={"Get a Free Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"Why You Should Care About the Speed of Your Website"}
        content={(
          <>
            <p>Speed isn’t optional. A slow site kills conversions, damages rankings and pushes customers away before they even see what you offer. Our page speed optimisation service tackles the issues that quietly drain conversions every day.</p>
            <p>Common performance problems include:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "Bloated themes, plugins or scripts slowing every page load" },
                { content: "Unoptimised images and videos increasing page weight" },
                { content: "Poor hosting or server configuration causing timeouts" },
                { content: "Render-blocking resources harming Core Web Vitals" },
              ]}
            />
            <p>Leave these issues untreated and you lose rankings, paid traffic efficiency, conversions, and customer confidence - all before a sale even has a chance. By addressing them systematically, you give visitors a smoother experience and create a stronger foundation for all your digital marketing.</p>
          </>
        )}
        image={null}
        images={images}
      />
      <WebDevBannerSection
        header={"Website Speed Optimisation Service  that Supports Revenue & Protects Rankings"}
        content={(
          <>
            <p>
              As experienced page speed optimisation consultants, we audit your site, identify the true causes of slow performance and prioritise the work that will move the needle. From hosting and code to content and tracking, we align technical fixes with your commercial goals.
            </p>
          </>
        )}
        ctaText={"Get a Free Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"How We Boost Your Website's Speed and Core Vital Scores"}
        subText={[
          "Our website speed optimisation service combines technical expertise with a clear focus on user journeys and conversions. We fix the performance issues that stop users from completing their journey.",
          "Every engagement starts with a structured process. These are the core approaches we use to boost your site’s speed and Core Web Vitals:"
        ]}
        cards={[
          {
            title: "Technical and Hosting Audit",
            content: "We review hosting setups, caching, CDN usage and key configurations to ensure your infrastructure supports fast, reliable performance.",
            image: "icon_path.webp",
          },
          {
            title: "Code and Asset Optimisation",
            content: "We streamline scripts, stylesheets and third-party tags, and optimise images and videos to reduce page weight without sacrificing quality.",
            image: "icon_seo.webp",
          },
          {
            title: "Core Web Vitals Improvements ",
            content: `We target metrics such as <a href="https://web.dev/articles/lcp">LCP</a>, <a href="https://www.searchenginejournal.com/core-web-vitals/interaction-to-next-paint/">INP</a>, and <a href="https://www.browserstack.com/guide/cumulative-layout-shift-cls">CLS</a>, reshaping templates and loading behaviour so key content appears quickly and predictably.`,
            image: "icon_promo.webp",
          },
          {
            title: "Ongoing Monitoring and Iteration ",
            content: "We set up monitoring, reporting and review cycles so your gains are maintained and improved as your site and audience grow.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"Get a Free Consultation"}
        ctaLink={"/contact"}
        images={images}
      />
      <WebDevServicesSection
        header={"Our Range of Web Design & Development Services "}
        subText={"Alongside page speed optimisation service, we also deliver a full range of web development services to keep your site secure, scalable and aligned with your wider digital strategy."}
        columns={[
          {
            title: "Ecommerce Web Development",
            content: "We design and build ecommerce websites that feel fast, stable and easy to manage, integrating payments, inventory, content and analytics so your store can handle real traffic, campaigns and growth without constantly breaking.",
          },
          {
            title: "Website Migration",
            content: "We manage website migrations with performance in mind from day one. That includes planning redirects, preserving tracking, optimising new templates and testing before launch, so you can move platforms or domains without sacrificing speed, rankings or user confidence in the process.",
          },
          {
            title: "Maintenance and Support",
            content: "We provide ongoing maintenance and support to keep your website stable and fast. From plugin and platform updates to troubleshooting sudden slowdowns, our team monitors performance, fixes issues early and ensures your site continues to meet modern speed and security standards.",
          },
          {
            title: "Custom Web Design",
            content: "We develop custom web designs around your brand, content and conversion goals, structuring pages to support clarity, speed and key journeys.",
          },
          {
            title: "Responsive Web Design",
            content: "We create responsive designs that adapt to mobiles, tablets and desktops, keeping layouts clear, fast-loading and easy to use.",
          },
        ]}
        ctaText={"Explore Our Services"}
        ctaLink={"/services/web-development-services/"}
      />
      <WebDevSliderSection
        header={"Platforms We Optimise for Speed"}
        subText={"We optimise websites and key digital experiences across leading platforms and ecosystems, so your brand stays fast and responsive wherever your audience chooses to engage."}
        cards={[
          {
            id: 1,
            title: "Wordpress",
            description:
              "We optimise WordPress sites by refining themes, trimming unnecessary plugins, configuring caching and CDNs, and tightening core performance so pages, posts and checkout flows load quickly without breaking key functionality or editor workflows for your team.",
            image: "slider-wordpress.webp",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 2,
            title: "Shopify",
            description:
              "We tune Shopify stores for speed by optimising themes, apps and imagery, and by configuring caching and CDNs. The result is faster catalogue browsing, smoother baskets and quicker checkouts that keep customers moving instead of abandoning their purchase.",
            image: "slider-shopify.webp",
            imageBg: "#95BF47",
          },
          {
            id: 3,
            title: "Magento",
            description:
              "We optimise Magento builds for demanding catalogues and high traffic. That includes extension reviews, front-end performance work and hosting recommendations, so complex product and basket pages still load quickly and perform reliably at scale.",
            image: "slider-magento.webp",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Gatsby",
            description:
              "We optimise Gatsby and headless builds by refining image handling, caching, build workflows and hosting recommendations, so performance stays strong as content and traffic scale. That means faster static and hybrid pages, smoother user journeys and a more resilient experience when traffic spikes from campaigns.",
            image: "slider-wix.webp",
            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "Joomla",
            description:
              "We optimise Joomla sites by auditing extensions, streamlining templates, reviewing database load and configuring caching layers correctly. This reduces server strain, speeds up dynamic pages and keeps content-heavy sections loading quickly. The result is a smoother, more stable experience for users - without disrupting your team’s publishing workflow.",
            image: "slider-gatsbyjs.webp",
            imageBg: "#663399",
          },
        ]}
        ctaText={"Explore Platforms We Service"}
        ctaLink={"/digital-marketing-services"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"The Seek Marketing Partners Advantage in Website Speed Optimisation"}
        subText={"What sets us apart in website speed optimisation? Here is why enterprise and growth-focused clients choose Seek Marketing Partners:"}
        cards={[
          {
            title: "Data-Driven Strategy and Execution",
            content: "We base every decision on analytics, speed audits and real user data, prioritising fixes that deliver measurable improvements rather than cosmetic changes.",
            image: "web-dev-datadriven.webp",
          },
          {
            title: "Seamless Integration with Digital Marketing ",
            content: "We treat performance as part of your broader digital strategy, ensuring speed gains support SEO, paid media and on-site conversion campaigns.",
            image: "web-dev-marketing.webp",
          },
          {
            title: "Focus on UX  and Conversion Optimisation",
            content: "We optimise speed in ways that make journeys clearer and smoother, so visitors can find what they need and convert with minimal friction.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Scalability and Future-Proofing ",
            content: "We implement solutions that can handle new content, campaigns and traffic spikes without performance collapsing whenever you grow.",
            image: "web-dev-proofing.webp",
          },
          {
            title: "Ongoing Performance Optimisation",
            content: "We offer ongoing reviews, monitoring and refinement, so your site stays fast and resilient as technology, algorithms and user expectations evolve.",
            image: "web-dev-perfopt.webp",
          },
        ]}
        ctaTitle={"Our Case Study Snapshots"}
        ctaContent={"See how our website speed optimisation projects perform in the real world, from improved Core Web Vitals to stronger conversion rates and more resilient revenue."}
        ctaText={"View Our Case Studies"}
        ctaLink={"/digital-marketing-case-studies"}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Ready to See What “Fast” Feels Like?"}
        content={(
          <>
            <p>
              If your site feels sluggish, you are almost certainly losing opportunities before visitors even see your best content. Our page speed optimisation consultants combine technical expertise with commercial focus to change that.   
            </p>
            <p>
              Through our website speed optimisation service, we diagnose the real causes of slow performance, implement sustainable fixes and align everything with your wider marketing goals.  
            </p>
            <p>
              Talk to us today about how we can make your site feel fast, responsive and ready for serious growth.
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

export default WebSpeedOptimisation;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "website-speed-optimisation" }) {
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