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

const PPCManagement3 = ({ data }) => {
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
            header={"PPC Management Services — Introductory 3-Month Plan"}
            content={
              <>
                <h3 className="xl:pb-2 pb-4  text-left text-_2125">
                  Built for predictable growth
                </h3>
                <p className="xl:pb-5 pb-10 text-left">
                  We’re one of the best digital marketing agencies built around
                  strategy, analytics, and commercial outcomes - not bloated
                  processes, junior account farms, or vanity metrics.
                </p>
                <h2 className="xl:pb-2 pb-4 text-left text-_3040">
                  £250 per month for the first 3 months, then £750 per month
                  after
                </h2>
                <p className="xl:pb-2 pb-4 text-left text-bold">Inclusions:</p>
                <InfinityList
                  list={[
                    { content: "Full strategic onboarding & account setup" },
                    { content: "Campaign architecture build" },
                    { content: "Ad creation & testing framework" },
                    { content: "Ad assets sent for approval before launch" },
                    {
                      content:
                        "Goal-driven campaign & conversion tracking setup",
                    },
                    { content: "Daily monitoring & performance optimisation" },
                    {
                      content:
                        "Live reporting dashboard + monthly performance report",
                    },
                    { content: "Monthly strategy & account management call" },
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
            formID={9}
            uniqueFormClass="success-ppc-management-3"
          />
          <ClientsSection
            header={"Working with brands focused on growth and performance"}
            images={ClientsSectionImages}
          />
          <CaseStudySection
            header={"Proven Results. Real Commercial Impact."}
            content={
              "A snapshot of how our PPC strategies, delivered as a performance growth-driven search engine marketing agency, have driven measurable growth, higher-quality leads, and real revenue impact across multiple industries."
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
            Header={"Everything You Need to Launch, Optimise & Scale PPC"}
            Content={
              <>
                <p className="font-poppins text-_1626 mb-6">
                  <span className="font-bold">
                    Our 3-month PPC launch plan runs at £250 per month
                  </span>
                  , followed by £750 per month for ongoing services,
                  optimisation and scaling. Here’s what you get from our digital
                  marketing agency:
                </p>
                <InfinityList
                  list={[
                    {
                      content:
                        "Full client onboarding and complete PPC account setup process.",
                    },
                    {
                      content:
                        "Creation of up to 10 tightly structured, high-intent ad groups.",
                    },
                    {
                      content:
                        "Creation of up to 25 ads per ad group for continuous creative testing.",
                    },
                    {
                      content:
                        "All ad assets are sent for approval before campaigns go live.",
                    },
                    {
                      content:
                        "Targeted campaign setup aligned to your commercial growth goals.",
                    },
                    {
                      content:
                        "Daily monitoring and optimisation to maximise ongoing performance and efficiency.",
                    },
                    {
                      content:
                        "Access to SMP software with detailed monthly performance reporting dashboards.",
                    },
                    {
                      content:
                        "Monthly account management call to plan strategy and next steps.",
                    },
                  ]}
                  theme="dark"
                />
              </>
            }
            CTATitle={"Let’s review your PPC performance."}
            CTAContent={
              "Get smarter PPC management services built for better leads and lower costs. We’ll pinpoint what’s broken as your trusted digital marketing consultant."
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
            formID={9}
            uniqueFormClass="success-ppc-management-3"
          />
          <ServicesSection
            header={"PPC & Paid Media Platforms We Manage"}
            content={
              <p className="mt-4 font-poppins text-_1626 text-center max-w-screen-1440">
                We deliver cross-platform PPC as a performance-driven team and
                specialist SEM agency, not a generic marketing firm, but a
                growth partner for big brands and for small businesses that want
                scalable results.
              </p>
            }
            contentList={[
              {
                slug: "/services/pay-per-click/google-ads-management",
                title: "Google Ads Management",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    High-intent search campaigns engineered for qualified leads
                    and commercial growth.
                  </p>
                ),
              },
              {
                slug: "/contact",
                title: "Microsoft (Bing) Ads Management",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    Lower-cost, high-quality traffic across desktop and business
                    audiences.
                  </p>
                ),
              },
              {
                slug: "/contact",
                title: "YouTube Advertising",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    High-impact video campaigns built for awareness, demand
                    generation, and retargeting.
                  </p>
                ),
              },
              {
                slug: "/contact",
                title: "PMax Campaign Management",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    AI-driven multi-channel campaigns optimised for conversions,
                    not wasted spend.
                  </p>
                ),
              },
              {
                slug: "/services/pay-per-click/linkedin-advertising",
                title: "LinkedIn Advertising",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    Precision B2B targeting for high-value lead generation and
                    account-based marketing for large agencies and startups.
                  </p>
                ),
              },
              {
                slug: "/services/pay-per-click/facebook-advertising",
                title: "Facebook & Instagram Advertising",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    Paid social campaigns built for demand capture, retargeting,
                    and scalable growth.
                  </p>
                ),
              },
            ]}
          />
          <WebDevPresenceSection
            header={"Is This PPC Package Right for You?"}
            content={
              <p>
                If you’re comparing providers or looking for a digital marketing
                agency nearby, this PPC package is built for businesses that
                want campaigns set up properly from day one. We operate as a
                full service internet marketing partner and agency for brands
                focused on measurable growth. We focus on lead quality,
                commercial outcomes, and measurable performance. If you’re
                serious about paid growth, this is built for you.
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

export default PPCManagement3;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "ppc-management-services-3" }) {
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
