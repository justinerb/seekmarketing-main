import React from "react";
import OurRoleSection from "../components/About/OurRoleSection";
import FellingStuckSection from "../components/About/FellingStuckSection";
import MapSection from "../components/About/MapSection";
import Layout from "../components/Layout";
import AboutSmpSection from "../components/About/AboutSmpSection";
import AboutHeroSection from "../components/About/AboutHeroSection";
import AboutSlider from "../components/About/AboutSlider";
import { graphql } from "gatsby";
import SEO from "../components/SEO/SEO";
import {Breadcrumb} from "../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const About = ({ location }) => {
  return (
    <Layout>
      <AboutHeroSection />
      <Breadcrumb location={location} />
      <AboutSmpSection />
      <AboutSlider />
      <OurRoleSection />
      <FellingStuckSection />
      <MapSection />
    </Layout>
  );
};

export default About;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "about-us" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
