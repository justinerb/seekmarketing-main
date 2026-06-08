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

const Joomla = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Skilled Joomla Developers for Stability and Scale"}
        subText={"When your website sits at the heart of your operations, you can’t afford guesswork. Seek Marketing Partners provides Joomla developers who build, refine, and maintain websites engineered for performance, security, and long-term reliability. From custom functionality to multi-site ecosystems, we turn Joomla into a dependable asset that actually supports your business goals."}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"Why Joomla Works for Serious, Content-Heavy Websites"}
        content={(
          <>
            <p>Not every CMS is built for complex structures. Joomla is. It’s designed for organisations managing large volumes of content, multiple teams, and evolving functionality – all without sacrificing performance or governance.</p>
            <p>As a Joomla development agency, we help brands unlock the real strengths of the platform: stability, extensibility, and enterprise-level control.</p>
            <p>With our Joomla web development services, you can:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "Manage huge content libraries with structured workflows" },
                { content: "Maintain strict permission levels across teams and departments" },
                { content: "Customise the platform to suit your operational processes" },
                { content: "Integrate external systems without compromising performance" },
                { content: "Keep your website secure, scalable, and technically sound" },
              ]}
            />
            <p>When built properly, Joomla becomes a long-term platform you can trust, not another digital headache.</p>
          </>
        )}
        image={"slider-joomla.webp"}
        images={images}
      />
      <WebDevBannerSection
        header={"Your Joomla Team: Engineers, Problem-Solvers & Strategic Partners"}
        content={(
          <>
            <p>
              Seek Marketing Partners offers technical guidance, long-term support, and a data-driven approach that transforms your Joomla website into a tool your business can rely on. Our Joomla developers understand the framework inside out, and we implement it in a way that reduces friction across your entire digital ecosystem.
            </p>
          </>
        )}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"How We Approach Joomla Web Design and Development"}
        subText={[
          `Building on <a href="https://www.joomla.org/about-joomla.html">Joomla</a> demands more than creative flair. It requires an understanding of the platform’s structure, capabilities, and technical nuances. Our process ensures your website is built with accuracy, clarity, and longevity in mind.`
        ]}
        cards={[
          {
            title: "Technical Assessment & Planning",
            content: "We start by examining your current setup, performance gaps, and architectural needs. This gives us the full picture and ensures every decision we make serves your business, not just the build.",
            image: "icon_path.webp",
          },
          {
            title: "Thoughtful, Usability-Driven Design",
            content: "Our Joomla web design services prioritise clean structure, logical content flow, and user journeys that don’t require explanation. We design for clarity first, then layer in brand identity and design details that build trust.",
            image: "icon_seo.webp",
          },
          {
            title: "Robust Development & Implementation",
            content: "Our Joomla developers write clean, maintainable code and build systems that remain stable under pressure. Whether we’re creating custom extensions or integrating existing tools, everything we build supports long-term performance.",
            image: "icon_promo.webp",
          },
          {
            title: "Quality Assurance & Governance Checks",
            content: "Before launch, we test everything: security, accessibility, permissions, load speed, and editorial workflow. This ensures your team can confidently manage the website without relying on constant developer intervention. test thoroughly before launch and refine post go-live, using data and feedback to guide ongoing improvements.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"Why Businesses Choose Seek Marketing Partners"}
        subText={"Many agencies can offer Joomla development and build websites. Few can build them with the consistency, discipline, and strategic clarity required by larger organisations. That’s what sets Seek Marketing Partners apart."}
        columns={[
          {
            title: "Operational Reliability",
            content: "We focus on stability first, because a website that breaks under pressure isn’t an asset. We build Joomla websites you can trust every day of the year.",
          },
          {
            title: "Seamless System Integration",
            content: "From CRMs and payment systems to internal tools, we make sure your Joomla website connects cleanly with the platforms you already use.",
          },
          {
            title: "Structured, Governed UX",
            content: "Our user experience approach is built for organisations managing large teams and multiple user roles with workflows that reduce mistakes, not create them.",
          },
          {
            title: "Enterprise-Ready Scalability",
            content: "We build websites that grow with you, from multi-language content to additional brands, divisions, or locations.",
          },
          {
            title: "Long-Term Support & Proactive Care",
            content: "We don’t just maintain websites. We optimise them. Improve them. Keep them secure. And ensure they never fall behind modern standards.",
          },
        ]}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <WebDevSliderSection
        header={"How Our Joomla Expertise Translates Into Real Benefits"}
        subText={"A well-built Joomla site should make your operations easier, not harder. Here’s what partnering with Seek Marketing Partners delivers."}
        cards={[
          {
            id: 1,
            title: "Custom-Built Functionality",
            description:
              "We develop tailored components, extensions, and integrations that support your exact business processes. No bloated add-ons, no unnecessary complexity – just tools that improve day-to-day operations.",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 2,
            title: "Simplified Content Management",
            description:
              "Your team should be able to update your website without stress. We configure Joomla so content workflows are straightforward, consistent, and error-free.",
            imageBg: "#95BF47",
          },
          {
            id: 3,
            title: "Consistency Across Every Touchpoint",
            description:
              "Whether you manage one brand or several, we use structured templates and design systems to ensure everything stays cohesive, accessible, and on-brand.",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Security You Can Depend On",
            description:
              `We prioritise best-practice security, from <a href="https://learn.microsoft.com/en-us/azure/well-architected/security/harden-resources">hardened architecture</a> to regular audits, so your website stays protected against vulnerabilities and misuse.`,
            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "Strong Performance at Scale",
            description:
              "We optimise Joomla to run smoothly under heavy traffic, complex structures, and expansion – ensuring your website performs just as well on day 1,000 as it does on launch day.",
            imageBg: "#1C1C1C",
          },
        ]}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"Powerful Joomla Solutions Backed by Real Expertise"}
        subText={"Our Joomla web development services are grounded in technical expertise, strategic clarity, and long-term partnership. Here’s how we add value beyond the build:"}
        cards={[
          {
            title: "Purpose-Built Joomla Websites",
            content: "Every website is crafted around your operational needs – combining clean code, strong UX, and structural clarity to create a platform that works within your workflows, not against them. We make sure every component supports efficiency, making your website easier to manage and more reliable for your teams.",
            image: "web-dev-perfopt.webp",
          },
          {
            title: "Advanced Integrations & Extensions",
            content: "We build or integrate custom components that streamline your internal processes, connect data sources, and reduce repetitive tasks across your organisation. Our integrations are engineered for long-term stability, ensuring every system communicates cleanly and consistently.",
            image: "web-dev-marketing.webp",
          },
          {
            title: "SEO-Structured Architecture",
            content: "We build with SEO fundamentals baked in – optimised markup, fast load times, structured navigation, and clean URLs that support search visibility from day one. This strong technical foundation gives your content a better chance of ranking and performing in competitive search environments.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Conversion-Focused Design Decisions",
            content: "Our design decisions are grounded in behaviour data, not aesthetics alone. Every section, interaction, and flow directs users toward the actions that matter most, helping you turn more visitors into engaged leads or customers.",
            image: "services-image1.webp",
          },
          {
            title: "Secure, Scalable Frameworks",
            content: "We architect Joomla websites to evolve as your organisation grows – with the technical backbone to support additional content, languages, brands, or systems without performance loss. This future-ready structure keeps your site stable even as demands increase and digital expectations rise.",
            image: "web-dev-perfopt.webp",
          },
          {
            title: "Long-Term Partnership & Improvement",
            content: "We remain hands-on after launch – updating, refining, and strengthening your website so it remains a stable, high-performing asset through every stage of your growth. Our proactive approach ensures your Joomla platform keeps pace with new technologies and changing business needs.",
            image: "letstalk.webp",
          },
        ]}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Build a Stronger, Smarter Website with the Right Joomla Developers"}
        content={(
          <>
            <p>
              With Seek Marketing Partners, your Joomla website becomes more than a CMS – it becomes a reliable, secure, and scalable platform that supports every part of your digital strategy. Our developers build with discipline, our designers build with clarity, and our strategists build for measurable impact.   
            </p>
            <p className="font-bold">
              If you're ready for a stable, future-ready Joomla website, we’re here to build it properly. 
            </p>
            <p>
              And because every organisation operates differently, we tailor your Joomla setup to match your internal processes, content structure, and long-term goals – ensuring your website becomes an asset your teams can trust, not a system they struggle to maintain.
            </p>
          </>
        )}
        ctaText2={"Get a Web Development Consultation"}
        ctaLink2={"/contact"}
      />
    </Layout>
  );
};

export default Joomla;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "joomla" }) {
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