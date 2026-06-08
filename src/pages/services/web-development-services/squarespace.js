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

const Squarespace = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Strategic Squarespace Web Development That Delivers Results"}
        subText={"A Squarespace site should do more than look good. Seek Marketing Partners offers Squarespace web development designed around business goals, data, and performance. From structured page templates to advanced customisation and integrations, our developers and designers turn the platform into a dependable marketing asset that supports measurable growth - not a static brochure site."}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"Squarespace for Brand-Led, Performance-Focused Websites"}
        content={(
          <>
            <p>Squarespace isn’t designed for endless complexity - it’s built for clarity, control, and consistency. For organisations that need a strong digital presence without the overhead of a heavyweight CMS, it offers a reliable, well-governed foundation.</p>
            <p>As a Squarespace website development agency, we help brands get far more out of the platform than a standard build. Our approach focuses on structure, performance, and commercial intent - not just aesthetics. With our services, you can:</p>
            <InfinityList 
              theme={"dark"}
              list={[
                { content: "Maintain a consistent, on-brand experience across every page" },
                { content: "Launch and manage content without relying on developers day-to-day" },
                { content: "Build flexible page templates that support conversion and growth" },
                { content: "Integrate marketing tools and analytics cleanly" },
                { content: "Run a stable, secure website with minimal technical debt" },
              ]}
            />
            <p>When implemented properly, Squarespace becomes a dependable marketing platform - not a compromise.</p>
          </>
        )}
        image={null}
        images={images}
      />
      <WebDevBannerSection
        header={"Your Squarespace Builders, Problem-Solvers & Partners"}
        content={(
          <>
            <p>
              Seek Marketing Partners delivers web development with a commercial mindset. We provide strategic guidance, ongoing support, and a data-led approach that turns Squarespace into a platform your business can rely on. As experienced Squarespace website builders, we understand where the platform excels and where careful planning is needed, so your site works cleanly within your wider digital ecosystem.
            </p>
          </>
        )}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"Our Squarespace Web Development Process"}
        subText={[
          "Squarespace simplifies a lot of technical decisions, but that doesn’t remove the need for structure, planning, or discipline. Our Squarespace website development process is built to deliver websites that are clear to use, easy to manage, and dependable as part of a wider marketing operation."
        ]}
        cards={[
          {
            title: "Discovery, Requirements & Platform Fit",
            content: "We begin by defining what the website needs to achieve and how Squarespace fits into your broader digital ecosystem. This includes content structure, integrations, analytics requirements, and performance expectations, ensuring the platform supports your goals rather than constraining them.",
            image: "icon_path.webp",
          },
          {
            title: "Design for Clarity and Conversion",
            content: "Our Squarespace development services work focuses on layouts that guide users naturally through the site. Navigation, page hierarchy, and calls to action are designed first, with visual design layered on top to reinforce trust, professionalism, and brand consistency.",
            image: "icon_seo.webp",
          },
          {
            title: "Precise Build & Configuration",
            content: "As experienced Squarespace website builders, we configure templates, styles, and components with care. Where customisation is required, we implement it cleanly and deliberately, avoiding unnecessary complexity that can undermine performance or maintainability.",
            image: "icon_promo.webp",
          },
          {
            title: "Validation, Handover & Long-Term Stability",
            content: "Before launch, we test responsiveness, accessibility, tracking, and content management workflows. We ensure your team can update and manage the site confidently, while maintaining the standards needed for performance, security, and ongoing optimisation.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"Why Should You Choose Seek Marketing Partners"}
        subText={"Squarespace is often treated as a simple website builder. We don’t. Seek Marketing Partners approaches Squarespace web development as part of a wider marketing and operations stack - designed to support growth, not just launch a site."}
        columns={[
          {
            title: "Predictable Site Performance",
            content: "We build Squarespace websites that behave consistently in day-to-day use. Clear layouts, disciplined configuration, and sensible limits keep performance dependable.",
          },
          {
            title: "Marketing Stack Alignment",
            content: "Your website needs to support reporting and lead flow. We connect Squarespace with analytics, CRM, email platforms, and marketing tools without introducing fragile workarounds.",
          },
          {
            title: "Content Simplicity for Teams",
            content: "We design Squarespace sites so internal teams can manage content confidently. Clear page structures reduce mistakes and maintain brand consistency.",
          },
          {
            title: "Flexible Growth Paths",
            content: "We plan Squarespace builds to accommodate change - new campaigns, expanded content, or additional locations - without forcing rebuilds.",
          },
          {
            title: "Ongoing Monitoring & Improvement",
            content: "We actively review and improve Squarespace websites over time, keeping them secure, usable, and aligned with modern expectations.",
          },
        ]}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <WebDevSliderSection
        header={"What Strong Squarespace Implementation Delivers"}
        subText={"Squarespace works best when it’s treated as a system, not a shortcut. Seek Marketing Partners applies structure and intent to ensure the platform delivers measurable, long-term value."}
        cards={[
          {
            id: 1,
            title: "Clean, Disciplined Builds",
            description:
              "We configure Squarespace with restraint, keeping designs purposeful and avoiding over-customisation that undermines maintainability.",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 2,
            title: "Low-Friction Content Management",
            description:
              "Your team shouldn’t need instructions to update the site. We design layouts and page rules that make changes predictable and safe.",
            imageBg: "#95BF47",
          },
          {
            id: 3,
            title: "Consistent User Experience",
            description:
              "We establish clear layout patterns and navigation logic so users encounter a coherent experience across the entire website.",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Managed Risk by Design",
            description:
              "By working within Squarespace’s hosted environment and applying best practice configuration, we reduce exposure to common technical issues.",
            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "Reliable Performance as You Grow",
            description:
              "We plan Squarespace sites to handle increased content and activity without degrading speed, usability, or structure.",
            imageBg: "#1C1C1C",
          },
        ]}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"Squarespace Solutions Backed by Strategic Expertise"}
        subText={"Our Squarespace web development services combine platform knowledge, commercial insight, and long-term thinking. We don’t just build sites - we design systems that support marketing performance and operational clarity."}
        cards={[
          {
            title: "Strategically Built Squarespace Platforms",
            content: "We design Squarespace sites around how your organisation operates - prioritising clarity, consistency, and ease of management so teams can work confidently within the platform.",
            image: "web-dev-perfopt.webp",
          },
          {
            title: "Purposeful System Connections",
            content: "From reporting tools to CRM and marketing platforms, we connect Squarespace to the systems that support your decision-making and lead management, avoiding fragile or unnecessary workarounds.",
            image: "web-dev-marketing.webp",
          },
          {
            title: "SEO-Driven Foundations",
            content: "We establish strong SEO foundations from the start, including logical page structure, optimised assets, and navigation that supports discoverability and sustainable search performance.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Design That Drives Action",
            content: "Visual design supports function. We shape user journeys deliberately, ensuring each page helps move visitors toward enquiry, engagement, or conversion.",
            image: "services-image1.webp",
          },
          {
            title: "Growth Without Rebuilds",
            content: "We plan Squarespace sites to evolve over time, supporting new content, campaigns, and business needs without requiring constant restructuring.",
            image: "web-dev-perfopt.webp",
          },
          {
            title: "Continuous Improvement, Not One-Off Delivery",
            content: "We don’t treat launch as the finish line. We continue to improve, optimise, and strengthen your Squarespace website so it remains aligned with business goals and modern standards.",
            image: "letstalk.webp",
          },
        ]}
        images={images}
      />
      <WebDevPresenceSection 
        header={"Build a Squarespace Website That Works Harder for Your Business"}
        content={(
          <>
            <p>
              Seek Marketing Partners approaches Squarespace as part of a wider digital operation, not a standalone design exercise. We build Squarespace websites that are structured, dependable, and aligned with how your business actually works - supporting marketing performance, internal teams, and long-term growth.   
            </p>
            <p className="font-bold">
              If you need Squarespace web development delivered with intent and discipline, not shortcuts, we’re ready to do it properly. 
            </p>
            <p>
              Every Squarespace build we deliver is shaped around your organisation’s content structure, workflows, and future plans. That means fewer compromises, smoother day-to-day management, and a website your teams can rely on as the business evolves.
            </p>
          </>
        )}
        ctaText2={"Get a Web Development Consultation"}
        ctaLink2={"/contact"}
      />
    </Layout>
  );
};

export default Squarespace;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "squarespace" }) {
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