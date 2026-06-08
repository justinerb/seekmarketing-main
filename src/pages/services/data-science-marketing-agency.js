import React from 'react';
import Layout from "../../components/Layout";
import DataHeroSection from "../../components/Services/DataScienceAnalytics/DataHeroSection";
import MarketingProblemsSection from "../../components/Services/DataScienceAnalytics/MarketingProblemsSection";
import DataDrivenSection from "../../components/Services/DataScienceAnalytics/DataDrivenSection";
import DataScienceCto from "../../components/Services/DataScienceAnalytics/DataScienceCto";
import DataFaqSection from "../../components/Services/DataScienceAnalytics/DataFaqSection";
import ApproachSection from "../../components/Services/DataScienceAnalytics/ApproachSection";
import { graphql } from "gatsby";
import SEO from "../../components/SEO/SEO";
import {Breadcrumb} from "../../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
)

const DataScienceAnalytics = ({ location }) => {
  return (
    <Layout>
      <DataHeroSection />
      <Breadcrumb location={location} className="bg-gray-100" />
      <MarketingProblemsSection />
      <ApproachSection />
      <DataDrivenSection />
      <DataScienceCto />
      <DataFaqSection />
    </Layout>
  );
};

export default DataScienceAnalytics;

export const data = graphql`
query{
  seo: wpService(slug: {eq: "data-science-marketing-agency"}) {
    seo {
      seoTitle
      seoMetaDescription
      focusKeywords
    }
  }
}
`
