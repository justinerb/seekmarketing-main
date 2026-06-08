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
import Faqs from "../../../components/Faqs";
import { Breadcrumb } from "../../../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const SEOMigration = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Expert SEO Migration Services from an Award-Winning Agency"}
        subText={"We are a full-service and award-winning digital marketing agency offering a SEO migration service that protects traffic, preserves rankings, and keeps conversions steady during any platform or domain change."}
        ctaText={"Get an SEO Migration Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"When Do You Need an SEO Migration for Your Website?"}
        content={(
          <>
            <p>A redesign, replatform, or domain move can harm visibility if redirects, content parity, and tracking are mishandled. Broken links, duplicate pages, crawl traps, and missing analytics turn decisions into guesswork. Poor planning often results in lost rankings, fewer enquiries, and months of recovery.</p>
            <p>Choose an experienced SEO migration agency. At <a href="https://seekmarketingpartners.com/about/">Seek Marketing Partners</a>, our SEO website migration services identify risk before it appears with redirect frameworks, content and meta parity checks, structured data validation, <a href="https://support.google.com/webmasters/answer/9205520?hl=en">Core Web Vitals reviews</a>, and analytics continuity. You receive a phased plan, pre-live checks, launch support, and post-live monitoring that protects the pipeline while the new site goes live.</p>
          </>
        )}
        image={null}
        images={images}
      />
      <WebDevBannerSection
        header={"Seek Marketing Partners: Your Trusted SEO Migration Agency"}
        content={(
          <>
            <p>
              Seek Marketing Partners delivers results-focused SEO migration services designed to protect revenue during critical site changes. Our expert team combines proven frameworks, transparent reporting, and fast issue resolution to ensure stable rankings, smooth transitions, and long-term search performance.
            </p>
          </>
        )}
        ctaText={"Get an SEO Migration Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"Strategic Framework for High-Impact SEO Migrations"}
        subText={[
          "We do more than manage migrations – we protect your search visibility and revenue during critical digital transitions. Our team follows proven frameworks and data-backed strategies to ensure your rankings remain stable, your traffic flows uninterrupted, and your new site is built to grow.",
          "We prioritise risk mitigation, technical precision, and strategic alignment so your digital assets don’t just survive the migration – they thrive afterwards."
        ]}
        cards={[
          {
            title: "Data-Driven Migration Strategy",
            content: "We use analytics to guide every step, ensuring redirects, content parity, and technical setups preserve your hard-earned organic performance.",
            image: "icon_path.webp",
          },
          {
            title: "User-Centric Transition",
            content: "We safeguard user journeys by maintaining page equity, crawl paths, and UX continuity – so customers and search engines never feel the change.",
            image: "icon_seo.webp",
          },
          {
            title: "Scalable and Future-Proof Foundation",
            content: "We build migration frameworks designed to adapt to new platforms, evolving structures, and expanding global strategies.",
            image: "icon_promo.webp",
          },
          {
            title: "Continuous Monitoring & Optimisation",
            content: "We track performance before, during, and after launch – rapidly resolving issues and fine-tuning to protect rankings and revenue.",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"Get an SEO Migration Consultation"}
        ctaLink={"/contact"}
        images={images}
      />
      <WebDevServicesSection
        header={"Our SEO Migration Services"}
        subText={"Our SEO migration services support every step of the journey, ensuring a smooth transition from planning to post-launch performance."}
        columns={[
          {
            title: "Technical SEO Audit & Benchmarking",
            content: [
              "Before anything moves, we benchmark your existing performance to understand what’s working, and what’s at risk.",
              "Through detailed analytics, full site crawls, and URL inventory mapping, we create a clear migration baseline. This ensures nothing slips through the cracks and all critical SEO equity is preserved."
            ],
          },
          {
            title: "Redirect & Canonical Strategy",
            content: [
              "We develop a precise redirect and canonical mapping strategy to protect your search visibility.",
              "By preserving link equity and ensuring every legacy URL points to the right destination, we reduce traffic loss, prevent ranking drops, and give search engines a clean, structured signal during and after migration."
            ],
          },
          {
            title: "Content & Metadata Parity",
            content: [
              "We ensure your content, metadata, and structured data move seamlessly to the new environment. This includes title tags, descriptions, headers, schema, and internal links.",
              "The goal is simple: maintain content value, prevent mismatches, and make sure search engines continue recognising your authority after the migration."
            ],
          },
          {
            title: "Quality Assurance & Staging Validation",
            content: [
              "Before launch, we rigorously test everything in staging – redirects, sitemaps, robots directives, structured data, and performance metrics. This proactive QA ensures issues are resolved early, guaranteeing a smooth go-live.",
              "We make sure your migration is precise, stable, and ready for search engine crawlers from day one."
            ],
          },
          {
            title: "Post-Launch Monitoring & Team Enablement",
            content: [
              "Our work doesn’t stop at launch. We monitor logs, indexation, and performance metrics closely to catch and resolve issues fast.",
              "Plus, we provide clear documentation and train your team, so future changes follow a repeatable, safe, and scalable process without putting rankings or traffic at risk."
            ],
          },
        ]}
        ctaText={"Get an SEO Migration Consultation"}
        ctaLink={"/contact"}
      />
      <WebDevSliderSection
        header={"Expert SEO Migration Across Leading Platforms"}
        subText={"Our team understands each system’s architecture, quirks, and SEO impact – enabling us to protect rankings, traffic, and conversions during even the most demanding platform transitions."}
        cards={[
          {
            id: 1,
            title: "Shopify",
            description:
              "Shopify migrations demand meticulous planning to preserve product visibility and traffic. We map every URL, implement clean redirects, and ensure structured data, collections, and product pages retain their equity. By leveraging Shopify’s flexible infrastructure, we deliver smooth transitions without sacrificing performance, rankings, or UX for enterprise-scale storefronts.",
            image: "slider-shopify.webp",
            imageBg: "#95BF47",
          },
          {
            id: 2,
            title: "Magento",
            description:
              "Migrations on Magento often involve complex catalogue structures, multi-store environments, and advanced pricing rules. We develop robust redirect and canonical strategies, maintain metadata parity, and optimise crawl paths. Our approach ensures your large inventory and layered navigation migrate seamlessly, keeping organic performance stable throughout the transition.",
            image: "slider-magento.webp",
            imageBg: "#4D4D4D",
          },
          {
            id: 3,
            title: "Wordpress",
            description:
              "For WordPress migrations, we handle everything from full-site crawls to permalink restructuring and schema continuity. Our team ensures posts, pages, taxonomies, and media assets retain their search equity. Whether you’re moving to or from WordPress, we build a stable technical bridge that protects rankings and site authority.",
            image: "slider-wordpress.webp",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 4,
            title: "Wix",
            description:
              "While Wix migrations may seem simple, improper handling can lead to ranking loss. We conduct full URL audits, create redirect frameworks, and align structured content with the new architecture. By optimising sitemaps, metadata, and indexing, we make sure your new Wix environment performs as strongly as your previous platform.",
            image: "slider-wix.webp",
            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "Gatsby",
            description:
              `Migrations involving Gatsby require extra care around headless setups and structured data. We ensure static generation doesn’t break crawlability or indexing, implement clean redirects, and maintain schema integrity. The result: lightning-fast performance paired with seamless SEO continuity – giving your new Gatsby site a strong, search-ready foundation.`,
            image: "slider-gatsbyjs.webp",
            imageBg: "#663399",
          },
        ]}
        ctaText={"Get an SEO Migration Consultation"}
        ctaLink={"/contact"}
        images={images}
      />
      <SmpAdvantageSection 
        header={"The Seek Marketing Partners Edge in SEO Migration"}
        subText={"Enterprise brands trust Seek Marketing Partners as their go-to SEO migration agency, protecting visibility, rankings, and revenue during critical platform and domain transitions."}
        cards={[
          {
            title: "Strategic Migration Roadmapping",
            content: "Every successful SEO migration service begins with a clear, evidence-based plan. We analyse site architecture, benchmark performance, and map critical URLs to build a migration strategy that eliminates guesswork and safeguards the signals search engines rely on.",
            image: "web-dev-proofing.webp",
          },
          {
            title: "Seamless Digital Ecosystem Alignment",
            content: "Migration isn’t just about moving content – it’s about maintaining your marketing momentum. We ensure your new site fits perfectly with your SEO, PPC, and content workflows, turning migration from a risk into an opportunity for performance gains.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Preserving User Experience and Crawl Integrity",
            content: "Your users and search engines should barely notice the move. Through clean redirect frameworks, structured metadata migration, and crawl path preservation, we maintain user trust, minimise ranking volatility, and keep your site discoverable from day one.",
            image: "web-dev-banner.webp",
          },
          {
            title: "Scalable, Future-Ready Migration Frameworks",
            content: "We design migration strategies built to grow with your business. Whether shifting platforms, restructuring global sites, or expanding markets, our approach creates a stable, scalable SEO foundation ready to support tomorrow’s ambitions without disrupting today’s results.",
            image: "web-dev-datadriven.webp",
          },
          {
            title: "Transparent Post-Launch Monitoring",
            content: "We don’t disappear after launch. Our team continuously monitors crawl logs, indexation, and performance metrics to catch and fix issues early. This proactive approach ensures your new site remains stable, visible, and competitive after the switch.",
            image: "web-dev-perfopt.webp",
          },
          {
            title: "Team Empowerment and Knowledge Transfer",
            content: "Our SEO website migration services go beyond execution. We document the entire process and train your internal teams, creating repeatable systems that make future updates faster, safer, and more efficient – without relying on guesswork.",
            image: "web-dev-marketing.webp",
          },
        ]}
        images={images}
      />
      <WebDevPresenceSection 
        header={"We’re the SEO Migration Partner You Can Trust"}
        content={(
          <>
            <p>
              Whether you’re preparing for a major platform change or a full domain migration, launch weekend isn’t the time for guesswork. Work with an experienced SEO migration agency that’s guided complex moves without traffic loss or ranking drops. 
            </p>
            <p>
              We’ll assess your current setup, identify risks, and design a clear, step-by-step plan to protect your visibility and performance. From strategy to execution and post-launch support, our SEO migration service keeps everything stable and measurable. Tell us your plans, and we’ll map the safest, smartest path to a clean cutover.
            </p>
          </>
        )}
        ctaText2={"Get an SEO Migration Consultation"}
        ctaLink2={"/contact"}
      />
      <Faqs
        faqTitle={"FAQs About SEO Migration"}
        faqData={[
          {
            question: "What is an SEO website migration?",
            answer: "An SEO migration is a structured process designed to preserve organic visibility when changing platforms, domains, templates, or site architecture. It coordinates redirects, content parity, technical configurations, and analytics tracking so rankings and conversions remain stable throughout the transition.",
          },
          {
            question: "How long does a website migration take?",
            answer: "Smaller brochure-style websites typically take 4-6 weeks, including quality assurance. More complex ecommerce or multi-region migrations can take 8-12 weeks or longer, depending on content readiness, engineering resources, and approval cycles.",
          },
          {
            question: "How much does it cost to move a website?",
            answer: "Costs depend on scope, templates, integrations, and technical complexity. Pricing is based on required effort, risk level, and specialist involvement. After a short discovery, we provide a fixed-scope proposal with milestones, timelines, and expected outcomes.",
          },
          {
            question: "Can a built-in plugin handle a website migration?",
            answer: "Plugins can help with execution (e.g., redirects, sitemaps), but they don’t replace strategy, QA, or cross-team coordination. Use tools to support implementation – not to define the migration plan.",
          },
          {
            question: "Will migrating my website affect SEO?",
            answer: "Minor fluctuations are normal as search engines recrawl and re-index. A well-executed plan with parity and clean redirects keeps disruption minimal. Traffic and rankings usually stabilise within a few weeks.",
          },
          {
            question: "Is it normal for rankings to fluctuate even after a successful site migration?",
            answer: "Search engines need time to update indexation and caches. A short settling period of a few weeks is expected, during which dashboards, crawl diagnostics, and log files should be monitored to identify and address anomalies early.",
          },
          {
            question: "Does a website migration improve SEO?",
            answer: "Migration itself is designed to preserve existing performance. SEO improvements typically come from cleaner architecture, improved templates, faster load times, and better content – which can be implemented once post-launch stability is achieved.",
          },
          {
            question: "Can website developers handle a website migration?",
            answer: "Developers are crucial for implementation, but SEO migrations require coordination across content, analytics, and strategy. We work alongside development teams to ensure every SEO signal is preserved.",
          },
          {
            question: "Should I migrate my website before speaking to an SEO company?",
            answer: "You may try to migrate your website yourself, but involving SEO experts early helps avoid preventable issues and rework. We align scope, timelines, and acceptance criteria from the start to ensure decisions are made with search visibility in mind.",
          },
          {
            question: "With all the risks, is site migration still worth it?",
            answer: "Yes, if your current platform limits performance, scalability, or security. A structured migration mitigates risk while unlocking opportunities for better UX, faster performance, and modern features that support growth.",
          },
          {
            question: "Does domain migration increase SEO traffic?",
            answer: "A domain move doesn’t increase traffic by itself. Any gains typically come from architecture, content, or performance improvements made during the migration. The main goal is to preserve existing traffic and visibility, then build upon it.",
          },
          {
            question: "What to do after website migration?",
            answer: "Monitor redirects and crawl errors, check key pages for content and metadata parity, review index coverage, update external links and business profiles, and plan post-launch enhancements once stability is confirmed.",
          },
        ]}
      />
    </Layout>
  );
};

export default SEOMigration;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "seo-migration" }) {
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
