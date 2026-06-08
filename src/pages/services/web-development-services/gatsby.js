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

const Gatsby = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Gatsby Web Development and Design That Drives Performance"}
        subText={"Your website deserves more than a visual upgrade; it deserves measurable results. At Seek Marketing Partners, we deliver Gatsby web development and design solutions that combine speed, scalability, and creative precision. Our approach combines technical expertise with data-driven strategy, enabling ambitious brands to build websites that perform, evolve, and convert."}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"Why Gatsby Is the Future of Scalable Web Development"}
        content={(
          <>
            <p>Built on React and GraphQL, Gatsby offers a next-generation approach to modern websites – fast, flexible, and secure by design. It’s an ideal solution for organisations seeking performance, security, and control in one platform. But without a clear strategy, even the best technology can underperform.</p>
            <p>That’s why Seek Marketing Partners combines development precision with marketing insight. We turn Gatsby’s technical strengths into measurable growth.</p>
            <p>With Gatsby website development, your organisation can:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "Achieve lightning-fast load times that boost SEO and user satisfaction" },
                { content: "Strengthen security with static-site generation and reduced vulnerabilities" },
                { content: "Scale effortlessly, from local markets to global audiences" },
                { content: "Integrate CRMs, CMS platforms, and analytics tools for smarter insights" },
                { content: "Deliver seamless user experiences across every device" },
              ]}
            />
            <p>Gatsby isn’t just built for developers. It’s built for performance-focused businesses that expect more from their websites.</p>
          </>
        )}
        image={"slider-gatsbyjs.webp"}
        images={images}
      />
      <WebDevBannerSection
        header={"Your Trusted Partner in Gatsby Web Development and Design"}
        content={(
          <>
            <p>
              At Seek Marketing Partners, we build high-performance Gatsby websites that drive engagement, conversions, and efficiency. Our web development and design services are engineered for brands that need reliability, security, and speed – without sacrificing design quality.
            </p>
          </>
        )}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        image={"web-dev-conversion.webp"}
        images={images}
      />
      <WebDevPhilosophySection
        header={"Our Approach to Gatsby Projects"}
        subText={[
          "Every website we build is guided by insight, crafted for performance, and backed by real data. Our structured process to Gatsby website development ensures precision, collaboration, and continuous improvement at every stage.",
        ]}
        cards={[
          {
            title: "Discovery and Planning",
            content: "We begin by analysing your goals, audience, and technical needs to design a Gatsby website that supports your marketing strategy and business objectives.",
            image: "icon_path.webp",
          },
          {
            title: "Design with Purpose",
            content: "Our team creates user experiences that are fast, intuitive, and engaging. Every design choice is grounded in UX research and performance metrics.",
            image: "icon_seo.webp",
          },
          {
            title: "Technical Engineering",
            content: "We use Gatsby’s modern framework to build lightweight, secure, and scalable websites optimised for long-term results.",
            image: "icon_promo.webp",
          },
          {
            title: "Testing and Optimisation",
            content: "Before launch, we test everything – speed, accessibility, and stability – to ensure flawless performance across all environments.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"What Makes Seek Marketing Partners Different"}
        subText={"We’re not just a development agency; we’re performance partners. Our Gatsby web development and design services are built around measurable impact, combining creativity and technology to achieve lasting business results."}
        columns={[
          {
            title: "Performance-First Engineering",
            content: `We make speed a priority. Every Gatsby website we build is optimised for <a href="https://developers.google.com/search/docs/appearance/core-web-vitals">Core Web Vitals</a> and real-world performance.`,
          },
          {
            title: "Seamless Integrations",
            content: "From CRMs and analytics tools to headless CMS platforms, we ensure your Gatsby site connects smoothly with the systems your business depends on.",
          },
          {
            title: "Strategic UX & Data Insight",
            content: "We design every interaction with your user in mind, using analytics to refine layouts, calls-to-action, and conversion paths.",
          },
          {
            title: "Future-Proof Frameworks",
            content: "Gatsby offers scalability and security. We help you harness it fully, ready for future integrations and expansions.",
          },
          {
            title: "Ongoing Support and Optimisation",
            content: "We don’t stop at launch. Our team continually monitors and refines your Gatsby website to keep it running at peak performance.",
          },
        ]}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <WebDevSliderSection
        header={"How Businesses Benefit from Gatsby Technology"}
        subText={"Our clients choose Gatsby because it combines performance with peace of mind. The results speak for themselves: faster load times, stronger rankings, and a more resilient online presence."}
        cards={[
          {
            id: 1,
            title: "Speed that Converts",
            description:
              "Gatsby’s static-site generation delivers near-instant load times, dramatically improving SEO performance and reducing bounce rates. The faster your website loads, the more users stay, engage, and convert – turning performance into a measurable competitive edge.",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 2,
            title: "Improved Security",
            description:
              "With no active database or server-side vulnerabilities, Gatsby websites offer exceptional stability and protection. This built-in security means your site stays resilient against threats, safeguarding customer data and brand reputation at every level.",
            imageBg: "#95BF47",
          },
          {
            id: 3,
            title: "Easy Maintenance",
            description:
              "Managing and updating your website shouldn’t be a chore. Gatsby integrates seamlessly with modern headless CMS platforms, allowing your team to manage content effortlessly while maintaining speed, consistency, and technical integrity.",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Flexibility at Scale",
            description:
              "From complex eCommerce operations to multi-brand portfolios, Gatsby handles it all without slowing down. Its modular framework allows for flexible integrations and rapid scalability, ideal for enterprises looking to grow quickly and efficiently.",

            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "Enhanced UX and Visual Impact",
            description:
              "Our Gatsby website design blends creative craftsmanship with technical precision to create stunning, high-performing digital experiences. The result is a site that not only looks exceptional but also functions seamlessly, engaging users while driving meaningful results.",
            imageBg: "#1C1C1C",
          },
        ]}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"Coverage of Our Gatsby Web Development and Design Services"}
        subText={"Our enterprise-grade Gatsby builds combine the flexibility of modern frameworks with data-led decision-making. Here’s how we deliver results that last:"}
        cards={[
          {
            title: "Custom Gatsby Builds",
            content: "We don’t do cookie-cutter websites. Every project is a bespoke build designed around your goals, audience, and brand identity. Our web development and design process ensures fast performance, clean architecture, and scalability – so your website grows with you and continues delivering measurable results over time.",
            image: "instagramAds2.webp",
          },
          {
            title: "API & CMS Integrations",
            content: "We make sure your Gatsby site connects seamlessly with the tools you already rely on. From headless CMS platforms like Contentful to marketing systems such as HubSpot, our developers integrate everything smoothly. The result? A flexible, data-connected website that gives your team full control without sacrificing speed or reliability.",
            image: "web-dev-perfopt.webp",
          },
          {
            title: "SEO-Optimised Architecture",
            content: "A high-performing site deserves high visibility. We structure every Gatsby website with technical SEO in mind – from schema markup and meta optimisation to Core Web Vitals. This foundation helps your pages load faster, rank higher, and deliver a better experience that strengthens your digital authority across search and conversions.",
            image: "saasSEO1.webp",
          },
          {
            title: "Conversion-Centred UX",
            content: `We combine Gatsby website design clarity with behavioural psychology to build user experiences that convert. Every layout, button, and content flow is mapped around user intent. By applying data-driven <a href="https://www.uxdesigninstitute.com/blog/ux-design-principles/">UX principles</a>, we ensure your website guides visitors naturally toward key actions that grow revenue and long-term brand engagement.`,
            image: "localSEO2.webp",
          },
          {
            title: "Scalable, Secure Infrastructure",
            content: "Gatsby’s static architecture gives your site a secure, lightning-fast foundation. We take that further by adding robust hosting, caching, and monitoring solutions, ensuring your website can handle heavy traffic, multiple brands, or global expansion without ever slowing down or compromising safety.",
            image: "saasSEO3.webp",
          },
          {
            title: "Continuous Optimisation & Growth Support",
            content: "Seek Marketing Partners offers proactive optimisation that keeps your Gatsby build performing at its best. Through analytics tracking, A/B testing, and strategic refinement, we ensure your digital presence continues to evolve, adapt, and outperform competitors well beyond launch.",
            image: "localSEO3.webp",
          },
        ]}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Let’s Build the Future of Your Digital Presence"}
        content={(
          <>
            <p>
              The difference between an average site and an exceptional one comes down to performance and precision. With Gatsby web development and design by Seek Marketing Partners, you get both: a website that loads fast, ranks high, and grows with your business.   
            </p>
            <p>
              Our team combines innovation, data, and creativity to deliver Gatsby solutions that make a measurable difference. Whether you need a redesign or a full rebuild, we’ll make your website a true growth engine. 
            </p>
          </>
        )}
        ctaText2={"Get a Web Development Consultation"}
        ctaLink2={"/contact"}
      />
    </Layout>
  );
};

export default Gatsby;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "gatsby" }) {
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