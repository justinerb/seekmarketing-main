import React, { useEffect } from "react";
import Layout from "../components/Layout";
import SEO from "../components/SEO/SEO";
import { Breadcrumb } from "../components/Breadcrumb";

export const Head = ({ pageContext }) => (
  <SEO
    title={pageContext?.content?.seo?.seoTitle}
    description={pageContext?.content?.seo?.seoMetaDescription}
    keywords={pageContext?.content?.seo?.focusKeywords}
  />
);

/**
 * @param {object} pageContext
 * @returns {JSXInternal.Element}
 * @constructor
 */
export default function Qnanswer({ location, pageContext }) {
  const contents = pageContext?.content;

  return (
    <Layout>
      <section className="qna-inner-content max-w-screen-1280 place-self-center py-20 px-10">
        <Breadcrumb location={location} crumbLabel="Q&A's" />
        
        <h1 className="qna-title">{contents.title}</h1>
        <div className="qna-text" dangerouslySetInnerHTML={{ __html: contents.content }} />
      </section>
    </Layout>
  );
};