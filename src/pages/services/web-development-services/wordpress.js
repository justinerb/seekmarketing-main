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

const Wordpress = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Trusted WordPress Web Design and Development Services"}
        subText={"Looking for WordPress web design and development services that don’t just look good, but actually do the job? At Seek Marketing Partners, we design and build fast, scalable, and SEO-friendly WordPress websites. Whether you’re starting from scratch, rebuilding something outdated, or need a more flexible CMS that can handle serious growth - we’ve got you."}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"Why Are WordPress Websites So Popular?"}
        content={(
          <>
            <p>WordPress is one of the most used publishing platforms because it strikes a balance between flexibility, familiarity and control. It works for small sites and complex builds alike, with a huge ecosystem of themes, plugins and integrations.</p>
            <p>Key benefits of WordPress include:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "A user-friendly CMS that non-technical teams can learn quickly" },
                { content: "Thousands of plugins to extend functionality without starting from scratch" },
                { content: "Strong SEO foundations and support for structured, search-friendly content" },
                { content: "Flexible design options to support simple sites and custom layouts" },
                { content: "A large community, documentation and long-term platform stability" },
              ]}
            />
            <p>When used properly, WordPress becomes a dependable platform for long-term brand growth rather than just a blogging tool. It lets you evolve content, campaigns and functionality without rebuilding your entire site every time your organisation changes direction.</p>
          </>
        )}
        image={null}
        images={images}
      />
      <WebDevBannerSection
        header={"WordPress Web Design Services You Can Count On"}
        content={(
          <>
            <p>
              At Seek Marketing Partners, our WordPress web design and development services are built for organisations that take their website seriously. We act as a long-term partner, aligning your WordPress roadmap with wider digital strategy, internal priorities and the results your stakeholders expect.
            </p>
          </>
        )}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"Our Approach to WordPress Websites"}
        subText={[
          "Our WordPress website design and development services can make your website feel faster, clearer and more useful to both your customers and your internal teams.",
          "We focus on stability, performance and clarity first, then layer in the creative details, so your site stays practical to manage as it grows."
        ]}
        cards={[
          {
            title: "Discovery and Information Architecture ",
            content: "We clarify your goals, audiences and content structure before we touch themes or layouts.",
            image: "icon_path.webp",
          },
          {
            title: "UX and Interface Design ",
            content: "We design page templates, navigation and components that support clear journeys and key actions.",
            image: "icon_seo.webp",
          },
          {
            title: "Technical Build and Integrations",
            content: "We deliver clean WordPress builds with only the plugins and integrations you actually need.",
            image: "icon_promo.webp",
          },
          {
            title: "Testing, Launch and Iteration",
            content: "We test thoroughly, launch carefully and refine based on data instead of hunches.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"What Our Web Development & Design Services Include"}
        subText={"Our WordPress web design and development services cover the core elements that make a modern site intuitive to use, search-ready and visually consistent."}
        columns={[
          {
            title: "Intuitive User Experience (UX)",
            content: "We structure pages, navigation and content so journeys feel natural, reducing friction and helping visitors complete key tasks quickly and confidently.",
          },
          {
            title: "Engaging User Interface (UI)",
            content: "We design clean, on-brand interfaces with clear hierarchy and calls to action, making every screen easy to scan, read and act on.",
          },
          {
            title: "Built-in SEO",
            content: "We bake in strong technical SEO, structured content and sensible internal linking so search engines can crawl, index and rank your key pages.",
          },
          {
            title: "Mobile-friendly Design",
            content: "We ensure your WordPress site works beautifully on mobiles and tablets, with layouts, buttons and media optimised for smaller screens.",
          },
          {
            title: "Consistent Brand Identity",
            content: "We align colours, typography, imagery and tone so every page feels yours, reinforcing brand trust and consistency across journeys.",
          },
        ]}
        ctaText={"Explore our Other Services"}
        ctaLink={"/services/web-development-services/"}
      />
      <WebDevSliderSection
        header={"What You Gain from Partnering with Us?"}
        subText={"We help you build a stable, flexible storefront that can keep up with your marketing, product and revenue ambitions."}
        cards={[
          {
            id: 1,
            title: "Better UX (Without the Same-Old Templates)",
            description:
              "We design flows around your actual users and goals, not generic themes, so journeys feel intuitive, pages load quickly and visitors can complete tasks without frustration on any device.",
            image: "slider-wordpress.webp",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 2,
            title: "Design That Shouts Your Brand and Voice",
            description:
              "Your WordPress site reflects your real brand, with messaging, visuals and structure aligned to your positioning, making you recognisable, memorable and distinct from competitors in crowded search results.",
            image: "slider-shopify.webp",
            imageBg: "#95BF47",
          },
          {
            id: 3,
            title: "Secure and Stable Website",
            description:
              "We tighten security, plugins and hosting foundations, reducing vulnerabilities, random errors and downtime so stakeholders trust your site, and your team spends less time firefighting technical issues.",
            image: "slider-magento.webp",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Websites That Are Built to Convert",
            description:
              "We combine UX, content and performance so your WordPress site guides visitors towards enquiries, purchases or sign-ups, giving you clearer, more consistent conversion data instead of relying on hunches.",
            image: "slider-wix.webp",
            imageBg: "#1C1C1C",
          },
        ]}
        ctaText={"Explore Other Platforms We Service"}
        ctaLink={"/digital-marketing-services"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"The Seek Marketing Partners Advantage"}
        subText={"Our WordPress web design services work together to deliver fast, secure and conversion-focused sites, supported by data, UX insight and long-term technical thinking."}
        cards={[
          {
            title: "Data-Driven Strategy and Execution",
            content: `We use analytics, tracking and clear KPIs to decide what to prioritise, so development effort goes into changes that move meaningful metrics like revenue, <a href="https://www.forbes.com/councils/forbesagencycouncil/2025/06/05/conversion-tracking-why-its-important-and-how-to-properly-set-it-up/">conversion rate</a>, engagement and lead quality.`,
            image: "web-dev-datadriven.webp",
          },
          {
            title: "Focus on UX and Conversion Optimisation",
            content: "We continually refine journeys, layouts, copy and forms around real user behaviour, making it easier for visitors to understand your offer and complete key actions without friction or confusion.",
            image: "web-dev-marketing.webp",
          },
          {
            title: "Seamless Integration with Digital Marketing",
            content: `We align your WordPress site with SEO, paid media, email and social, ensuring campaigns land on relevant, <a href="https://www.business.com/articles/website-page-speed-affects-behavior/">fast-loading pages</a> with accurate tracking that reflects what actually happens on-site.`,
            image: "web-dev-conversion.webp",
          },
          {
            title: "Scalability and Future-Proofing",
            content: "We design your WordPress architecture, plugins and hosting setup so you can add content, features and traffic without constant rebuilds, instability or technical dead ends that block future plans.",
            image: "web-dev-proofing.webp",
          },
          {
            title: "Ongoing Performance Optimisation",
            content: "We monitor speed, reliability and behaviour over time, running regular checks and targeted improvements so your site stays responsive, resilient and competitive as expectations and standards evolve.",
            image: "web-dev-perfopt.webp",
          },
        ]}
        ctaTitle={"Case Studies Snapshot"}
        ctaContent={"Want to see how this looks in practice? Our case studies highlight WordPress projects where better UX, performance and structure have led to stronger leads, sales and stakeholder confidence. "}
        ctaText={"View Our Case Studies"}
        ctaLink={"/digital-marketing-case-studies"}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Stop Losing Leads. Start With a Free Site Review."}
        content={(
          <>
            <p>
              If your current WordPress site feels slow, dated or difficult to manage, it is costing you leads and credibility. Our WordPress web design and development services give you a stronger platform to build on, without losing the content and equity you already have.  
            </p>
            <p>
              Whether you need a full rebuild or a structured optimisation plan, we focus on practical changes that move the numbers that matter. 
            </p>
            <p>
              Book a free site review with Seek Marketing Partners to find out where to start.
            </p>
          </>
        )}
        ctaText2={"Get a Web Development Consultation"}
        ctaLink2={"/contact"}
      />
    </Layout>
  );
};

export default Wordpress;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "wordpress" }) {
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