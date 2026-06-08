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

const EcommerceWebDev = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Professional Ecommerce Web Development Services"}
        subText={"Seek Marketing Partners is an award-winning digital marketing agency offering ecommerce web development services for brands that are ready to grow. We design and build robust ecommerce platforms that feel fast, reliable and easy to use for both your customers and your internal teams."}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"Why is Ecommerce Website Development Essential?"}
        content={(
          <>
            <p>Ecommerce website development services give your online store the technical, structural and performance foundations it needs to compete. A good-looking storefront is not enough if the engine underneath cannot keep up.</p>
            <p>Ecommerce web development services are essential because they help you:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "Scale to support higher traffic and transaction volumes without instability" },
                { content: "Keep site speed, security and uptime under control" },
                { content: "Integrate payment gateways, ERPs, CRMs and fulfilment tools" },
                { content: "Maintain accurate product, stock and pricing information" },
                { content: "Support accurate SEO, paid campaign and tracking implementation" },
              ]}
            />
            <p>When your ecommerce platform is engineered properly, customers enjoy smoother journeys, your team spends less time firefighting technical issues and your marketing activity delivers a stronger, more measurable return.</p>
          </>
        )}
        image={null}
        images={images}
      />
      <WebDevBannerSection
        header={"Seek Marketing Partners: Your Expert Ecommerce Web Development Partner"}
        content={(
          <>
            <p>
              Seek Marketing Partners is one of the best agencies offering ecommerce web development services for ambitious brands. We bring together development, performance and marketing expertise, so your ecommerce platform is built to support real-world sales, not just tick a technical box.
            </p>
          </>
        )}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"Our Ecommerce Web Development Philosophy"}
        subText={[
          "Our ecommerce website development services are built around what your customers actually need to do, not just how your storefront looks on launch day.",
          "We blend stable architecture, clean code and smart integrations, so your ecommerce platform can cope with growth, channel activity and day-to-day operations."
        ]}
        cards={[
          {
            title: "Discovery and Technical Planning",
            content: "We assess your current stack, requirements and constraints to define the right technical approach for your ecommerce build.",
            image: "icon_path.webp",
          },
          {
            title: "Scalable Architecture and Clean Code",
            content: "We implement well-structured, maintainable code and architecture that can scale as traffic, products and markets increase.",
            image: "icon_seo.webp",
          },
          {
            title: "Integrations and Automation",
            content: "We connect your store to key systems such as payment gateways, ERPs, CRMs and fulfilment partners to reduce manual work and errors.",
            image: "icon_promo.webp",
          },
          {
            title: "Performance, Security and Testing",
            content: "We prioritise speed, security and reliability, validating everything through rigorous testing before and after launch.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"What Our Ecommerce Web Development Services Include"}
        subText={"At Seek Marketing Partners, we offer a focused range of ecommerce web development services that cover everything from search-ready builds to complex integrations and platform solutions."}
        columns={[
          {
            title: "SEO Friendly Ecommerce Web Development",
            content: "We build ecommerce sites with clean code, structured data and sensible internal linking, so search engines can crawl them easily and customers land on fast, relevant pages.",
          },
          {
            title: "CMS Publishing Platforms",
            content: "We configure and extend CMS platforms so your team can update products, pages and content quickly without breaking layouts, performance or tracking.",
          },
          {
            title: "Web Services & Integration",
            content: `We integrate your store with <a href="https://www.forbes.com/advisor/business/software/what-is-crm-integration/">CRMs</a>, ERPs, payment gateways and fulfilment tools, reducing manual data entry and keeping orders, stock and customer records in sync.`,
          },
          {
            title: "Web Solution Prototyping",
            content: "We prototype new ecommerce features and flows before full build, validating ideas with stakeholders and users so you only invest in changes that actually work.",
          },
          {
            title: "Ecommerce Platform Solutions",
            content: "We design and deliver tailored ecommerce platform solutions, from architecture and integrations to optimisation, tailored to complex catalogues, multi-market requirements and ambitious growth plans.",
          },
        ]}
        ctaText={"Explore our Other Services"}
        ctaLink={"/services/web-development-services/"}
      />
      <WebDevSliderSection
        header={"Finding the Right Ecommerce Platform"}
        subText={"Choosing the right ecommerce platform is critical to long-term performance, flexibility and cost. We help you assess options and match the technology to your goals, budget and internal capabilities."}
        cards={[
          {
            id: 1,
            title: "Wordpress",
            description:
              `We develop WordPress ecommerce sites that combine flexible content management with reliable performance, <a href="https://wordpress.org/plugins/">using the right plugins</a> and structure so your store stays secure, search-friendly and easy for your team to manage.`,
            image: "slider-wordpress.webp",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 2,
            title: "Shopify",
            description:
              "We build and optimise Shopify stores that balance strong branding with straightforward buying journeys, integrating apps and systems carefully so your checkout stays fast, stable and conversion-focused.",
            image: "slider-shopify.webp",
            imageBg: "#95BF47",
          },
          {
            id: 3,
            title: "Magento",
            description:
              "We support Magento implementations for complex catalogues or multi-store setups, engineering navigation, search and integrations so the platform can handle heavier traffic and trading without compromising user experience.",
            image: "slider-magento.webp",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Wix",
            description:
              "We refine Wix-based ecommerce sites by simplifying layouts, tightening media use and tuning settings, turning quick-start builds into faster, more focused experiences for customers and ",
            image: "slider-wix.webp",
            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "Gatsby",
            description:
              "We create Gatsby-driven ecommerce experiences that use static or headless architectures to deliver very fast load times, modern UX and strong Core Web Vitals across devices.",
            image: "slider-gatsbyjs.webp",
            imageBg: "#663399",
          },
          {
            id: 6,
            title: "Joomla",
            description:
              "We build and support Joomla-based ecommerce sites by managing extensions, templates and performance settings, ensuring your store stays secure, stable and easy to update. This gives you a flexible platform that can adapt as products, traffic and business needs grow.",
            image: "slider-joomla.webp",
            imageBg: "#1B63A2C",
          },
        ]}
        ctaText={"Explore Platforms We Service"}
        ctaLink={"/digital-marketing-services"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"Why Choose Seek Marketing Partners?"}
        subText={"We deliver some of the best ecommerce web development services for brands that want stable, scalable platforms rather than short-term fixes."}
        cards={[
          {
            title: "Data-Driven Strategy and Execution",
            content: "We use analytics, tracking and clear KPIs to guide ecommerce development, prioritising changes that move real numbers – from conversion rate and average order value to page speed and stability.",
            image: "web-dev-datadriven.webp",
          },
          {
            title: "Seamless Integration with Digital Marketing",
            content: "We build ecommerce platforms that work hand in hand with SEO, paid media, email and social, so campaigns land on fast, relevant pages that reflect the message and encourage visitors to act.",
            image: "web-dev-marketing.webp",
          },
          {
            title: "Focus on User Experience and Conversion Optimisation",
            content: "We map key journeys, remove friction and streamline layouts, making it easier for customers to browse, compare and buy on any device, lifting conversion without resorting to gimmicks or dark patterns.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Scalability and Future-Proofing",
            content: "We design architectures that can cope with new products, markets and channels, reducing rebuilds and avoiding technical dead ends as trading volumes, integrations and expectations grow.",
            image: "web-dev-proofing.webp",
          },
          {
            title: "Ongoing Performance Optimisation",
            content: "We offer ongoing monitoring of performance, security and behaviour as part of continued optimisation, using regular reviews and targeted improvements to keep your ecommerce site fast, stable and aligned with evolving best practice.",
            image: "web-dev-perfopt.webp",
          },
        ]}
        ctaTitle={"See Our Case Studies"}
        ctaContent={"Explore how we have helped other brands improve their ecommerce platforms and results by visiting our case studies page."}
        ctaText={"Case Studies"}
        ctaLink={"/digital-marketing-case-studies"}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Ready to Build a Smarter eCommerce Platform?"}
        content={(
          <>
            <p>
              If your current store feels fragile, outdated or hard to manage, it is time to rethink the foundations. Our ecommerce web development services help you plan, build and enhance platforms that are ready for real-world complexity. 
            </p>
            <p>
              From integrations and performance to security and scalability, we engineer ecommerce sites that work harder for both your customers and your team.
            </p>
            <p>
              Ready to see what a smarter platform could do for you? Speak to Seek Marketing Partners today to discuss your ecommerce web development project.
            </p>
          </>
        )}
        ctaText2={"Get a Web Development Consultation"}
        ctaLink2={"/contact"}
      />
    </Layout>
  );
};

export default EcommerceWebDev;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "ecommerce-web-development" }) {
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