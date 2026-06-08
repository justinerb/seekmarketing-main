import React from "react";
import Layout from "../components/Layout";
import CompleteSection from "../components/Homepage/PPCBrand/CompleteSection";
import ServicesSection from "../components/Homepage/PPCBrand/ServicesSection";
import ClientsSection from "../components/Homepage/PPCBrand/ClientsSection";
import CaseStudySection from "../components/Homepage/PPCBrand/CaseStudySection";
import HowWeWorkSection from "../components/Homepage/PPCBrand/HowWeWorkSection";
import OurValuesSection from "../components/Homepage/PPCBrand/OurValuesSection";
import { graphql } from "gatsby";
import SEO from "../components/SEO/SEO";

import InfinityIcon from "../components/InfinityIcon";

import google from "../images/PPC_Google App Campaigns.svg";
import appInstallment from "../images/PPC_App Install Campaigns.svg";
import googlebing from "../images/PPC_Google & Bing Ads.svg";
import appstore from "../images/PPC_App Store Optimisation.svg";
import analytics from "../images/PPC_Analytics & Tracking.svg";
import consulting from "../images/PPC_Consulting & Strategy.svg";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const PPCMobileApp = ({ data }) => {
  const images = data.allFile.nodes;
  const completeSection = (
    <>
      <p className="xl:pb-5 lg:pb-10 text-left">
        Our agency builds and scales mobile app marketing campaigns that deliver
        measurable growth. From app installs to lifetime value, our strategies
        combine data, creative, and analytics to help brands acquire
        high-quality users and keep them engaged long after download.
      </p>

      <div className="hidden xl:block">
        <div className="flex flex-row items-center pb-2">
          <InfinityIcon className="h-[12px] w-auto inline opacity-40 !fill-black" />
          <p className="pl-2 text-seekblue text-[16px]">
            App install campaigns
          </p>
        </div>
        <div className="flex flex-row items-center pb-2">
          <InfinityIcon className="h-[12px] w-auto inline opacity-40 !fill-black" />
          <p className="pl-2 text-seekblue text-[16px]">Google App Campaigns</p>
        </div>
        <div className="flex flex-row items-center pb-2">
          <InfinityIcon className="h-[12px] w-auto inline opacity-40 !fill-black" />
          <p className="pl-2 text-seekblue text-[16px]">Google and Bing Ads</p>
        </div>
      </div>
    </>
  );
  const services = [
    {
      img: google,
      slug: "/contact",
      title: "Google App Campaigns",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Universal App Campaigns
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Install & event optimisation
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Creative & audience testing
            </p>
          </div>
        </>
      ),
    },
    {
      img: appInstallment,
      slug: "/contact",
      title: "App Install Campaigns",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              High-intent targeting
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">CPI optimisation</p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              A/B testing for creatives
            </p>
          </div>
        </>
      ),
    },
    {
      img: googlebing,
      slug: "/contact",
      title: "Google & Bing Ads",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Awareness to re-engagement
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Dynamic ad creatives
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Audience targeting with in-market and similar audiences
            </p>
          </div>
        </>
      ),
    },
    {
      img: appstore,
      slug: "/contact",
      title: "App Store Optimisation",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Conversion‑focused visuals
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">A/B test metadata</p>
          </div>
        </>
      ),
    },
    {
      img: analytics,
      slug: "/contact",
      title: "Analytics & Tracking",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Firebase & GA4 setup
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">MMP integration</p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Event‑level reporting
            </p>
          </div>
        </>
      ),
    },
    {
      img: consulting,
      slug: "/contact",
      title: "Consulting & Strategy",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">Growth audits</p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Retention strategies
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">Scaling roadmaps</p>
          </div>
        </>
      ),
    },
  ];
  const casestudies = [
    {
      title: "Boating in DC",
      subtitle: "Hospitality",
      image: "boating-dc-logo-w.webp",
      imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
      url: "/digital-marketing-case-studies/boating-in-dc-ppc/",
      content: (
        <div className="pl-5">
          <p className="list-item pl-2">25% increase in total conversions</p>
          <p className="list-item pl-2">27% growth in revenue from ads</p>
          <p className="list-item pl-2">158% surge in phone call leads</p>
        </div>
      ),
    },
    {
      inverted: true,
      title: "BPS (Business Protection Specialists)",
      subtitle: "Physical Security Consulting",
      image: "bps-logo.webp",
      imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
      url: "/digital-marketing-case-studies/bps/",
      content: (
        <div className="pl-5">
          <p className="list-item pl-2">126% increase in total users</p>
          <p className="list-item pl-2">501% increase in total keywords</p>
          <p className="list-item pl-2">
            1,567% increase in page-one keyword rankings
          </p>
        </div>
      ),
    },
    {
      title: "Recontainers Direct",
      subtitle: "Packaging & Industrial Containers",
      image: "recontainers.webp",
      imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px] w-auto",
      url: "/digital-marketing-case-studies/recontainers-direct/",
      content: (
        <div className="pl-5">
          <p className="list-item pl-2">3,662% increase in impressions</p>
          <p className="list-item pl-2">859% increase in total keywords</p>
          <p className="list-item pl-2">
            3,400% increase in page-one keyword rankings
          </p>
        </div>
      ),
    },
  ];
  const howWeWorkSection = (
    <>
      <p className="font-poppins text-_1626 mb-6">
        We support multi-brand apps in scaling installs and engagement with
        campaigns built for performance. As your agency for app user
        acquisition, we leverage data-driven targeting, multi-channel
        advertising, and ASO to ensure every click drives impact.
      </p>
      <h3 className="text-_2434 mb-6 font-farnham-text text-seekblue text-left">
        How We Do It
      </h3>
      <ul className="list-disc mb-6 pl-5 font-poppins text-_1626">
        <li className="mb-3">
          <b>Performance-Driven Campaigns</b>: Analytics and insights guide
          every move.
        </li>
        <li className="mb-3">
          <b>Cross-Platform Advertising</b>: Google and Bing Ads campaigns.
        </li>
        <li className="mb-3">
          <b>App Store Optimisation (ASO)</b>: Improve visibility and organic
          downloads.
        </li>
        <li className="mb-3">
          <b>Continuous Optimisation</b>: Regular monitoring and tweaks to
          maximise ROI.
        </li>
      </ul>
    </>
  );
  const ourValuesSectionContent = (
    <>
      <p className="mb-7">
        Scaling a mobile app requires more than ad spend - it requires clarity,
        data, and a partner who understands how users actually behave from
        install to engagement to retention. We believe every app should have
        access to professional-grade PPC management that drives installs
        efficiently and supports real, long-term growth.
      </p>
      <p className="mb-7">
        Our marketing agency’s approach is grounded in data, not assumptions. In
        the mobile app world, the numbers show what truly matters: which
        audiences convert, which channels attract high-value users, and which
        campaigns need to be scaled or cut. Every optimisation we make is backed
        by performance insights that help lower CPIs, boost in-app actions, and
        improve revenue outcomes.
      </p>
      <p className="mb-7">
        We also value simplicity and transparency. No jargon. No bloated
        reporting. As a PPC agency handling Google app-driven campaigns, we give
        you full clarity on every move we make - and exactly how it drives
        installs, engagement, and ROI.
      </p>
      <p className="mb-7">
        We’re not just running ads - we’re helping build a predictable, scalable
        acquisition engine for your app.
      </p>
    </>
  );
  const ourValuesSectionSubContent = (
    <>
      <table className="border-0">
        <tbody>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 fill-white" />
            </td>
            <td className="pb-5">
              High standards and honest work, delivering reliable, scalable PPC
              for mobile apps.
            </td>
          </tr>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 fill-white" />
            </td>
            <td className="pb-5">
              A truly data-driven approach focused on CPIs, in-app actions,
              retention, and LTV.
            </td>
          </tr>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 fill-white" />
            </td>
            <td>
              Total transparency, with no jargon and full clarity across Google,
              Meta, TikTok, and other app advertising platforms.
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
  return (
    <Layout>
      <section className="">
        <div className="min-h-screen bg-white">
          <CompleteSection
            header={"Trusted Marketing Agency for Mobile App Success"}
            content={completeSection}
          />
          <ServicesSection
            header={"Our Effective App Advertising Services"}
            contentList={services}
          />
          <ClientsSection header={"Some of the Brands We've Worked With"} />
          <CaseStudySection
            header={"PPC Success Stories Across Industries"}
            content={
              "See what’s possible with high-performance PPC. These case studies showcase how brands across different industries improved efficiency, lowered costs, and achieved stronger results - results we routinely achieve as a PPC agency specialising in app install campaigns."
            }
            casestudies={casestudies}
            imageBank={images}
          />
          <HowWeWorkSection
            Header={"Our Mobile App Marketing Strategy"}
            Content={howWeWorkSection}
            CTATitle={"Ready to Grow Your App Installs?"}
            CTAContent={
              "Get your free performance audit from the team brands hire when they need a trusted PPC agency for their mobile apps."
            }
          />
          <OurValuesSection
            Header={"Our Commitment to Mobile App Growth"}
            Content={ourValuesSectionContent}
            subHeader={"The Short Version"}
            subContent={ourValuesSectionSubContent}
          />
        </div>
      </section>
    </Layout>
  );
};

export default PPCMobileApp;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "hire-mobile-app-marketing-agency" }) {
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
