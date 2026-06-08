import React from 'react';
import Layout from "../../components/Layout";
import LeadGenHeroSection from "../../components/Services/LeadGeneration/LeadGenHeroSection";
import IntroLeadGenSection from "../../components/Services/LeadGeneration/IntroLeadGenSection";
import LeadGenSolveSection from "../../components/Services/LeadGeneration/LeadGenSolveSection";
import LeadGenApproachSection from "../../components/Services/LeadGeneration/LeadGenApproachSection";
import LeadGenFaqSection from "../../components/Services/LeadGeneration/LeadGenFaqSection";
import WhyWorkWithSmpSection from "../../components/Services/LeadGeneration/WhyWorkWithSmpSection";
import LeadGedSalesProcSection from "../../components/Services/LeadGeneration/LeadGedSalesProcSection";
import DealFlowSection from "../../components/Services/LeadGeneration/DealFlowSection";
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

const LeadGeneration = ({ location }) => {
  return (
    <Layout>
      <LeadGenHeroSection />
      <Breadcrumb location={location} />
      <IntroLeadGenSection />
      <LeadGenSolveSection />
      <LeadGenApproachSection />
      <LeadGenFaqSection />
      <WhyWorkWithSmpSection />
      <LeadGedSalesProcSection />
      <DealFlowSection />
    </Layout>
  );
};

export default LeadGeneration;

export const data = graphql`
query{
  seo: wpService(slug: {eq: "lead-generation-services"}) {
    seo {
      seoTitle
      seoMetaDescription
      focusKeywords
    }
  }
}
`