import React from "react";
import Layout from "../../../components/Layout";
import HeroSection from "../../../components/Services/GraphicDesign/HeroSection";
import WhatIsGraphicDesign from "../../../components/Services/GraphicDesign/WhatIsGraphicDesign";
import ImportanceOfGraphicDesign from "../../../components/Services/GraphicDesign/ImportanceOfGraphicDesign";
import WhatWeOffer from "../../../components/Services/GraphicDesign/WhatWeOffer";
import DesignThatWorks from "../../../components/Services/GraphicDesign/DesignThatWorks";
import OurApproach from "../../../components/Services/GraphicDesign/OurApproach";
import GraphicFAQs from "../../../components/Services/GraphicDesign/GraphicFAQs";
import LetsMakeSomething from "../../../components/Services/GraphicDesign/LetsMakeSomething";
import DesignWithMarketing from "../../../components/Services/GraphicDesign/DesignWithMarketing";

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

const GraphicDesign = ({ location }) => {
  return (
    <Layout>
      <HeroSection />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhatIsGraphicDesign />
      <ImportanceOfGraphicDesign />
      <WhatWeOffer />
      <DesignThatWorks />
      <OurApproach />
      <DesignWithMarketing />
      <LetsMakeSomething />
      <GraphicFAQs />
    </Layout>
  );
};

export default GraphicDesign;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "graphic-design-services" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
