import React from "react";
import Layout from "../components/Layout";
import CompleteSection from "../components/Homepage/PPCBrand/CompleteSection";
import ServicesSection from "../components/Homepage/PPCBrand/ServicesSection";
import ClientsSection from "../components/Homepage/PPCBrand/ClientsSection";
import CaseStudySection from "../components/Homepage/PPCBrand/CaseStudySection";
import HowWeWorkSection from "../components/Homepage/PPCBrand/HowWeWorkSection";
import OurValuesSection from "../components/Homepage/PPCBrand/OurValuesSection";
import { graphql } from "gatsby";
import SEO from "../components/SEO/SEO";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const PPCBrand = () => {
  return (
    <Layout>
      <section className="">
        <div className="min-h-screen bg-white">
          <CompleteSection></CompleteSection>
          <ServicesSection></ServicesSection>
          <ClientsSection></ClientsSection>
          <CaseStudySection />
          <HowWeWorkSection />
          <OurValuesSection />
        </div>
      </section>
    </Layout>
  );
};

export default PPCBrand;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "ppc-brand" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
