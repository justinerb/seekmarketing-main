import React from "react";
import Layout from "../components/Layout";
import { graphql } from "gatsby";
import CommonDigitalSection from "../components/Services/CommonDigitalSection";
import SolutionBannerSection from "../components/Services/SolutionBannerSection";
import FaqSection from "../components/Services/FaqSection";
import CallToAction from "../components/CallToAction";
import ServicesHeroSection from "../components/Services/ServicesHeroSection";
import WorkWithSection from "../components/Services/WorkWithSection";
import WhyChooseSection from "../components/Services/WhyChooseSection";
import ServicesSlider from "../components/Services/ServicesSlider";
import SEO from "../components/SEO/SEO";
import { Breadcrumb } from "../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const services = ({ location, data }) => {
  const services = data.allWpService.edges;
  const faqs = data.allWpFaq.edges;
  console.log(services);
  return (
    <Layout>
      <ServicesHeroSection />
      <Breadcrumb location={location} crumbLabel="Services" />
      <WorkWithSection />
      <ServicesSlider services={services}></ServicesSlider>
      <WhyChooseSection />
      <CommonDigitalSection />
      <SolutionBannerSection />
      <FaqSection faqData={faqs} />
      <CallToAction
        to="/contact"
        className="bg-seekblue text-center text-white md:px-10 py-10 mb-28"
        btnLabel="Get Your Digital Marketing Consultation Today"
      >
        <div className="xl:max-w-screen-3xl xl:mx-auto">
          <h2 className="font-farnham-text text-_3545 pb-8">
            Ready to Transform Your Marketing?
          </h2>
          <p className="pb-5">
            Whether you’re facing declining traffic, stagnant lead quality, or
            wasted ad spend, we’re here to fix it.
          </p>
          <p className="font-bold">
            Partner with Seek Marketing Partners for bold, intelligent digital
            marketing solutions that turn visibility into impact.
          </p>
        </div>
      </CallToAction>
    </Layout>
  );
};

export default services;

export const data = graphql`
  query {
    allWpService(filter: {serviceTypes: {nodes: {elemMatch: {slug: {eq: "main-service"}}}}}) {
      edges {
        node {
          slug
          services {
            title
            description
            service {
              node {
                gatsbyImage(height: 380, width: 466, quality: 100)
              }
            }
            serviceImage {
              node {
                gatsbyImage(height: 698, width: 416, quality: 100)
              }
            }
          }
        }
      }
    }
    allWpFaq {
      edges {
        node {
          faqs {
            title
            description
          }
        }
      }
    }
    seo: wpPage(slug: { eq: "digital-marketing-services" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
