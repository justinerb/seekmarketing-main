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

import google from "../images/PPC_Google Search Ads.svg";
import meta from "../images/PPC_Meta (Facebook-Instagram).svg";
import shopping from "../images/PPC_Shopping & Performance Max.svg";
import landingpage from "../images/PPC_Landing Pages & CRO.svg";
import tracking from "../images/PPC_Tracking & Reporting.svg";
import emailretargeting from "../images/PPC_Email Retargeting.svg";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const PPCEcomm = ({ data }) => {
  const images = data.allFile.nodes;
  const completeSection = (
    <>
      <p className="xl:pb-5 lg:pb-10 text-left">
        Hire a PPC agency for your eCommerce business that drives profitable
        growth through Google Ads, Shopify PPC management, and multi-channel
        performance campaigns built for scale.
      </p>

      <div className="hidden xl:block">
        <div className="flex flex-row items-center pb-2">
          <InfinityIcon className="h-[12px] w-auto inline opacity-40 !fill-black" />
          <p className="pl-2 text-seekblue text-[16px]">
            Google & Bing Ads Experts
          </p>
        </div>
        <div className="flex flex-row items-center pb-2">
          <InfinityIcon className="h-[12px] w-auto inline opacity-40 !fill-black" />
          <p className="pl-2 text-seekblue text-[16px]">
            Shopify Growth Specialists
          </p>
        </div>
        <div className="flex flex-row items-center pb-2">
          <InfinityIcon className="h-[12px] w-auto inline opacity-40 !fill-black" />
          <p className="pl-2 text-seekblue text-[16px]">
            Data-Driven Optimisation
          </p>
        </div>
        <p className="mt-10 xl:pb-5 lg:pb-10 text-left italic">
          We support Shopify, BigCommerce, WooCommerce, and custom eCommerce
          platforms.
        </p>
      </div>
    </>
  );
  const services = [
    {
      img: google,
      slug: "/contact",
      title: "Google Search Ads",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              High-intent shopping & brand keywords
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Smart bidding for maximum ROI
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Ad extensions for products & offers
            </p>
          </div>
        </>
      ),
    },
    {
      img: meta,
      slug: "/contact",
      title: "Meta (Facebook/Instagram)",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Full-funnel campaigns: awareness, retargeting & retention
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Dynamic product ads for abandoned carts
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Audience segmentation by purchase behaviour
            </p>
          </div>
        </>
      ),
    },
    {
      img: shopping,
      slug: "/contact",
      title: "Shopping & Performance Max",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Google Shopping campaign optimisation
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Product feed setup & management
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              AI-driven bidding to capture high-value buyers
            </p>
          </div>
        </>
      ),
    },
    {
      img: landingpage,
      slug: "/contact",
      title: "Landing Pages & CRO",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Conversion-focused product & offer pages
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Mobile-optimised checkout CTAs
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Trust badges, reviews & low-friction forms
            </p>
          </div>
        </>
      ),
    },
    {
      img: tracking,
      slug: "/contact",
      title: "Tracking & Reporting",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Conversion tracking across GA4, Meta, and Shopify
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              UTM, call, and event tracking
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Weekly ROI reports with actionable insights
            </p>
          </div>
        </>
      ),
    },
    {
      img: emailretargeting,
      slug: "/contact",
      title: "Email & Retargeting (Optional)",
      desc: (
        <>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Abandoned cart recovery
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Cross-sell & upsell sequences
            </p>
          </div>
          <div className="flex flex-row items-start pb-2 pl-3">
            <InfinityIcon className="h-[12px] min-w-[24px] w-auto mt-1 inline opacity-40 !fill-black" />
            <p className="pl-2 text-seekblue text-[16px]">
              Dynamic remarketing for past buyers
            </p>
          </div>
        </>
      ),
    },
  ];
  const casestudies = [
    {
      title: "Urban Outdoor Kitchen",
      subtitle: "Outdoor Living and Cooking Retail Company",
      image: "urban-outdoor-kitchen-w.webp",
      imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
      url: "/digital-marketing-case-studies/urban-outdoor-kitchen-ppc-case-studies/",
      content: (
        <div className="pl-5">
          <p className="list-item pl-2">183% increase in interaction rate</p>
          <p className="list-item pl-2">72% reduction in overall ad spend</p>
          <p className="list-item pl-2">165% boost in ROAS</p>
        </div>
      ),
    },
    {
      inverted: true,
      title: "Multiquip UK",
      subtitle: "Construction Equipment Supplier",
      image: "multiquip-logo.webp",
      imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
      url: "/digital-marketing-case-studies/multiquip-ppc-case-studies/",
      content: (
        <div className="pl-5">
          <p className="list-item pl-2">248% increase in total sales</p>
          <p className="list-item pl-2">251% increase in net sales</p>
          <p className="list-item pl-2">
            398% overall growth from the lowest to the highest month
          </p>
        </div>
      ),
    },
    {
      title: "Omni Pet Ltd",
      subtitle: "Pet-food and Pet-health Company",
      image: "omni-pet-logo-w.webp",
      imageContainerStyle: "max-h-[181px] h-[160px] max-w-[500px]",
      url: "/digital-marketing-case-studies/omnipet-ppc-case-studies/",
      content: (
        <div className="pl-5">
          <p className="list-item pl-2">£43K+ monthly revenue generated</p>
          <p className="list-item pl-2">2,000+ sales on Google in 5 months</p>
          <p className="list-item pl-2">
            100% of campaigns achieved CPA below KPI
          </p>
        </div>
      ),
    },
  ];
  const howWeWorkSection = (
    <>
      <p className="font-poppins text-_1626 mb-6">
        Clicks mean nothing without conversions. Our audit reviews your Shopify
        setup along with your Bing and Google Ads campaigns for eCommerce to
        identify what’s holding you back and boost ROI.
      </p>
      <h3 className="text-_2434 mb-6 font-farnham-text text-seekblue text-left">
        Common Issues
      </h3>
      <ul className="list-disc mb-6 pl-5 font-poppins text-_1626">
        <li className="mb-3">Low conversion rates</li>
        <li className="mb-3">High cost per click</li>
        <li className="mb-3">Weak ad copy or targeting</li>
        <li className="mb-3">Poor landing page performance</li>
        <li className="mb-3">Missing retargeting or tracking</li>
      </ul>
      <h3 className="text-_2434 mb-6 font-farnham-text text-seekblue text-left">
        Our Approach
      </h3>
      <p className="font-poppins text-_1626 mb-6">
        We restructure campaigns, optimise ads and keywords, and monitor
        results, all focused on growing revenue, not just traffic.
      </p>
    </>
  );
  const ourValuesSectionContent = (
    <>
      <p className="mb-7">
        When it comes to eCommerce PPC, our consultants believe brands deserve
        more than generic campaigns and guesswork. You deserve a partner who
        treats your ad spend like their own - with precision, transparency, and
        a commitment to real performance.
      </p>
      <p className="mb-7">
        We take a data-first approach to every decision. As an eCommerce paid
        ads agency, we know the numbers tell the real story - what drives
        revenue, what wastes budget, and what unlocks profitable growth. That’s
        why every optimisation, test, and strategy we deploy is shaped by clear,
        reliable data and not assumptions.
      </p>
      <p className="mb-7">
        We also believe in keeping things simple. As your eCommerce ads agency
        across Bing, Google and Meta, there’s no jargon, no smoke and mirrors -
        just honest communication, clear reporting, and full visibility into how
        your campaigns are performing. You always know what we’re doing, why
        we’re doing it, and how it impacts your bottom line.{" "}
      </p>
      <p className="mb-7">
        With us, you’re not just getting an agency - you’re getting a dedicated
        eCommerce PPC partner focused on long-term profit, not short-term
        clicks.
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
              High standards and fully transparent management of your eCommerce
              PPC investment - no jargon, no confusion.
            </td>
          </tr>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 fill-white" />
            </td>
            <td className="pb-5">
              Data-led decision-making that prioritises profitability,
              efficiency, and sustainable revenue growth.
            </td>
          </tr>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 fill-white" />
            </td>
            <td>
              Honesty, clarity, and proactive communication so you always know
              exactly what’s happening in your campaigns.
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
            header={"Scale with an Expert PPC Agency for Your eCommerce Store"}
            content={completeSection}
          />
          <ServicesSection
            header={"Proven PPC Services for eCommerce Brands"}
            contentList={services}
          />
          <ClientsSection header={"Some of the Brands We've Worked With"} />
          <CaseStudySection
            header={"Paid Search Wins for eCommerce Brands"}
            content={
              "Understanding what we do is one thing - seeing the impact is another. Explore these highlights from eCommerce businesses that leveraged our PPC expertise to increase sales, improve campaign efficiency, and outperform competitors."
            }
            casestudies={casestudies}
            imageBank={images}
          />
          <HowWeWorkSection
            Header={"Ads Not Driving Sales? Let’s Fix That."}
            Content={howWeWorkSection}
            CTATitle={"Ready to Scale Your eCommerce Sales?"}
            CTAContent={
              "Partner with a dedicated PPC agency for your eCommerce business and get data-driven growth through Google Ads, Bing Ads, and Shopify PPC."
            }
          />
          <OurValuesSection
            Header={"The Principles Behind Our eCommerce PPC Success"}
            Content={ourValuesSectionContent}
            subHeader={"In a Nutshell: What We Stand For"}
            subContent={ourValuesSectionSubContent}
          />
        </div>
      </section>
    </Layout>
  );
};

export default PPCEcomm;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "hire-ppc-agency-for-ecommerce" }) {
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
