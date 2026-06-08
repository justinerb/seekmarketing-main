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

const educationSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Top SEO Agency for Educational Institutions in The UK"
        Content={[
          "Most prospective students, parents and partners now start their research online, using search engines to compare schools, colleges and universities. If your institution is hard to find, you may never even make their shortlist.",
          "That is where Seek Marketing Partners comes in. We are an award-winning education SEO agency, providing tailored SEO services that improve search rankings, strengthen your institution’s online visibility and turn genuine interest into new enquiries and enrolments."
        ]}
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What is Education SEO and Why is it Important?"}
        htmlContent={(
          <>
            <p className="text-left">
              Education SEO is the process of improving your website and online presence so prospective students, parents and partners can easily find your courses, facilities and support information in search results.
            </p>
            <p className="text-left">
              Without strong visibility at these key moments, your institution can easily be overlooked. Effective education SEO services help you appear for the searches that matter, strengthening reputation, enquiries and applications for the long term.
            </p>
          </>
        )}
        Image="educationSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"How Does SEO Services Work for Higher Education?"}
        htmlContent={(
          <>
            <p className="text-left">
              SEO services for higher education start with understanding how different audiences search – undergraduates, postgraduates, international students, parents and even industry partners. At Seek Marketing Partners, we help align your site structure, course pages and content with those journeys.
            </p>
            <p className="text-left">
              From there, we then improve technical performance, on-page optimisation and content so search engines can understand your offerings and highlight your most important pages.
            </p>
            <p className="text-left">
              Partnering with an educational SEO agency like us means you get a clear plan, transparent reporting and a consistent flow of relevant traffic, enquiries and applications rather than unpredictable spikes.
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
        Header={"Our Approach to Higher Education SEO"}
        subHeader={[
          "Our approach to higher education SEO is practical and data-led. First, get the foundations right, then build content around real search behaviour, and keep refining those based on performance so you steadily grow visibility, enquiries and enrolments.",
          "Here’s what that process looks like:"
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your site and analytics to uncover technical issues, content gaps and missed opportunities in key journeys.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We create an SEO roadmap around recruitment goals and priority courses so activity clearly supports your student targets.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl, indexing, speed and mobile issues so search engines can reliably access and trust core pages.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We optimise and create content around real search behaviour, covering courses, campus life, funding and student support topics.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We track rankings, traffic and enquiries, then refine pages, links and content so performance improves each recruitment cycle.",
          },
        ]}
        CTACard={{
          content: "If you are ready to improve how students find and choose your institution, speak to our SEO consultant today. Schedule a short call to discuss your current visibility, goals and priorities.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"SEO Services We Offer for Higher Education"}
        subHeader={
          "At Seek Marketing Partners, once the strategy is agreed, our team delivers the right mix of education SEO services to support your recruitment, research and reputation goals across local, national and international audiences."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              `We optimise campus profiles, <a href="https://www.professionalacademy.com/blogs/how-google-maps-marketing-can-help-boost-local-sales/">map listings</a> and local landing pages so nearby students and parents can quickly find your sites, facilities and key contact details.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We refine titles, headings, copy and internal links so course, subject and support pages match relevant search terms and clearly guide users to apply or enquire.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We earn authoritative backlinks and mentions from education bodies, partners and media outlets to build domain authority and support stronger rankings for priority pages.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Organic SEO",
            content:
              "We design long-term, content-led campaigns that target non‑branded, high-intent education searches, bringing more qualified visitors to your course pages and information hubs.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "We resolve crawl, indexing, duplication and site-speed issues so search engines can reliably understand your structure and surface key course and conversion pages.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "White Label SEO",
            content:
              "We deliver white-label SEO for agencies supporting education providers, handling research, implementation and reporting under your brand while you maintain the client relationship.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/white-label-digital-marketing/seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We produce optimised course pages, guides and editorial content that answer key questions, highlight campus life and support decision-making at every recruitment stage.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "We support in-house marketing and admissions teams with audits, prioritised roadmaps and ongoing guidance so education SEO activity stays focused on measurable impact.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Education SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners works with education providers that want clarity, momentum and honest conversations about performance. We understand the pressures on marketing and admissions teams to deliver results across multiple cycles.
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your education SEO agency, we focus on practical recommendations, transparent measurement and long-term collaboration, giving you a trusted partner rather than another supplier to manage.
            </p>
            <p className="text-_1626 text-white font-poppins">
              With us, you don’t just get a team that combines strategy, content and analytics, but will also roll up their sleeves to fix issues, improve key journeys and report clearly on what is and is not working.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Boost Visibility and Enquiries?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you want more of the right students discovering and choosing your institution, our specialist education SEO consultant is here to help. 
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation to map out the next phase of your growth.
            </p>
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
        faqTitle={"FAQs about Education SEO"}
        faqData={[
          {
            question: "How can SEO benefit my educational institution?",
            answer: "SEO makes it easier for prospective students, parents and partners to discover your institution, courses and services in search results, supporting higher-quality enquiries, applications and engagement with your content.",
          },
          {
            question: "Is it essential to invest in local SEO for an educational institution?",
            answer: `<a href="https://www.highervisibility.com/seo/learn/what-is-local-seo/">Local SEO</a> is very important for most institutions. Accurate local listings, campus pages and reviews help nearby students and families find you quickly when they search for schools, colleges or universities in their area.`,
          },
          {
            question: "How long does it take to see results from SEO efforts?",
            answer: "SEO is a medium to long-term channel. Many education providers see early improvements within three to six months, with stronger, more consistent visibility and enquiries typically building over six to twelve months.",
          },
          {
            question: "How do I measure the success of my SEO efforts?",
            answer: "You can measure SEO performance using tools like Google Analytics and Google Search Console, plus regular reporting on rankings, organic traffic, enquiries, applications and key on-site actions such as prospectus downloads or form submissions.",
          },
        ]}
      />
    </Layout>
  );
};

export default educationSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "education-seo" }) {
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
