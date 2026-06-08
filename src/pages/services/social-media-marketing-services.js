import React from "react";
import Layout from "../../components/Layout";
import ServicesHeroTemplate from "../../components/Services/ServicesHeroTemplate";
import SEO from "../../components/SEO/SEO";
import { graphql } from "gatsby";
import WhatIsSocialMediaMktgSection from "../../components/Services/SocialMediaMarketing/WhatIsSocialMediaMktgSection";
import TheImportanceSocialMediaSection from "../../components/Services/SocialMediaMarketing/TheImportanceSocialMediaSection";
import OurSocialMediaMrktgSection from "../../components/Services/SocialMediaMarketing/OurSocialMediaMrktgSection";
import SocialMediaMrktgSliderSection from "../../components/Services/SocialMediaMarketing/SocialMediaMrktgSliderSection";
import HowToMeasureSuccessFaqSection from "../../components/Services/SocialMediaMarketing/HowToMeasureSuccessFaqSection";
import SocialMediaMrktgCtoSection from "../../components/Services/SocialMediaMarketing/SocialMediaMrktgCtoSection";
import ImproveYourSmmSection from "../../components/Services/SocialMediaMarketing/ImproveYourSmmSection";
import { Breadcrumb } from "../../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const SocialMediaMarketingServices = ({ location }) => {
  const heroContent = {
    title: "Social Media Marketing for Enterprise Success",
    subText:
      "Social media marketing is about more than just posting updates—it’s a strategic tool that drives engagement, builds brand authority, and delivers measurable business growth. Understanding the importance of social media marketing means knowing how to leverage platforms to reach the right audience with the right message, every time.",
    button: {
      text: "Schedule a Free Consultation",
      link: "/contact/",
    },
  };

  return (
    <Layout>
      <ServicesHeroTemplate data={heroContent} />
      <Breadcrumb location={location} />
      <WhatIsSocialMediaMktgSection />
      <TheImportanceSocialMediaSection />
      <OurSocialMediaMrktgSection />
      <SocialMediaMrktgSliderSection />
      <HowToMeasureSuccessFaqSection />
      <SocialMediaMrktgCtoSection />
      <ImproveYourSmmSection />
    </Layout>
  );
};

export default SocialMediaMarketingServices;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "social-media-marketing-services" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
