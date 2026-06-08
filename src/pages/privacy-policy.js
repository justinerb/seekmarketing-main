import React from "react";
import { graphql } from "gatsby";
import Layout from "../components/Layout";
import SEO from "../components/SEO/SEO";
import {Breadcrumb} from "../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
)

const PrivacyPolicy = ({ location, data }) => {
  const privacy = data.wpPage;
  return (
    <Layout>
      <section className="">
        <div className="bg-seekblue py-4 lg:py-8 text-center text-white text-_5565">
          <h1>{privacy.title}</h1>
        </div>
        <Breadcrumb location={location} />
        <div
          className="lg:my-[58px] px-4 lg:px-12 py-4 text-_2024 font-poppins privacy-policy-page"
          dangerouslySetInnerHTML={{ __html: privacy.content }}
        ></div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;

export const policy = graphql`
  query {
    wpPage(slug: { eq: "privacy-policy" }) {
      content
      slug
      title
    }
    seo: wpPage(slug: {eq: "privacy-policy"}) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
