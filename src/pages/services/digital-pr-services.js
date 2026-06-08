import React from 'react';
import Layout from "../../components/Layout";
import DigitalHeroSection from "../../components/Services/DigitalPr/DigitalHeroSection";
import WhyYouNeedSection from "../../components/Services/DigitalPr/WhyYouNeedSection";
import DigitalPrSolveSection from "../../components/Services/DigitalPr/DigitalPrSolveSection";
import DigitalBannerSection from "../../components/Services/DigitalPr/DigitalBannerSection";
import DigitalApproachSection from "../../components/Services/DigitalPr/DigitalApproachSection";
import WhySmpSection from "../../components/Services/DigitalPr/WhySmpSection";
import ResultsImpactSection from '../../components/Services/DigitalPr/ResultsImpactSection';
import MakeYourBrandBetter from '../../components/Services/DigitalPr/MakeYourBrandBetter';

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


const DigitalPr = ({ location }) => {
  return (
    <Layout>
      <DigitalHeroSection />
      <Breadcrumb location={location} />
      <WhyYouNeedSection />
      <DigitalPrSolveSection />
      <DigitalBannerSection />
      <DigitalApproachSection />
      <WhySmpSection />
      <ResultsImpactSection />
      <MakeYourBrandBetter />
    </Layout>
  );
};

export default DigitalPr;

export const data = graphql`
query{
  seo: wpService(slug: {eq: "digital-pr-services"}) {
    seo {
      seoTitle
      seoMetaDescription
      focusKeywords
    }
  }
}
`