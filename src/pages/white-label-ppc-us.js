import React from "react";
import { graphql } from "gatsby";
import Layout from "../components/Layout";
import SEO from "../components/SEO/SEO";
import InfinityList from "../components/InfinityList";
import CompleteSection from "../components/Homepage/PPCBrand/CompleteSection";

import ClientAdventuresUnbound from "../images/logo_bw_adv-unbound.webp";
import ClientBPS from "../images/logo_bw_bps.webp";
import ClientBeastPharm from "../images/logo_bw_beast.webp";
import ClientCarloPicasso from "../images/carlo-picasso-logo-b.webp";
import ClientGerda from "../images/logo_bw_gerda.webp";
import ClientHBR from "../images/logo_bw_hr-show.webp";
import ClientsSection from "../components/Homepage/PPCBrand/ClientsSection";

import WlPpcClientDemandsSection from "../components/Homepage/PPCBrand/WLPpcClientDemandSection";
import CaseStudySection from "../components/Homepage/PPCBrand/CaseStudySection";
import WlPpcStraightForwardSection from "../components/Homepage/PPCBrand/WLPpcStraightforwardSection";
import ServicesSection from "../components/Homepage/PPCBrand/ServicesSection";
import ComparerServiceSection from "../components/Homepage/PPCBrand/CompareServiceSection";
import ClientsExpectSection from "../components/Partners/WhiteLabel/ClientsExpectSection";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const WhiteLabelPpcUs = ({ location, data }) => {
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
            header={
              "Stronger Client Results, Delivered Through White Label PPC"
            }
            content={
              <>
                <p className="xl:pb-5 pb-10 text-left">
                  White label PPC support delivered by an experienced digital
                  marketing agency, ensuring reliable campaign performance under
                  your brand.
                </p>
                <h2 className="xl:pb-2 pb-4 text-left text-_3040">
                  Month one at no cost, then $500 per month after
                </h2>
                <p className="xl:pb-2 pb-4 text-left text-bold">Inclusions:</p>
                <InfinityList
                  list={[
                    { content: "Full campaign setup and account structuring" },
                    {
                      content:
                        "Ongoing optimization and performance management",
                    },
                    { content: "Conversion tracking and attribution setup" },
                    { content: "White label reporting under your brand" },
                    {
                      content:
                        "Google Ads, Microsoft Ads, and paid social support",
                    },
                    { content: "Dedicated white-label PPC specialists" },
                  ]}
                  theme="dark"
                />
              </>
            }
            type="form"
            formContent={
              <>
                <p className="text-_3646 text-white text-center font-farnham-text">
                  Sign Up Now to Get Our White Label PPC Offer!
                  <span className="mt-2 mb-6 h-[2px] w-[60px] block m-auto bg-white opacity-60"></span>
                </p>
                <p className="text-_1626">
                  Share your requirements and we’ll assess how we can support
                  your client campaigns behind the scenes.
                </p>
              </>
            }
            formID={12}
            uniqueFormClass="success-white-label-ppc-us"
            formPlaceholders={{
              phone: "+1 212-555-0199",
              subject: "What white label support do you need?",
              message:
                "Any agency details or client requirements we should know?",
            }}
          />
          <ClientsSection
            header={
              "Trusted by agencies and brands for specialist PPC delivery"
            }
            images={ClientsSectionImages}
          />
          <WlPpcClientDemandsSection
            Header={"Running an agency is demanding."}
            Content={
              <>
                <h3 className="mb-4 xl:mb-8 1440:mb-10  text-left text-_2426">
                  Keeping up with client PPC demands?
                </h3>
                <h3 className="mb-4 xl:mb-8 1440:mb-10  text-left text-_2426">
                  Harder without reliable white label support.
                </h3>
                <p className="font-poppins text-_1626 mb-6">
                  That’s where Seek Marketing Partners comes in. Our white label
                  PPC service supports agencies with reliable outsourcing that
                  fits seamlessly into your delivery process.
                </p>
                <p className="font-poppins text-_1626 mb-6">
                  We handle campaign setup, optimisation, and reporting,
                  ensuring your clients receive reliable performance under your
                  brand.
                </p>
                <p className="font-poppins text-_1626 mb-6">
                  You stay in control of the client relationship and commercial
                  direction. We ensure campaigns are executed properly,
                  consistently, and without disruption.
                </p>
              </>
            }
          />
          <CaseStudySection
            header={"Performance That Delivers Commercial Outcomes"}
            content={
              "These outcomes reflect the strength of our white label ads, delivered by a performance-focused PPC and search engine marketing team supporting our partners."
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
          <WlPpcStraightForwardSection
            Header={"A Straightforward Start, With No Upfront Cost"}
            Content={
              <>
                <p className="font-poppins text-_1626 mb-6">
                  <span className="font-bold">
                    Your first month is provided at no cost
                  </span>
                  , allowing you to onboard our team and begin delivering white
                  label Google Ads under your brand.
                </p>
                <p className="font-poppins text-_1626 mb-6">
                  From month two onwards, support is available at a fixed rate
                  of $500 per month, giving your agency consistent access to
                  experienced specialists managing campaign delivery and
                  optimisation.
                </p>
                <InfinityList
                  list={[
                    { content: "<strong>First month at no cost</strong>" },
                    { content: "Fixed $500 per month thereafter" },
                    { content: "Campaign delivery managed under your brand" },
                    { content: "No need to hire internally" },
                  ]}
                  theme="dark"
                />
              </>
            }
            CTATitle={"Prefer to Speak Directly?"}
            CTAContent={
              "Tell us a bit about your agency and requirements, and we’ll arrange a time to speak."
            }
            type="FORM"
            formContent={
              <>
                <p className="text-_3646 text-white text-center font-farnham-text">
                  Sign Up Now to Get Our White Label PPC Offer!
                  <span className="mt-2 mb-6 h-[2px] w-[60px] block m-auto bg-white opacity-60"></span>
                </p>
                <p className="text-_1626">
                  Share your requirements and we’ll assess how we can support
                  your client campaigns behind the scenes.
                </p>
              </>
            }
            formID={12}
            uniqueFormClass="success-white-label-ppc-us"
            formPlaceholders={{
              phone: "+1 212-555-0199",
              subject: "What white label support do you need?",
              message:
                "Any agency details or client requirements we should know?",
            }}
          />
          <ServicesSection
            header={"Strategic Paid Media Coverage Across Leading Platforms"}
            content={
              <p className="mt-4 font-poppins text-_1626 text-center max-w-screen-1440">
                Our white label digital marketing services provide agencies with
                structured paid media delivery across the platforms their
                clients rely on most.
              </p>
            }
            contentList={[
              {
                slug: "/services/pay-per-click/google-ads-management",
                title: "Google Ads Management",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    We build and optimize high-intent search campaigns designed
                    to drive qualified leads and measurable revenue.
                  </p>
                ),
              },
              {
                slug: "/contact",
                title: "Microsoft Ads Management",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    We expand search coverage with cost-efficient campaigns that
                    capture valuable desktop and B2B audiences.
                  </p>
                ),
              },
              {
                slug: "/contact",
                title: "YouTube Advertising",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    We manage video campaigns that capture demand, build
                    awareness, and support retargeting strategies.
                  </p>
                ),
              },
              {
                slug: "/contact",
                title: "PMax Campaign Management",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    We oversee Performance Max campaigns to ensure automation
                    aligns with performance goals and delivers measurable
                    results.
                  </p>
                ),
              },
              {
                slug: "/services/pay-per-click/linkedin-advertising",
                title: "LinkedIn Advertising",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    We run targeted campaigns designed to support B2B lead
                    generation and account-based marketing objectives.
                  </p>
                ),
              },
              {
                slug: "/services/pay-per-click/facebook-advertising",
                title: "Meta Ads Management",
                desc: (
                  <p className="font-poppins text-_1626 text-center">
                    We manage paid social campaigns on Facebook and Instagram
                    focused on acquisition, retargeting, and scalable audience
                    growth.
                  </p>
                ),
              },
            ]}
          />

          <ComparerServiceSection
            iconSize={32}
            leftTitle={"Seek Marketing Partners"}
            leftContent={
              "We operate as a specialist delivery partner, helping your agency deliver structured PPC management and transparent reporting."
            }
            leftList={[
              { content: "Dedicated PPC specialists focused on paid media" },
              { content: "Consistent optimisation and performance oversight" },
              { content: "Fixed monthly delivery model for predictable costs" },
              { content: "Campaign management aligned with your processes" },
              { content: "Clear reporting you can present under your brand" },
              { content: "Reliable outsourcing without hiring internally" },
            ]}
            rightTitle={"Typical White Label Providers"}
            rightContent={
              "Many providers operate with inconsistent delivery models, limited transparency, and generalist teams."
            }
            rightList={[
              {
                content: "Generalists managing multiple marketing disciplines",
              },
              { content: "Inconsistent optimisation and oversight" },
              { content: "Unclear pricing or fluctuating delivery quality" },
              { content: "Limited alignment with your agency workflows" },
              { content: "Reporting that lacks clarity or depth" },
              { content: "Delivery gaps that affect client performance" },
            ]}
          />

          <ClientsExpectSection
            header={"Give Your Clients the Performance They Expect"}
            description={`<strong>Start with your first month at no cost</strong>, then continue from just $500 per month for reliable campaign delivery under your brand. As a white label agency delivering Google Ads and social media marketing services, we help you scale without hiring internally.`}
            signup_label={"Sign up now!"}
            signup_to={'/white-label-ppc-us#sign-up-now'}
          />
        </div>
      </section>
    </Layout>
  );
};

export default WhiteLabelPpcUs;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "white-label-ppc-us" }) {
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
