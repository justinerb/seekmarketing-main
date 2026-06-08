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

const dentalSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Dental SEO Marketing Services Helping Clinics Win Online "
        Content="Is your dental practice invisible online? With most patients searching on Google, visibility is everything. At Seek Marketing Partners, our dental SEO marketing turns clicks into new appointments—boosting enquiries, filling schedules, and lowering acquisition costs through proven, data-driven strategies that make your practice stand out where it matters most."
        CTA={{ Text: "Get an SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What Is Dental SEO Marketing?"}
        htmlContent={(
          <>
            <p className="text-left">
              Put simply, dental SEO marketing is the process of optimising a dental practice’s website and online presence so that it ranks for patient-driven search queries. This isn’t about vanity traffic, but about making sure you show up when someone searches <span className="italic">“dentist near me”</span> or <span className="italic">“dental implant cost.”</span>
            </p>
            <p className="text-left">
              Our tailored approach includes:
            </p>
            <InfinityList 
              theme="dark"
              list={[
                { content: "Targeted keyword research mapped to procedures and patient concerns" },
                { content: "Technical audits to eliminate slow loading or crawl errors" },
                { content: "Content strategies built around services like cosmetic dentistry, orthodontics, or emergency care" },
                { content: `Local optimisation for <a href="" className="text-seekred hover:!underline">Google Maps</a> and “near me” queries` },
                { content: "Link building and digital PR to build authority" },
              ]}
            />
            <p className="text-left">
              This comprehensive model helps practices transition from sporadic referrals to a steady pipeline of high-intent patients.
            </p>
          </>
        )}
        Image="dentalSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Why Local SEO Matters for Dentists"}
        htmlContent={(
          <>
            <p className="text-left">
              Dentistry is hyper-local. Patients aren’t travelling across the country for a check-up; they want someone nearby. That’s why local visibility is at the heart of our dental practice SEO strategy.
            </p>
            <p className="text-left">
              We optimise your Google Business Profile with accurate categories, high-quality images, and <a href="https://www.crazydomains.com.au/learn/seo-nap-consistency/" className="text-seekred hover:!underline">consistent NAP</a> (name, address, phone). We also manage local citations in trusted directories like Yell, Bing Places, and industry platforms. This ensures that when someone searches <span className="italic">“dentist near me”</span>, your clinic dominates the map pack.
            </p>
            <p className="text-left">
              Positive reviews add another layer, boosting trust with prospective patients and acting as a ranking factor in local search.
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
        Image="dentalSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach Dental Practice SEO"}
        subHeader={[
          "Dental SEO needs accuracy, strong local signals and content that answers real patient questions. We focus on fixing technical issues, improving visibility in Google Maps and building content that guides patients toward booking decisions. Our process strengthens rankings, supports patient trust and creates a steady flow of high-intent enquiries.",
          "Here’s what that process looks like:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We check structure, speed, content and indexing to find issues reducing visibility and stopping patients from finding key pages.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We build a data-led plan shaped around your services, patient intent and the search terms driving real dental enquiries.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl problems, loading issues and mobile faults, and clean sitemaps and schema to strengthen search visibility.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We create or refine pages that answer patient questions and explain treatments clearly, guiding users toward booking.",
          },
          {
            cardNumber: "5",
            cardTitle: "Local SEO Optimisation",
            content:
              "We strengthen your Google Business Profile, improve citations and support reviews to increase visibility in local searches.",
          },
        ]}
        CTACard={{
          content: "Ready to bring in more patients through search? Tell us about your clinic and we’ll show you the steps that improve visibility, strengthen trust and drive new bookings.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Dental SEO Services That We Offer"}
        subHeader={
          "Our dental search engine optimisation services adapt to your growth plans. We build strategies that support local, national and global visibility by improving technical health, content quality and trust signals. The goal is consistent performance that helps your business gain authority and attract more customers."
        }
        Cards={[
          {
            title: "On Page SEO",
            content:
              "Our on-page SEO work strengthens how search engines and patients understand your website. We refine titles, headings, content and internal links to improve clarity and relevance. Each page is structured around patient intent, helping users find accurate treatment information quickly. This improves visibility, supports trust and drives more appointment enquiries.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Technical SEO",
            content:
              "Technical SEO ensures your dental website is fast, stable and easy for search engines to crawl. We fix speed issues, improve mobile performance, secure the site with HTTPS and use schema to clarify treatments. A clean, well-structured site improves rankings, reduces patient drop-off and builds trust from the first interaction.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "Off-page SEO builds authority around your clinic. We earn relevant links through guest posts, local PR, industry directories and trusted dental resources. These signals strengthen credibility and help search engines view your practice as a reliable choice. Higher authority increases rankings, supports local visibility and brings more patients to your site.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Local SEO",
            content:
              "Local SEO ensures your clinic appears when patients search for treatment nearby. We optimise your Google Business Profile, fix citation accuracy, support review generation and strengthen local signals that influence map rankings. This drives visibility for high-intent searches like “dentist near me” and brings more local patients to your practice.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Managed SEO",
            content:
              "Our managed SEO services cover planning, technical fixes, content work and ongoing optimisation. We map keywords to treatments, refine pages, improve site health and run link-building campaigns that build trust. This continuous approach helps your clinic maintain strong local rankings and attract a consistent flow of new patients.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/managed-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "SEO Consulting",
            content:
              "Our SEO consulting services give your team practical guidance and clear actions. We audit your website, review local signals, analyse patient intent and highlight growth opportunities. You receive a structured roadmap covering technical fixes, content improvements and conversion steps that strengthen visibility and support consistent patient acquisition.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "AI SEO",
            content:
              "Our AI SEO services use advanced tools to uncover new keyword opportunities, identify patient trends and improve content structure. We analyse patterns in search behaviour, optimise pages for voice queries and build topic clusters that reinforce expertise. This approach strengthens visibility and keeps your clinic competitive as search evolves.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Organic SEO",
            content:
              "Organic SEO focuses on long-term visibility and patient trust. We improve ranking signals through technical fixes, content updates, internal linking and ongoing optimisation. Each improvement supports patient intent and strengthens how search engines interpret your site. This creates steady growth, stronger authority and reliable patient enquiries over time.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Seek Marketing Partners as Your Dental SEO Agency"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              There’s no shortage of agencies claiming they can help dentists with SEO. The difference is that at Seek Marketing Partners, we understand both the business and the technical side.
            </p>
            <p className="text-_1626 text-white font-poppins">
              We don’t sell quick fixes. We deliver data-driven campaigns that turn search queries into patient bookings. By combining analytics, content, technical expertise, and local optimisation, we act as more than a vendor—we’re your growth partner.
            </p>
            <p className="text-_1626 text-white font-poppins">
              If you’re serious about scaling your practice, don’t leave your visibility to chance.
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Get More Bookings with Dental SEO Marketing?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Get found by patients actively searching for care. Seek Marketing Partners specialises in dental SEO marketing that boosts visibility, drives bookings, and lowers acquisition costs.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get an SEO Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"organicSEO3.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "How to do SEO for a dental clinic?",
            answer: "Start with local SEO—optimise Google Business Profile, use location keywords, earn reviews, and build pages for each service you offer.",
          },
          {
            question: "What does an SEO service mean for Dentists?",
            answer: "An SEO service for dentists improves how easily patients find your clinic online. It focuses on rankings, local visibility, website quality and content that answers patient questions, helping drive consistent appointment enquiries.",
          },
          {
            question: "How to choose a dental SEO company?",
            answer: "Look for dental industry knowledge, proof of patient growth, local SEO expertise, and transparent reporting—like what Seek Marketing Partners delivers.",
          },
          {
            question: "What makes dental SEO different from general SEO?",
            answer: "Dental SEO focuses heavily on local visibility, mobile performance, patient trust, and urgency-based keywords like “same-day appointment” or “walk-in dentist.”",
          },
        ]}
      />
    </Layout>
  );
};

export default dentalSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "dental-seo" }) {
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
