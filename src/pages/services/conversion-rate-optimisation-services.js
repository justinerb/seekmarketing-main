import React from "react";
import HeroSection from "../../components/Services/ConversionRate/HeroSection";
import WhyWebsitesFail from "../../components/Services/ConversionRate/WhyWebsitesFail";
import OurApproach from "../../components/Services/ConversionRate/OurApproach";
import DrivingROI from "../../components/Services/ConversionRate/DrivingROI";
import IndustriesWeServe from "../../components/Services/ConversionRate/IndustriesWeServe";
import KeyFeatures from "../../components/Services/ConversionRate/KeyFeatures";
import WhySeek from "../../components/Services/ConversionRate/WhySeek";
import LetsTalkResults from "../../components/Services/ConversionRate/LetsTalkResults";
import WhatsNextCRO from "../../components/Services/ConversionRate/WhatsNextCRO";
import HowCROConnects from "../../components/Services/ConversionRate/HowCROConnects";
import Layout from "../../components/Layout";
import { graphql } from "gatsby";
import SEO from "../../components/SEO/SEO";
import {Breadcrumb} from "../../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const ConversionRate = ({ location }) => {
  return (
    <div>
      <Layout>
        <HeroSection></HeroSection>
        <Breadcrumb location={location} className="bg-gray-100" />
        <WhyWebsitesFail></WhyWebsitesFail>
        <OurApproach></OurApproach>
        <DrivingROI></DrivingROI>
        <IndustriesWeServe></IndustriesWeServe>
        <KeyFeatures></KeyFeatures>
        <WhySeek></WhySeek>
        <HowCROConnects></HowCROConnects>
        <LetsTalkResults></LetsTalkResults>
        <WhatsNextCRO></WhatsNextCRO>
      </Layout>
    </div>
  );
};

export default ConversionRate;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "conversion-rate-optimisation-services" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
