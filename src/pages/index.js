import React, { useState, useEffect } from "react";
import HomeSlider from "../components/Homepage/HomeSlider";
import Layout from "../components/Layout";
import CompleteSection from "../components/Homepage/CompleteSection";
import ServicesSection from "../components/Homepage/ServicesSection";
import ClientsSection from "../components/Homepage/ClientsSection";
import CaseStudySection from "../components/Homepage/CaseStudySection";
import HowWeWorkSection from "../components/Homepage/HowWeWorkSection";
import OurValuesSection from "../components/Homepage/OurValuesSection";
import { graphql } from "gatsby";
import SEO from "../components/SEO/SEO";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const Index = () => {
  const [showHomeSlider, setShowHomeSlider] = useState(true);

  useEffect(() => {
    // Check if we're in the browser (not SSR)
    if (typeof window === "undefined") return;

    const LAST_VISIT_KEY = "lastVisitDate";
    const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000; // 30 days in milliseconds

    const lastVisitDate = localStorage.getItem(LAST_VISIT_KEY);
    const now = new Date().getTime();

    if (lastVisitDate) {
      const lastVisit = parseInt(lastVisitDate, 10);
      const daysSinceLastVisit = now - lastVisit;

      // Hide slider if user visited within the last 30 days
      if (daysSinceLastVisit < THIRTY_DAYS_MS) {
        setShowHomeSlider(false);
      }
    }

    // Update the last visit date
    localStorage.setItem(LAST_VISIT_KEY, now.toString());
  }, []);

  return (
    <Layout>
      {showHomeSlider && <HomeSlider></HomeSlider>}
      <section className="">
        <div className="min-h-screen bg-white">
          <CompleteSection></CompleteSection>
          <ServicesSection></ServicesSection>
          <ClientsSection></ClientsSection>
          <CaseStudySection />
          <HowWeWorkSection />
          <OurValuesSection />
        </div>
      </section>
    </Layout>
  );
};

export default Index;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "homepage" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
