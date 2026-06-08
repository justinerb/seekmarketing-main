import React from "react";

import HeroSection from "../../../components/Services/GraphicDesignServices/HeroSection";
import WhatIsGraphicDesign from "../../../components/Services/GraphicDesignServices/WhatIsGraphicDesign";
import ImportanceOfGraphicDesign from "../../../components/Services/GraphicDesignServices/ImportanceOfGraphicDesign";
import WhatWeOffer from "../../../components/Services/GraphicDesignServices/WhatWeOffer";
import DesignThatWorks from "../../../components/Services/GraphicDesignServices/DesignThatWorks";
import OurApproach from "../../../components/Services/GraphicDesignServices/OurApproach";

import LetsMakeSomething from "../../../components/Services/GraphicDesignServices/LetsMakeSomething";
import DesignWithMarketing from "../../../components/Services/GraphicDesignServices/DesignWithMarketing";

import Layout from "../../../components/Layout";
import SEO from "../../../components/SEO/SEO";
import Faqs from "../../../components/Faqs";
import InfinityList from "../../../components/InfinityList";
import { Breadcrumb } from "../../../components/Breadcrumb";

import { graphql } from "gatsby";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
)

const LogoCreation = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <HeroSection
        header={"Logo Design Services That Boost Your Brand’s Impact"}
        subText={"Our logo design services focus on more than aesthetics; we craft distinctive marks that capture attention, communicate your unique value, and support measurable business results. With a process built on analysis and insight, we make it simple for your brand to cut through the noise and connect with the people who matter most."}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhatIsGraphicDesign
        header={"The Strategic Power of Expert Logo Design Services "}
        content={(
          <>
            <p>
              A logo is more than just an image - it’s the cornerstone of your brand identity and the first thing your audience associates with your business. Our professional logo design services harness data-driven insights and creative expertise to develop logos that differentiate your brand in crowded markets.
            </p>
            <p>
              By investing in business logo designs tailored for mid-size and larger companies, you ensure your brand stands out with clarity and confidence across every platform and medium. A well-crafted logo builds recognition quickly and serves as a versatile asset that drives business growth.
            </p>
            <p>
              A strong logo should work everywhere, not just look good in a mock-up. We design for scalability, clarity and accessibility, so your brand stays sharp on social media, large displays and high-speed digital environments without losing impact.
            </p>
          </>
        )}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <ImportanceOfGraphicDesign
        header={"Why Choose Our Logo Design Service?"}
        content={(
          <>
            <p>
              At Seek Marketing Partners, we understand that a logo is a powerful business tool that shapes how your brand is perceived and remembered. Our logo design service is built for medium and large companies that want results, not just visuals.
            </p>
            <p className="font-bold">
              Here’s what our professional logo design solutions provide:
            </p>
            <InfinityList
              theme={"light"}
              list={[
                { title: "Brand Strategy:", content: "Data-driven decisions that maximise recognition and impact" },
                { title: "Custom Design:", content: "Visuals engineered around your goals, audience and market" },
                { title: "Competitive Positionin:", content: "Strategic identities that set you apart from similar brand" },
                { title: "Scalability:", content: "Logos that perform flawlessly across digital and physical touchpoints" },
                { title: "Commercial Value:", content: "Measurable outcomes that link design to business performance" },
                { title: "Specialised Expertise:", content: "A team with real branding, marketing and growth-focused experience" },
              ]}
            />
            <p>
              By choosing our logo design solutions, you’re investing in a strategic asset that drives recognition, loyalty, and long-term growth.
            </p>
          </>
        )}
      />
      <WhatWeOffer
        header={"Types of Logo Design Services We Offer"}
        subText={"We create strategic logo designs that reflect your brand’s position, audience and long-term growth goals. Each logo design service is built to support recognition, scalability and real commercial impact."}
        cards={[
          {
            title: "Wordmark Logos",
            content: "These typography-led logos put your name at the centre of brand recognition. They’re ideal for companies that want a clean, confident identity that remains instantly readable in any format.",
            image: "whatweoffer1.png"
          },
          {
            title: "Combination Marks",
            content: "A combination of text and visual marks provides flexibility across campaigns, platforms and print. This option delivers both memorability and practicality, giving you more control over how your brand appears.",
            image: "whatweoffer2.png"
          },
          {
            title: "Emblem Logos",
            content: "Emblems use enclosed shapes or badges to communicate heritage, credibility and trust. They work particularly well for organisations that want a sense of authority and a long-standing reputation.",
            image: "whatweoffer3.png"
          },
          {
            title: "Abstract Logos",
            content: "Abstract logos use unique shapes and colour systems to represent brand values without relying on literal imagery. This approach delivers strong differentiation in crowded markets and supports high-impact storytelling.",
            image: "whatweoffer4.png"
          },
          {
            title: "Lettermark Logos",
            content: "Lettermarks distil longer names into bold, memorable initials that still convey your brand’s core identity. They are a smart option for companies with complex names or multi-brand structures.",
            image: "whatweoffer5.png"
          },
        ]}
        ctaContent={"Ready to build a logo that truly reflects your organisation? Let’s design one that works as hard as your business."}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
        images={images}
      />
      <DesignThatWorks
        header={"Logo Design That Performs Everywhere"}
        subText={"Logo design is a strategic asset and not just a creative exercise. A high-impact logo drives recognition, supports marketing performance, and scales across every channel where your brand needs to show up."}
        cards={[
          {
            title: "Brand Recognition",
            content: "A logo is often the first touchpoint your audience remembers. When it’s clear, distinct and aligned to your message, you build recognition faster and stand out in competitive markets.",
            image: "design1.png"
          },
          {
            title: "Cross-Platform Scalability",
            content: "A strong logo keeps its clarity and character whether it’s on a mobile screen, billboard, product label or profile image. We design with scalability in mind, so your identity never loses power as it grows.",
            image: "design2.png"
          },
          {
            title: "Marketing Performance",
            content: "Your logo directly influences how people respond to ads, landing pages and campaigns. A considered design supports click-through rates, conversion paths and brand recall across paid and organic channels.",
            image: "design3.png"
          },
          {
            title: "Multi-Audience Trust",
            content: "Large organisations often serve multiple audiences or regions, and your logo must communicate credibility to all of them. We create identities that inspire trust at scale, not just at surface level.",
            image: "design4.png"
          },
          {
            title: "Long-Term Brand Value",
            content: "A high-quality logo reduces rebrands, protects brand equity and strengthens every future marketing investment. By getting it right once, you build a visual asset that pays back for years.",
            image: "design5.png"
          },
        ]}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
        images={images}
      />
      <OurApproach
        header={"Our Logo Design Process: Strategic, Insight-Led, and Built to Last"}
        subText={"At Seek Marketing Partners, we don’t create logos by chance. We follow a structured, results-driven approach that delivers visual identities with measurable impact."}
        columns={[
          { title: "Discovery & Research", content: "Before we design anything, we dig into your brand, market and audience to define your unique position. This gives us clarity on what makes your business different and how a logo can communicate that advantage." },
          { title: "Strategic Planning", content: "Logo design shouldn’t be a creative guess. We align each direction with your wider business goals - whether that’s building trust, enabling growth or supporting multi-market targeting." },
          { title: "Creative Conceptualisation", content: "You don’t get off-the-shelf visuals. We develop original concepts that reflect your identity and use stakeholder feedback to refine them into powerful, recognisable marks." },
          { title: "Technical Production", content: "A strong logo must perform everywhere. We deliver fully engineered assets optimised for print, digital, merchandise, signage and accessibility, supported by clear usage guidelines." },
          { title: "Brand Integration", content: "Your logo shouldn’t exist in isolation. We ensure it fits seamlessly into your brand architecture, supporting campaigns, content, and future expansion without losing consistency." },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <DesignWithMarketing
        header={"Logo Creation Services with a Strategic Marketing Mindset"}
        content={(
          <>
            <p>
              Choosing the right logo partner can transform how your brand is recognised, remembered and trusted. Here’s why medium and large organisations choose Seek Marketing Partners for logo creation:
            </p>
            <InfinityList
              theme={"dark"}
              list={[
                { title: "Sector-Driven Insight:", content: "We build logos using market research, competitive analysis and audience behaviour to make sure they resonate in your industry." },
                { title: "Business-Aligned Strategy:", content: "Every concept is tied to your commercial goals, from brand positioning to multi-market growth, not just visual preference." },
                { title: "Technical Precision:", content: "Your logo is engineered to perform consistently across digital platforms, print, merchandise and large-format use without losing clarity." },
                { title: "Future-Ready Flexibility:", content: "We design scalable identities that can evolve as your business grows, protecting brand equity and reducing future rebranding costs." },
                { title: "Measurable Brand Impact:", content: "We connect design decisions to recognition, perception and conversion metrics, so you can see how your logo supports growth." },
              ]}
            />
            <p>
              Experience logo creation services built for performance, not just aesthetics. Your brand deserves an asset that works as hard as you do.
            </p>
          </>
        )}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "How long does the logo design service usually take?",
            answer: "Timelines depend on the project’s complexity and scale. Typically, a straightforward logo design service takes 2 to 4 weeks from discovery through to final delivery. More complex business logo design services involving multiple concepts, audience testing, and global considerations can take longer. We provide a clear project timeline upfront during the initial consultation."
          },
          {
            question: "What’s included in your professional logo design services?",
            answer: "Our service covers comprehensive brand research, multiple strategic concept options, iterative refinements based on data-driven feedback, technical production of final assets, and support for implementation across all platforms. We deliver professional branding logo services that emphasise business goals, technical precision, and measurable impact."
          },
          {
            question: "Can you handle logos for global brands with cultural differences?",
            answer: "Yes. Our logo design solutions include cross-cultural evaluations to ensure your logo works effectively across diverse markets. We assess colour meanings, symbolism, and typography nuances to avoid cultural pitfalls and create a universally appealing brand asset suitable for international business logo design services."
          },
          {
            question: "How many design options and revisions do I get?",
            answer: "We typically provide multiple initial design concepts reflecting different strategic directions. Through a structured refinement process, we narrow these down based on your feedback, supported by audience testing where applicable. This ensures your final logo is both creatively sound and strategically optimised. Revisions are included to deliver a logo you’re confident in."
          },
          {
            question: "What file formats will I receive with your logo creation services?",
            answer: `As part of our professional logo design services, you receive all <a href="https://www.shopify.com/ph/blog/logo-file-format">essential file types</a> for versatile use—including scalable vector files (AI, EPS, SVG), high-resolution PNGs, JPEGs, and colour-system specifications for print (CMYK, PMS) and digital (RGB, HEX). This technical precision supports flawless logo application in any context.`
          },
        ]}
      />
      {/* <LetsMakeSomething 
        header={""}
        content={(
          <>
          
          </>
        )}
        ctaText1={""}
        ctaLink1={""}
        ctaText2={""}
        ctaLink2={""}
        image={""}
        images={images}
      /> */}
    </Layout>
  )
}

export default LogoCreation

export const data = graphql`
query{
  seo: wpService(slug: {eq: "logo-design"}) {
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
`