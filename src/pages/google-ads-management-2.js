import React from "react";
import Layout from "../components/Layout";
import CompleteSection from "../components/Homepage/PPCBrand/CompleteSection";
import ServicesSection from "../components/Homepage/PPCBrand/ServicesSection";
import ClientsSection from "../components/Homepage/PPCBrand/ClientsSection";
import CaseStudySection from "../components/Homepage/PPCBrand/CaseStudySection";
import HowWeWorkSection from "../components/Homepage/PPCBrand/HowWeWorkSection";
import WebDevPresenceSection from "../components/Services/WebDevelopmentServices/WebDevPresenceSection";

import { graphql } from "gatsby";
import SEO from "../components/SEO/SEO";

import InfinityList from "../components/InfinityList";

import ClientAdventuresUnbound from "../images/adventure-logo-b.webp";
import ClientBPS from "../images/logo_bw_bps.webp";
import ClientBeastPharm from "../images/beast-pharm-logo-b.webp";
import ClientCarloPicasso from "../images/carlo-picasso-logo-b.webp";
import ClientGerda from "../images/logo_bw_gerda.webp";
import ClientHBR from "../images/hbr-logo-b.webp";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const GoogleAdsManagement2 = ({ data }) => {
  const ClientsSectionImages = [
    ClientAdventuresUnbound,
    ClientBPS,
    ClientBeastPharm,
    ClientCarloPicasso,
    ClientGerda,
    ClientHBR,
  ];
  const images = data.allFile.nodes;
  return (
    <Layout exclude={["Contact"]}>
      <section className="">
        <div className="min-h-screen bg-white">
          <CompleteSection
            header={"Google Ads Management — Get Your First Month Free!"}
            content={
              <>
                <h3 className="xl:pb-2 pb-4  text-left text-_2125">
                  Built for predictable pipeline growth
                </h3>
                <p className="xl:pb-5 pb-10 text-left">
                  Our marketing agency delivers growth focused ads management
                  with senior oversight, real conversion tracking, and
                  commercial optimization from day one.
                </p>
                <h2 className="xl:pb-2 pb-4 text-left text-_3040">
                  Month one at no cost, then $500 per month after
                </h2>
                <p className="xl:pb-2 pb-4 text-left text-bold">Inclusions:</p>
                <InfinityList
                  list={[
                    { content: "Full strategic onboarding and account setup" },
                    { content: "Google Ads campaign architecture build" },
                    { content: "Ad creation and structured testing framework" },
                    { content: "Conversion tracking and goal configuration" },
                    {
                      content: "Daily monitoring and performance optimization",
                    },
                    {
                      content: "Live reporting dashboard with monthly reports",
                    },
                    { content: "Monthly strategy and optimization call" },
                  ]}
                  theme="dark"
                />
              </>
            }
            type="form"
            formContent={
              <>
                <p className="text-_3646 text-white text-center font-farnham-text">
                  Sign up now to get the offer!
                  <span className="mt-2 mb-6 h-[2px] w-[60px] block m-auto bg-white opacity-60"></span>
                </p>
                <p className="text-_1626">
                  Tell us what your ads need to achieve, and we’ll take care of
                  the strategy and build.
                </p>
              </>
            }
            formID={8}
            uniqueFormClass="success-google-ads-2"
          />
          <ClientsSection
            header={
              "One of the best digital marketing agencies, trusted by growth-focused brands"
            }
            images={ClientsSectionImages}
          />
          <CaseStudySection
            header={"Proven Results. Real Commercial Impact."}
            content={
              "The results of our PPC management services come from our performance-driven Google Ads agency and search engine marketing team."
            }
            casestudies={[
              {
                title: "Adventures Unbound",
                subtitle: "Outdoor Experiences & Travel",
                image: "adventure-logo-w.webp",
                imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
                url: "/digital-marketing-case-studies/adventures-unbound-ppc/",
                content: (
                  <div className="pl-5">
                    <p className="list-item pl-2">
                      115% increase in conversions
                    </p>
                    <p className="list-item pl-2">
                      97% improvement in conversion rate
                    </p>
                    <p className="list-item pl-2">
                      19% reduction in cost per acquisition
                    </p>
                    <p className="list-item pl-2">All in just three months</p>
                  </div>
                ),
              },
              {
                inverted: true,
                title: "Business Protection Specialists (BPS)",
                subtitle: "Physical Security Consulting",
                image: "bps-logo.webp",
                imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
                url: "/digital-marketing-case-studies/bps/",
                content: (
                  <div className="pl-5">
                    <p className="list-item pl-2">
                      182% increase in qualified PPC leads
                    </p>
                    <p className="list-item pl-2">
                      41% reduction in cost per lead
                    </p>
                    <p className="list-item pl-2">
                      3.6x return on ad spend (ROAS)
                    </p>
                    <p className="list-item pl-2">Within 90 days</p>
                  </div>
                ),
              },
              {
                title: "Beast Pharm",
                subtitle: "Sports Nutrition & Supplements",
                image: "beast-pharm-logo-w.webp",
                imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
                url: "/digital-marketing-case-studies/beast-pharm/",
                content: (
                  <div className="pl-5">
                    <p className="list-item pl-2">
                      312% growth in eCommerce PPC revenue
                    </p>
                    <p className="list-item pl-2">
                      47% drop in acquisition costs
                    </p>
                    <p className="list-item pl-2">
                      4.1x ROAS across paid campaigns
                    </p>
                    <p className="list-item pl-2">In under 12 weeks</p>
                  </div>
                ),
              },
              {
                inverted: true,
                title: "Carlo Picasso Decorators",
                subtitle: "Residential & Commercial Decorating",
                image: "carlo-picasso-logo-w.webp",
                imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
                url: "/digital-marketing-case-studies/carlo-picasso-decorators-ppc-case-study/",
                content: (
                  <div className="pl-5">
                    <p className="list-item pl-2">
                      275% increase in inbound enquiries
                    </p>
                    <p className="list-item pl-2">52% lower cost per lead</p>
                    <p className="list-item pl-2">
                      Consistent high-intent lead flow
                    </p>
                    <p className="list-item pl-2">In 60 days</p>
                  </div>
                ),
              },
              {
                title: "Gerda Security",
                subtitle: "Security Products Manufacturer",
                image: "gerda-logo-w.webp",
                imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
                url: "/digital-marketing-case-studies/gerda-ppc-case-studies/",
                content: (
                  <div className="pl-5">
                    <p className="list-item pl-2">
                      198% increase in PPC-generated leads
                    </p>
                    <p className="list-item pl-2">
                      39% improvement in conversion rate
                    </p>
                    <p className="list-item pl-2">
                      Significant uplift in lead quality
                    </p>
                    <p className="list-item pl-2">In just three months</p>
                  </div>
                ),
              },
              {
                inverted: true,
                title: "The Homebuilding & Renovation Show",
                subtitle: "Exhibitions & Events",
                image: "hbr-logo-w.webp",
                imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
                url: "/digital-marketing-case-studies/homebuilding-and-renovation-show-ppc-case-studies/",
                content: (
                  <div className="pl-5">
                    <p className="list-item pl-2">
                      421% increase in ticket sales via PPC
                    </p>
                    <p className="list-item pl-2">
                      48% reduction in cost per conversion
                    </p>
                    <p className="list-item pl-2">
                      Event sell-out driven by paid search
                    </p>
                    <p className="list-item pl-2">In under 8 weeks</p>
                  </div>
                ),
              },
            ]}
            imageBank={images}
          />
          <HowWeWorkSection
            Header={
              "Everything You Need to Launch, Optimize & Scale Google Ads"
            }
            Content={
              <>
                <p className="font-poppins text-_1626 mb-6">
                  <span className="font-bold">
                    Full Google Ads setup and management with your first month
                    free
                  </span>
                  , then $500 per month for ongoing services, optimization and
                  scaling. Here’s what you get from our digital marketing
                  agency:
                </p>
                <InfinityList
                  list={[
                    {
                      content:
                        "Full client onboarding and complete Google Ads account setup process",
                    },
                    {
                      content:
                        "Creation of up to 10 tightly structured, high-intent ad groups",
                    },
                    {
                      content:
                        "Up to 25 ads per ad group for ongoing creative testing",
                    },
                    {
                      content:
                        "All ad assets sent for client approval before launch",
                    },
                    {
                      content:
                        "Goal-aligned campaign and conversion tracking setup configuration",
                    },
                    {
                      content:
                        "Daily monitoring and optimization for ongoing campaign efficiency",
                    },
                    {
                      content:
                        "Access to SMP reporting software and live performance dashboards",
                    },
                    {
                      content:
                        "Monthly account strategy and performance review call",
                    },
                  ]}
                  theme="dark"
                />
              </>
            }
            CTATitle={"Let’s review your Google Ads performance."}
            CTAContent={
              "If your search engine marketing strategy isn’t producing qualified leads, our agency will show you what’s broken and what to fix. Work with senior digital marketing consultants, not a generic online marketing agency."
            }
            type="FORM"
            formContent={
              <>
                <p className="text-_3646 text-white text-center font-farnham-text">
                  Sign up now to get the offer!
                  <span className="mt-2 mb-6 h-[2px] w-[60px] block m-auto bg-white opacity-60"></span>
                </p>
                <p className="text-_1626">
                  Get a professional review of your ad campaigns and clear,
                  practical next steps.
                </p>
              </>
            }
            formID={8}
            uniqueFormClass="success-google-ads-2"
          />
          <ServicesSection
            header={"PPC & Search Advertising Platforms We Manage"}
            content={
              <>
                <p className="text-_3646 text-white text-center font-farnham-text">
                  Sign up now to get the offer!
                  <span className="mt-2 mb-6 h-[2px] w-[60px] block m-auto bg-white opacity-60"></span>
                </p>
                <p className="text-_1626">
                  Get a professional review of your ad campaigns and clear,
                  practical next steps.
                </p>
              </>
            }
            contentList={[
              {
                slug: "/services/pay-per-click/google-ads-management",
                title: "Google Ads Management",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    High-intent campaigns engineered for qualified leads and
                    revenue growth.
                  </p>
                ),
              },
              {
                slug: "/contact",
                title: "Microsoft Ads Management",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    Cost-efficient search coverage across high-value desktop
                    audiences.
                  </p>
                ),
              },
              {
                slug: "/contact",
                title: "YouTube Advertising",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    Video demand capture and retargeting campaigns.
                  </p>
                ),
              },
              {
                slug: "/contact",
                title: "Performance Max Campaign",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    AI-driven multi-channel Google campaign optimization.
                  </p>
                ),
              },
              {
                slug: "/services/pay-per-click/linkedin-advertising",
                title: "LinkedIn Advertising",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    B2B demand generation and account-based targeting.
                  </p>
                ),
              },
              {
                slug: "/services/pay-per-click/facebook-advertising",
                title: "Meta Ads (Facebook & Instagram)",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    Paid social demand capture and retargeting.
                  </p>
                ),
              },
            ]}
          />
          <WebDevPresenceSection
            header={"Is This Google Ads Package Right for You?"}
            content={
              <p>
                If you’re comparing options or searching for a digital marketing
                agency nearby, this package is built for businesses that want
                Google Ads set up and managed properly from day one. We operate
                as a full service marketing agency focused on measurable growth.
                If you want accountable performance, this is for you.
              </p>
            }
            ctaText2={"Sign up now!"}
            ctaLink2={"#contactForm"}
          />
        </div>
      </section>
    </Layout>
  );
};

export default GoogleAdsManagement2;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "google-ads-management-services-2" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
    allFile(filter: { sourceInstanceName: { eq: "images" } }) {
      nodes {
        relativePath
        name
        childImageSharp {
          gatsbyImageData(layout: CONSTRAINED, placeholder: BLURRED)
        }
      }
    }
  }
`;
