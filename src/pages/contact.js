import React from "react";
import Layout from "../components/Layout";
import InfoForm from "../components/ContactUs/InfoForm";
import SmpMap from "../components/ContactUs/SmpMap";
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

const Contact = ({ location }) => {
  return (
    <Layout>
      <Breadcrumb location={location} />
      <InfoForm />
      <SmpMap />
    </Layout>
  );
};

export default Contact;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "contact-us" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
