import React from 'react';
import Layout from "../../../components/Layout";
import CallToAction from "../../../components/CallToAction";
import WhiteLabelHeroSection from "../../../components/Partners/WhiteLabel/WhiteLabelHeroSection";
import WLClientDemandsSection from "../../../components/Partners/WhiteLabel/WLClientDemandsSection";
import WhatIsWhiteLabelSection from "../../../components/Partners/WhiteLabel/WhatIsWhiteLabelSection";
import WhiteLabelMarketingSection from "../../../components/Partners/WhiteLabel/WhiteLabelMarketingSection";
import WLDigitalMarketingSection from "../../../components/Partners/WhiteLabel/WLDigitalMarketingSection";
import WhyWorkWithSmpSection from "../../../components/Partners/WhiteLabel/WhyWorkWithSmpSection";
import WLPartnersApproachSection from "../../../components/Partners/WhiteLabel/WLPartnersApproachSection";
import ClientsExpectSection from "../../../components/Partners/WhiteLabel/ClientsExpectSection";
import WLFaq from "../../../components/Partners/WhiteLabel/WLFaq";
import { graphql } from "gatsby";
import SEO from "../../../components/SEO/SEO";
import {Breadcrumb} from "../../../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
)

const Whitelabel = ({ location, data }) => {
  return (
    <Layout>
      <WhiteLabelHeroSection />
      <Breadcrumb location={location} />

      <WLClientDemandsSection />

      <CallToAction
        to="/contact"
        className="bg-seekblue text-white 1024:px-10 text-center xl:text-left xl:items-start"
        containerClass="3xl:px-36 xl:py-14"
        btnLabel="Request A Call From Our Team"
        btnColor="bg-seekred hover:bg-seekyellow hover:text-seekblack w-full"
        btnClass="3xl:pr-20"
        btnUpper={false}
      >
        <div className="text-_1626 3xl:pl-20">
          <p className="text-_2434 lg:text-_3545 font-farnham-text pb-3">Want Us To Ring You Instead?</p>
          <p>We know you're busy so we'll save you time. Fill out this contact form and our team will reach out.</p>
        </div>
      </CallToAction>

      <WhatIsWhiteLabelSection />
      <WhiteLabelMarketingSection />
      <WLDigitalMarketingSection />
      <WhyWorkWithSmpSection />
      <WLPartnersApproachSection />
      <ClientsExpectSection />
      <WLFaq />
    </Layout>
  );
};

export default Whitelabel;

export const data = graphql`
query{
  seo: wpService(slug: {eq: "white-label-digital-marketing"}) {
    seo {
      seoTitle
      seoMetaDescription
      focusKeywords
    }
  }
}
`