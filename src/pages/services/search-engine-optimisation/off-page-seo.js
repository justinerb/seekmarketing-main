import React from "react";
import { Link } from "gatsby";
import Layout from "../../../components/Layout";

import InfinityIcon from "../../../components/InfinityIcon";

import HeroSection from "../../../components/Services/SEOServices/HeroSection";
import ChallengesSection from "../../../components/Services/SEOServices/ChallengesSection";
import BenefitsSection from "../../../components/Services/SEOServices/BenefitsSection";
import ApproachSection from "../../../components/Services/SEOServices/ApproachSection";
import ExploreMoreSection from "../../../components/Services/SEOServices/ExploreMoreSection";
import WhyChooseSection from "../../../components/Services/SEOServices/WhyChooseSection";
import ReadyToBoost from "../../../components/Services/SEOServices/ReadyToBoost";

import Faqs from "../../../components/Faqs";

import { graphql } from "gatsby";
import SEO from "../../../components/SEO/SEO";
import { Breadcrumb } from "../../../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const offPageSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  const faqs = [
    {
      question: "What are off-page SEO services?",
      answer: "Off-page SEO services involve activities outside your website aimed at improving its ranking on search engines. These include backlink building, social media engagement, and online reputation management to enhance your site's authority and visibility.",
    },
    {
      question: "Who needs off-page SEO services?",
      answer: `Businesses and websites looking to improve their search engine rankings, increase organic traffic, and <a href="https://www.cision.com/resources/insights/online-reputation-management-tips/">build a strong online reputation</a> can benefit from the help of an off-page SEO agency.`,
    },
    {
      question: "Do off-site SEO services work?",
      answer: "Yes, off-site SEO services are effective in boosting your website's search engine rankings and authority by acquiring quality backlinks and enhancing your online presence.",
    },
    {
      question: "Are off-page SEO services worth it?",
      answer: "Off-page SEO services are worth it as they help improve your site's visibility, drive more organic traffic, and enhance your overall online reputation, leading to better business results.",
    },
    {
      question: "How much do off-page SEO services cost?",
      answer: "The cost of an off-page SEO agency varies depending on the scope of work, the strategies employed, and the specific needs of your business. Contact us for a customised quote.",
    },
  ];

  const challengesSection = (
    <>
      <p className="text-left">
        Even technically perfect websites need support beyond their own pages. 
        Here’s what weak off-page SEO can lead to:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Your site ranks lower than less-valuable competitors.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>You struggle to build domain authority or trust.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Your content doesn’t attract links or mentions.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>You rely too heavily on paid ads for visibility.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Your site isn’t being cited as a source in your industry.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-left">
        If any of these issues sound familiar, it’s time for a stronger strategy. 
        Our expert off-page SEO services address them head-on with a performance-driven 
        approach designed for long-term growth.
      </p>
    </>
  );
  const benefitsSection = (
    <>
      <p className="text-left">
        At Seek Marketing Partners, our off-page SEO services are designed to elevate your 
        online presence. As a premier off-page SEO agency, we focus on building high-quality 
        backlinks that enhance your website's authority and search engine rankings. Our expert 
        team employs proven strategies to drive organic traffic to your site, ensuring you 
        stay ahead of the competition.
      </p>
      <p className="text-left">
        Our off-page SEO agency is committed to delivering results that matter. We understand 
        the importance of a robust online reputation, and our comprehensive services are 
        tailored to meet your unique needs. From managing backlinks to improving overall website 
        credibility, Seek Marketing Partners is your trusted partner in achieving digital success. 
        Let us help you reach your business goals with our specialised off-page SEO expertise.
      </p>
      <div className="w-full flex justify-center">
        <Link to={"/contact/"} target="_self" className="w-fit">
          <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get in Touch
          </button>
        </Link>
      </div>
    </>
  );
  const ApproachSectionCards = [
    {
      cardNumber: "1",
      cardTitle: "Link Profile Audit & Competitive Benchmarking",
      content:
        "We start by analysing your existing backlinks, domain authority, and how you stack up against competitors.",
    },
    {
      cardNumber: "2",
      cardTitle: "Custom Off-Page SEO Strategy",
      content:
        "Based on your goals, niche, and current visibility, we craft a strategy that includes content promotion, link acquisition, and authority-building tactics.",
    },
    {
      cardNumber: "3",
      cardTitle: "High-Quality Link Building",
      content:
        "We acquire backlinks through outreach, guest posting, digital PR, brand mentions, and resource listings—all tailored to your industry.",
    },
    {
      cardNumber: "4",
      cardTitle: "Reputation Management",
      content:
        "From review platforms to social media mentions, we help you control the narrative around your brand.",
    },
    {
      cardNumber: "5",
      cardTitle: "Reporting & Improvements",
      content:
        "We monitor referring domains, anchor text, and authority growth—fine-tuning the approach as performance scales.",
    },
  ];
  const ApproachSectionCTACard = {
    content: "Ready to grow your authority and rankings? Partner with Seek Marketing Partners for ethical, data-led off-page SEO that builds trust, earns backlinks, and delivers long-term results.",
    ctaText: "We Know You Have Questions - Ask Us Here",
  };
  const ExploreMoreSectionCards = [
    {
      title: "Organic SEO",
      content:
        "Build sustainable visibility with our organic SEO services. From keyword research and technical audits to content creation and link building, we help your business rank naturally and stay competitive in search results without relying on paid ads.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Local SEO",
      content:
        "Effectively target your local audience by optimising your online presence to attract more foot traffic to your physical store. We focus on local keywords and local citations to ensure your business stands out in local search results.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../local-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "On-Page SEO",
      content:
        "Optimise individual web pages to rank higher and drive more relevant traffic. Our on-page SEO services include keyword optimisation, meta tags, content improvement, and ensuring a user-friendly website structure to enhance search engine visibility.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../on-page-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "Ecommerce SEO",
      content:
        "Drive more traffic and sales to your online store with specialised SEO strategies for eCommerce websites. Our services include product page optimisation, category page enhancements, and implementing SEO best practises to improve your online store’s visibility and conversion rates.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../ecommerce-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "National SEO",
      content:
        "Expand your presence across the country with data-led national SEO strategies that build visibility, authority, and traffic in every key region you serve. Our national SEO approach ensures your brand is visible, consistent, and competitive across all major markets.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../national-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Global SEO",
      content:
        "Expand your reach and tap into international markets with our global SEO solutions. We tailor our strategies to target diverse audiences, ensuring your website ranks well across different countries and languages, increasing your global visibility and market share.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../global-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Outsourced SEO Services",
      content:
        "Outsource your SEO to experts who handle everything from audits to link building. We deliver consistent growth, better rankings, and clear reporting. You can focus on running your business while we focus on results.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../../search-engine-optimisation",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Managed SEO Services",
      content:
        "Our managed SEO services cover strategy, optimisation, and reporting. You get steady ranking improvements, stronger traffic, and measurable ROI with a dedicated team managing every part of your SEO growth.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../managed-seo",
      imageSrc: "SEO-services-2.png",
    },
  ];
  const whyChooseSection = (
    <div className="flex flex-col gap-[30px] max-w-[844px]">
      <p className="text-_1626 text-white font-poppins">
        Our off-page SEO services stand out because we prioritise relevance, quality, 
        and credibility. We don’t buy links or chase numbers. Instead, we list your 
        website on high-quality, niche-specific sites and use tailored outreach to build 
        meaningful backlinks. Every placement strengthens brand awareness, trust, and 
        search authority, helping your business earn visibility that lasts.
      </p>
      <p className="text-_1626 text-white font-poppins">
        Partner with Seek Marketing Partners and see what expert off-page SEO can do for 
        your business. Let’s build authority, boost rankings, and drive measurable growth 
        together.
      </p>
    </div>
  );
  const ReadyToBoostContent = (
    <>
      <p className="text-_1626 text-white font-poppins font-medium">
        Grow your brand, rankings, and revenue with expert off-page SEO services from 
        Seek Marketing Partners. We build real authority through ethical link building, 
        digital PR, and data-led strategies that boost visibility and trust. Partner 
        with us to turn stronger search performance into long-term, measurable business 
        growth.
      </p>
      <Link to="/contact" className="flex justify-center">
        <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
          Get Started Today!
        </button>
      </Link>
    </>
  );

  return (
    <Layout>
      <HeroSection
        Header="Off-Page SEO Services: Boost your Visibility and Credibility"
        Content="Struggling to climb search results despite having strong content? You might be missing authority. Seek Marketing Partners fixes that with expert off-page SEO services. We grow domain authority, secure quality backlinks, and build brand trust through ethical link building and digital PR. Get in touch today to boost visibility and drive lasting growth."
        CTA={{ Text: "Get in Touch", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"The Problems Off-Page SEO Solves"}
        htmlContent={challengesSection}
        Image="offPageSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Elevate Your Online Presence with Off-Page SEO Services"}
        htmlContent={benefitsSection}
        Image="lead-flow-image.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to Off-Page SEO"}
        subHeader={[
          "At Seek Marketing Partners, we take a strategic, ethical, and long-term approach to off-page SEO. We don’t buy spammy links or chase vanity metrics. Instead, we focus on building real authority that search engines and users trust.",
          "Here’s what that process looks like:",
        ]}
        Cards={ApproachSectionCards}
        CTACard={ApproachSectionCTACard}
      />
      <ExploreMoreSection
        Header={"Explore Our Comprehensive SEO Solutions"}
        subHeader={
          "Beyond our on-page SEO expertise, we offer a range of SEO services to meet all your digital marketing needs:"
        }
        Cards={ExploreMoreSectionCards}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Partner with Experts Who Build Real Authority"}
        Content={whyChooseSection}
      />
      <ReadyToBoost
        Header={"Ready to Transform Your Business?"}
        Content={ReadyToBoostContent}
        ImageBank={images}
        Image={"ecommerce3.webp"}
      />
      <Faqs faqData={faqs} faqTitle={"Frequently Asked Questions"} />
    </Layout>
  );
};

export default offPageSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "off-page-seo" }) {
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
