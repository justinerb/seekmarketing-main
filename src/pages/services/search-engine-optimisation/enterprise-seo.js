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

const enterpriseSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Strengthen Visibility at Scale with Enterprise SEO Services"
        Content="Scaling organic growth across a large, complex website requires more than incremental fixes. Our enterprise SEO services are designed to support large-scale visibility, strengthen brand protection, and deliver measurable performance across thousands (or even millions) of pages."
        CTA={{ Text: "Schedule a Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Enterprise SEO Challenges That Slow Growth"}
        htmlContent={(
          <>
            <p className="text-left">
              Enterprise sites don’t underperform because they lack content; they underperform because complexity multiplies friction. Technical issues are harder to diagnose, content governance becomes difficult at scale, and multiple teams must align before changes are implemented.
            </p>
            <p className="text-left">
              Enterprise brands also face intense competition, layered technical environments, cross-functional stakeholder requirements, and multi-level reporting expectations - meaning standard SEO activity rarely delivers sustained, scalable impact.
            </p>
          </>
        )}
        Image="nationalSEO2.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"What Enterprise SEO Done Right Delivers"}
        htmlContent={(
          <>
            <p className="text-left">
              When enterprise search engine optimisation is built on the right structure, your organisation gains greater control: clearer priorities, stronger technical foundations, improved content performance, and reporting frameworks that serve every stakeholder.
            </p>
            <p className="text-left">
              Enterprise SEO strengthens visibility and supports sustained growth in competitive markets while managing technical complexity and cross-functional reporting demands - the core levers required for scalable, long-term performance.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Schedule a Consultation
                </button>
              </Link>
            </div>
          </>
        )}
        Image="fintech2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach Enterprise SEO at Scale"}
        subHeader={[
          "Our method is designed for enterprise realities: large data sets, competing priorities, and the need to validate decisions before rolling out site-wide changes.",
          "Here’s what that process looks like:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Research and analysis",
            content:
              "We benchmark performance, assess technical constraints, and align on goals, governance, and communication frameworks so the campaigns runs efficiently.",
          },
          {
            cardNumber: "2",
            cardTitle: "Insight generation",
            content:
              "We translate audits, competitor intelligence, and keyword gaps into prioritised opportunities - ensuring effort is directed toward measurable impact.",
          },
          {
            cardNumber: "3",
            cardTitle: "Strategy development",
            content:
              "We build an enterprise roadmap that connects technical, content, and authority improvements to commercial objectives and stakeholder KPIs.",
          },
          {
            cardNumber: "4",
            cardTitle: "Expert implementation",
            content:
              "We execute within structured approval processes - protecting brand integrity, supporting internal teams, and delivering change in a controlled, scalable way.",
          },
          {
            cardNumber: "5",
            cardTitle: "Reporting and optimisation for results",
            content:
              "We track progress clearly, review performance regularly, and refine priorities based on data insights - so improvements build momentum over time.",
          },
        ]}
        CTACard={{
          content: "Unlock your website’s full potential with our enterprise SEO services. ",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"What Our Enterprise SEO Services Include"}
        subHeader={
          "At Seek Marketing Partners, our enterprise SEO solutions operate as a connected system - spanning technical performance, content scalability, authority development, and stakeholder-ready reporting."
        }
        Cards={[
          {
            title: "Technical SEO Audits",
            content:
              "Identify indexation, crawl, architecture, and performance issues at scale, then deliver a prioritised roadmap aligned with business impact and implementation feasibility.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Strategy & Optimisation",
            content:
              "Audit and restructure content to better match intent, consolidate duplication, and develop scalable templates that improve performance across large page sets.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "On-Page SEO",
            content:
              "Optimise internal linking, headings, metadata, and page structure so categories, hubs, and priority pages strengthen relevance and support improved engagement.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "Strengthen authority through relevant, risk-aware link earning and brand visibility initiatives that support competitive organic performance.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Digital PR",
            content:
              "Secure high-quality media coverage that builds brand credibility and earns natural links - supporting long-term visibility in competitive markets.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Local SEO",
            content:
              "Improve location visibility through consistent listings, location-specific pages, and review optimisation - particularly valuable for multi-branch organisations.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Global SEO",
            content:
              "Support international expansion with structured country and language targeting, technical configuration, and localisation strategies so each market is positioned appropriately.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Data Analysis & Reporting",
            content:
              "Deliver stakeholder-ready reporting across visibility, traffic quality, engagement, and commercial outcomes - improving clarity and supporting informed decision-making.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
        ]}
        CTA={{
          ctaText2: "Schedule a Consultation",
        }}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Enterprise SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              An enterprise SEO agency should do more than recommend changes - it should help you implement the right changes responsibly, across complex systems, with measurable impact.
            </p>
            <p className="text-_1626 text-white font-poppins">
              At Seek Marketing Partners, our focus is clear: prioritise initiatives that influence commercial KPIs, validate impact where feasible, and build repeatable delivery frameworks so enterprise SEO becomes structured and scalable - not just ongoing activity.
            </p>
            <p className="text-_1626 text-white font-poppins">
              If you’re looking for an enterprise SEO expert who can turn complexity into controlled momentum and keep stakeholders aligned, you’re in the right place.
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Take Control of Enterprise Search Performance?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Let’s replace reactive activity with a structured enterprise SEO strategy built for scale, governance, and measurable growth.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Schedule a Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"whiteLabelPPC2.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What are enterprise SEO services?",
            answer: "Enterprise SEO services are structured search strategies designed for large, complex websites. They focus on scalability, technical depth, governance, and reporting that supports multiple stakeholders.",
          },
          {
            question: "How does enterprise SEO differ from traditional SEO?",
            answer: "Enterprise SEO operates at greater scale and complexity. It involves larger site architectures, advanced tooling, cross-team collaboration, and structured reporting aligned to commercial KPIs.",
          },
          {
            question: "What challenges does enterprise SEO solve?",
            answer: "Enterprise SEO addresses technical complexity, competitive search landscapes, large-scale content management, international targeting, and stakeholder coordination across departments.",
          },
          {
            question: "How long does enterprise SEO take to show results? ",
            answer: "Timelines depend on competition, technical condition, and implementation speed. While early indicators may appear within months, sustainable impact typically builds progressively over time.",
          },
          {
            question: "Do you provide enterprise SEO management and stakeholder reporting?",
            answer: "Yes. Enterprise SEO requires clear reporting tailored to different audiences, from operational teams to leadership - with visibility tied to commercial KPIs and ROI.",
          },
          {
            question: "Do enterprise SEO services include international or multi-region support?",
            answer: "Enterprise sites often operate across multiple countries or regions, and competitors commonly include international SEO as part of enterprise capability. ",
          },
        ]}
      />
    </Layout>
  );
};

export default enterpriseSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "enterprise-seo" }) {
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
