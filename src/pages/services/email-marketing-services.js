import React from 'react';
import Layout from "../../components/Layout";
import EmailMarketingHero from '../../components/Services/EmailMarketing/EmailMarketingHero';
import WhatIsEmailMarketingSection from '../../components/Services/EmailMarketing/WhatIsEmailMarketingSection';
import ImportanceOfEmailSection from '../../components/Services/EmailMarketing/ImportanceOfEmailSection';
import EmailMarketingServicesSection from '../../components/Services/EmailMarketing/EmailMarketingServicesSection';
import WhyChooseSMPSection from '../../components/Services/EmailMarketing/WhyChooseSMPSection';
import ReadyToTransformSection from '../../components/Services/EmailMarketing/ReadyToTransformSection';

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

const EmailMarketing = ({ location }) => {
  return (
    <Layout>
      <EmailMarketingHero />
      <Breadcrumb location={location} />
      <WhatIsEmailMarketingSection />
      <ImportanceOfEmailSection />
      <EmailMarketingServicesSection />
      <WhyChooseSMPSection />
      <ReadyToTransformSection />
    </Layout>
  );
};

export default EmailMarketing;

export const data = graphql`
query{
  seo: wpService(slug: {eq: "email-marketing-services"}) {
    seo {
      seoTitle
      seoMetaDescription
      focusKeywords
    }
  }
}
`