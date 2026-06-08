import React from "react";
import { Link } from "gatsby";
import Layout from "../../../components/Layout";

import HeroSection from "../../../components/Services/SEOServices/HeroSection";
import ChallengesSection from "../../../components/Services/SEOServices/ChallengesSection";
import BenefitsSection from "../../../components/Services/SEOServices/BenefitsSection";
import ApproachSection from "../../../components/Services/SEOServices/ApproachSection";
import ExploreMoreSection from "../../../components/Services/SEOServices/ExploreMoreSection";
import WhyChooseSection from "../../../components/Services/SEOServices/WhyChooseSection";
import ReadyToBoost from "../../../components/Services/SEOServices/ReadyToBoost";

import InfinityList from "../../../components/InfinityList";

import Faqs from "../../../components/Faqs";

import { graphql } from "gatsby";
import SEO from "../../../components/SEO/SEO";
import { Breadcrumb } from "../../../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const seoConsulting = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="SEO Consulting Services That Deliver Measurable Outcomes"
        Content="If search is underdelivering, you need SEO consulting services that treat organic as a product, not a checklist. Seek Marketing Partners offers SEO consultancy aimed at diagnosing structural barriers, prioritising work by potential impact, and embedding with teams to support revenue growth tracking. "
        CTA={{ Text: "Get an SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What are SEO Consultants?"}
        htmlContent={(
          <>
            <p className="text-left">
              SEO consultants are specialists who find out why your site isn’t getting the organic results it should, then build a plan to fix it.
            </p>
            <p className="text-left">
              At Seek Marketing Partners, our search engine optimisation consultants review technical issues, content gaps and authority signals, and rank actions by business impact.
            </p>
            <p className="text-left">
              Through SEO consulting services, we guide your teams on what to do first, how to measure progress and how to turn search into a reliable source of traffic, leads and revenue.
            </p>
          </>
        )}
        Image="organicSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Why Do You Need An SEO Marketing Consultant?"}
        htmlContent={(
          <>
            <p className="text-left">
              Bringing an SEO marketing consultant into your organisation should change how decisions get made. You’re not buying tactical support — you’re buying prioritisation, risk management, and a clear path from insight to impact.
            </p>
            <p className="text-left">
              A senior SEO marketing consultant from Seek Marketing Partners will:
            </p>
            <InfinityList
              theme="dark"
              list={[
                { content: "Translate technical and content issues into business risks and opportunities." },
                { content: "Prioritise initiatives by revenue, not by ease." },
                { content: "Build a measurement that attributes value to organic work." },
                { content: "Create governance so gains persist across product and marketing changes." },
              ]}
            />
            <p className="text-left">
              For forecasts, we provide modelled projections with confidence intervals based on current data, though results depend on many external factors.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get an SEO Consultation
                </button>
              </Link>
            </div>
          </>
        )}
        Image="localSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our SEO Consultancy Framework"}
        subHeader={[
          "Before we tell you what to fix, we make sure we understand how your business wins.",
          "We look at traffic, demand, competitors, content operations and development capacity, then build a sequence of SEO work your teams can actually deliver.",
          "Here’s what that process looks like:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your site’s structure, indexation, speed, UX issues and current rankings to find what’s blocking growth.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We turn audit findings into a prioritised roadmap that aligns with your commercial goals and internal resources.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawls, tags, schema and site health so search engines can access, understand and rank your pages",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We plan and brief content that targets intent, closes gaps and supports the keywords you need to win.",
          },
          {
            cardNumber: "5",
            cardTitle: "On-Going Optimisation",
            content:
              "We measure, refine and roll improvements across templates and sections so SEO gains keep compounding over time.",
          },
        ]}
        CTACard={{
          content: "Boost your rankings and revenue with a tailored SEO plan. Book your free consultation today, and let’s turn data into real growth.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"What’s Included on Our SEO Consulting Services"}
        subHeader={
          "Our SEO consulting services cover every lever that affects organic growth — from site health and content to authority, UX and local visibility."
        }
        Cards={[
          {
            title: "Technical SEO",
            content:
              "We audit structure, speed, crawlability, indexation and schema, then fix the issues stopping search engines from fully understanding your site. We work with your developers to implement changes without breaking your current stack.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content strategy",
            content:
              "We map the topics your audience searches for, fill gaps against competitors and brief writers so every page targets a clear intent. We align content with commercial goals, not just traffic.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../../content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Conversion rate optimisation",
            content:
              `We analyse user journeys, forms and page layouts to remove friction and boost conversions from existing traffic. We test changes, measure uplift and roll out winning versions across your key pages.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../../conversion-rate-optimisation-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Local SEO",
            content:
              `We optimise <a href="https://www.forbes.com/councils/theyec/2021/05/06/why-google-my-business-is-more-important-than-ever-in-2021/" className="text-seekred hover:underline">Google Business Profiles</a>, citations, location pages and reviews so you show up for nearby searches. We help multi-location brands keep NAP data consistent and win in local packs.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Off-Page SEO",
            content:
              `We <a href="https://www.indeed.com/career-advice/career-development/brand-authority" className="text-seekred hover:underline">build authority</a> through safe, targeted link acquisition, brand mentions and digital partnerships. We monitor link quality, disavow risks and make sure your profile supports priority keywords.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO",
            content:
              "Achieve long-term visibility through strategic keyword targeting, in-depth audits, and quality content. We help your website rank naturally, build authority, and stay competitive without depending on paid advertising or short-term tactics.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We improve titles, headers, internal links and structured data so each page is easier to rank. We match content to keywords, search intent and UX best practice to lift visibility.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Digital PR and link-building strategy",
            content:
              "We plan outreach that earns links from relevant, high-authority sites in your sector. We focus on stories, assets and partnerships that actually get coverage, so your authority grows in a clean, defensible way.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../../digital-pr-services",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your SEO Marketing Consultants?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners is an award-winning SEO agency that helps organisations turn organic search into a dependable growth channel. We don’t guess; instead, we diagnose, prioritise and show you the commercial upside before you invest.
            </p>
            <p className="text-_1626 text-white font-poppins">
              Our SEO consultancy service combines technical expertise, content strategy and authority building with clear, board-ready reporting. That means your marketing, product and leadership teams always know what’s happening and why.
            </p>
            <p className="text-_1626 text-white font-poppins">
              Whether you manage multiple sites, operate in a competitive niche or need to align SEO with sales, we bring senior specialists who’ve done it before — and can do it again for you.
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Book a Diagnostic to Turn Search Into Predictable Growth"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              For structured, accountable SEO consulting that treats organic growth as a strategic asset, partner with Seek Marketing Partners. Book a 30-minute discovery call to identify key opportunities, outline a focused roadmap, and see how our SEO consultancy fits your delivery model.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Review case studies, request pricing, or schedule your consultation today to start implementing high-impact SEO improvements that deliver measurable business results this quarter.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get an SEO Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"onPageSEO3.webp"}
      />
      <Faqs
        faqTitle={"SEO Consultant FAQs"}
        faqData={[
          {
            question: "Why hire an SEO Consultant?",
            answer: "An SEO consultant brings senior-level diagnosis, prioritisation and governance. We translate technical and content issues into commercial risks and opportunities, focus limited resources on the highest‑impact work, and build reporting that shows leadership exactly how organic search contributes to pipeline and revenue.",
          },
          {
            question: "What does an SEO Consultant do?",
            answer: "We audit technical health, content, authority and competitors; define the opportunity; create a roadmap; guide implementation with your dev and content teams; and track outcomes. Then we iterate — testing, measuring and scaling what works to turn organic into a dependable growth channel.",
          },
          {
            question: "Do you offer SEO consultancy nationwide?",
            answer: "Yes. We support organisations across the UK (and internationally) with remote-first delivery, secure access, and clear cadences for stand‑ups, reviews and reporting. We’re experienced with multi‑site, multi‑brand environments and collaborate smoothly with internal stakeholders and other agencies.",
          },
          {
            question: "How long should you work with an SEO consultant?",
            answer: "Expect an initial discovery and audit phase (typically 4–6 weeks), followed by a delivery cycle where meaningful results usually build over 3–6 months. Complex sites or competitive markets can take longer. We set milestones, measure progress, and adjust the plan as data comes in.",
          },
        ]}
      />
    </Layout>
  );
};

export default seoConsulting;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "seo-consulting" }) {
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
