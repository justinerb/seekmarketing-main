import React from 'react';
import Layout from "../../components/Layout";
import CmHeroSection from "../../components/Services/ContentMarketing/CmHeroSection";
import WhatCmEntailsSection from "../../components/Services/ContentMarketing/WhatCmEntailsSection";
import WhatsHoldingSection from "../../components/Services/ContentMarketing/WhatsHoldingSection";
import MarketingApproachSection from "../../components/Services/ContentMarketing/MarketingApproachSection";
import CmOffersSection from "../../components/Services/ContentMarketing/CmOffersSection";
import WhyLeadingBrandsSection from "../../components/Services/ContentMarketing/WhyLeadingBrandsSection";
import ContentMarketingConsultation from '../../components/Services/ContentMarketing/ContentMarketingConsultation';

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


const ContentManagement = ({ location }) => {
  return (
    <Layout>
      <CmHeroSection />
      <Breadcrumb location={location} />
      <WhatCmEntailsSection />
      <WhatsHoldingSection />
      <MarketingApproachSection />
      <CmOffersSection />
      <WhyLeadingBrandsSection />
      <ContentMarketingConsultation />
    </Layout>
  );
};

export default ContentManagement;

export const data = graphql`
query{
  seo: wpService(slug: {eq: "content-marketing-services"}) {
    seo {
      seoTitle
      seoMetaDescription
      focusKeywords
    }
  }
}
`
