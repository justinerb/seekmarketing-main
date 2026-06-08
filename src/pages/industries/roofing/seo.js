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

const roofingSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="A Leading SEO Agency for Roofing Contractors in the UK"
        Content="Seek Marketing Partners is an award-winning SEO agency tailored for roofing companies and contractors across the UK. We combine technical SEO, content strategy and local optimisation to turn search visibility into steady, high-quality roofing leads for your business every month."
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why is SEO Important for Roofers?"}
        htmlContent={(
          <>
            <p className="text-left">
              When homeowners spot a leak or start planning a new roof, they rarely flick through a directory – they search on Google. If your roofing company is buried on page two, those urgent enquiries go straight to a competitor.
            </p>
            <p className="text-left">
              When misinformation spreads, educational content is your moat. Did you know that nearly all consumers <a href="(about 97%)">(about 97%)</a> now use online channels to research local products or services before choosing one? So without a clear SEO strategy, your business risks being invisible at the very moment people are ready to call, request a quote, or book an inspection. search requires clean entities, concise answers, and structured data; we architect content, schemas, and answer patterns to keep your expertise visible as Web3 discovery evolves.
            </p>
          </>
        )}
        Image="roofingSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Benefits You Can Get from Partnering with an SEO Agency"}
        htmlContent={(
          <>
            <p className="text-left">
              Partnering with a specialist roofing SEO agency means you are not guessing why the phone is busy one month and quiet the next. Instead, you have a clear plan, focused on the search terms and locations that matter the most.
            </p>
            <p className="text-left">
              You get expert support on strategy, implementation and measurement, so you are not juggling SEO on top of running crews and managing jobs.
            </p>
            <p className="text-left">
              Most importantly, you turn your website into a reliable channel for qualified roofing leads, rather than just an online brochure that few people ever find.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get Your SEO Consultation Today
                </button>
              </Link>
            </div>
          </>
        )}
        Image="nationalSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to SEO for Roofers"}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your existing website, analytics and search performance to identify technical issues, gaps in content and quick wins for lead generation.",
          },
          {
            cardNumber: "2",
            cardTitle: " Custom Strategy",
            content:
              "We build a practical SEO roadmap around your services, service areas and ideal customers, so every action supports your commercial goals.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl, indexing and speed problems so search engines can properly understand and trust your roofing website.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We plan and create content that answers the questions your prospects actually ask, from emergency repairs to full re-roofs.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We monitor rankings, traffic and enquiries, then refine pages, internal links and content so performance improves month after month.",
          },
        ]}
        CTACard={{
          content: "If you are a roofing company or contractor who is ready to get more leads online, you should talk to one of our SEO experts today to book a consultation and plan your next steps.",
          ctaText: "ook A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Roofing SEO Services We Offer"}
        subHeader={
          "At Seek Marketing Partners, once the foundations are in place, we apply the right mix of roofing SEO services to help you dominate local search, grow visibility and keep your pipeline topped up with quality enquiries."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We optimise your Google Business Profile, maps listings and local pages so nearby homeowners find you quickly when searching for roof repairs, replacements or inspections.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We align titles, headings, copy and internal links with priority roofing keywords, making each core service page clearer for both search engines and potential customers.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We secure relevant backlinks and citations from trade bodies, suppliers, local directories and press, building trust around your domain and supporting stronger rankings over time.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Organic SEO",
            content:
              "We create an ongoing, content-led plan that targets high-intent roofing searches, keeping your brand visible to people researching repairs, replacements and maintenance all year round.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              `We tackle crawl errors, <a href="https://www.malcare.com/blog/google-indexing-issues/">indexing issues</a>, mobile usability and site speed so search engines can easily understand, trust and prioritise your most important roofing pages.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We produce optimised service, location and blog content that explains your roofing work in plain English, answers common questions and reassures cautious homeowners.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Seek Marketing Partners as Your Roofing SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners works best with businesses that take growth and accountability seriously. We bring the same level of focus to roofing SEO as we do to complex, multi-site and multi-brand campaigns.
            </p>
            <p className="text-_1626 text-white font-poppins">
              Our team blends strategic thinking with hands-on delivery, from technical fixes and content planning to analytics and performance reporting.
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your roofing SEO agency, we are honest about what will work and what will not, we avoid jargon, and we build long-term partnerships backed by clear contracts, shared targets and regular reviews.
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Get High-Quality Roofing Leads?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you are ready to bring in more of the right roofing jobs, our SEO experts are here to help. 
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">Get in touch with us today to arrange a consultation and review your current visibility, goals and opportunities.</p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"fintech2.webp"}
      />
      <Faqs
        faqTitle={"FAQs about Roofing SEO"}
        faqData={[
          {
            question: "What are roofing SEO services?",
            answer: "Roofing SEO services are search engine optimisation activities tailored to roofing companies. They combine technical fixes, content, link building and local optimisation so your website appears when people search online for roof repairs, replacements or inspections in the areas you serve.",
          },
          {
            question: "Why partner with an SEO agency dedicated to roofing?",
            answer: "An SEO agency dedicated to roofing understands your services, seasonality and customers, so there is less trial and error. You receive strategies, content, and tracking designed specifically for roofing leads, rather than a generic approach used for every local business.",
          },
          {
            question: "Is SEO for roofing companies and contractors worth it?",
            answer: "For many roofing companies, SEO is one of the most cost-effective ways to generate enquiries. Once core pages rank well, they can bring in leads month after month without the ongoing click costs associated with pure pay-per-click campaigns.",
          },
          {
            question: "When can you expect the results?",
            answer: "SEO is a long-term channel. Some roofing businesses may begin to see early improvements in visibility and enquiries within three to six months, with stronger, more consistent results often developing over six to twelve months.",
          },
          {
            question: "How to measure the success of your roofing marketing campaign?",
            answer: "You can measure roofing SEO success with tools such as Google Analytics and Google Search Console, alongside tracking call volumes, quote requests, contact forms and booked jobs that come from organic search traffic over time.",
          },
        ]}
      />
    </Layout>
  );
};

export default roofingSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "roofing-seo" }) {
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
