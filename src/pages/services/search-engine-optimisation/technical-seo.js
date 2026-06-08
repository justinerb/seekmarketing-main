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

const technicalSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  const faqs = [
    {
      question: "What is a technical SEO agency?",
      answer: "A technical SEO agency focuses on fixing the behind‑the‑scenes parts of your website that affect crawling, indexing, speed, structure and data. The goal is to make it easier for search engines to understand your site so your content can rank.",
    },
    {
      question: "What is included in technical SEO?",
      answer: `Technical SEO normally covers site speed, mobile friendliness, crawlability, indexation, XML sitemaps, robots.txt, structured data, internal linking, redirects and <a href="https://developers.google.com/search/docs/appearance/core-web-vitals">Core Web Vitals</a>. It’s everything that helps search engines access and process your pages properly before ranking happens.`,
    },
    {
      question: "What is good technical SEO?",
      answer: "Good technical SEO is clean, fast and stable. Pages load quickly, there are no major crawl errors, content isn’t duplicated, structured data is valid, and changes are monitored. It makes future SEO work easier instead of creating new problems.",
    },
    {
      question: "Is technical SEO part of off-page SEO? ",
      answer: "No. Technical SEO is mostly on‑site — it’s about how your site is built and delivered. Off‑page SEO covers links, digital PR, mentions and authority signals. Both matter, but they’re different parts of the overall SEO strategy.",
    },
    {
      question: "How Can I Find Technical SEO Errors?",
      answer: "You can scan your site with tools like Google Search Console or crawlers to spot broken links, slow pages and indexing issues. A full technical audit goes deeper — log files, schema checks, mobile tests — and shows you what to fix first for the biggest impact.",
    },
  ];

  const challengesSection = (
    <>
      <p className="text-left">
        Technical SEO focuses on improving the technical foundation of your website so 
        search engines can easily access, understand, and rank your content.
      </p>
      <p className="text-left">
         It involves optimising site speed, mobile performance, security, structured data, 
         and crawlability. A well-structured website allows search engines like Google to 
         index pages efficiently and understand how they relate to each other. 
      </p>
      <p className="text-left">
         It also ensures users have a smooth experience with fast loading times and reliable 
         navigation. Without solid technical SEO, even great content may struggle to perform 
         well, making it a vital first step in any successful SEO strategy.
      </p>
    </>
  );
  const benefitsSection = (
    <>
      <p className="text-left">
        Most sites don’t struggle because of content — they struggle because search engines can’t 
        properly crawl, render or index what’s already there.
      </p>
      <p className="text-left">
        Slow pages, duplicate URLs, messy sitemaps and JavaScript issues all limit how much visibility 
        you can win. That’s where a technical SEO expert steps in.
      </p>
      <p className="text-left">
        Here’s how we work:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>We improve crawlability and indexation so high-value pages are found faster.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>We increase site speed and core web vitals to protect rankings.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>We clean site structure and sitemaps so growth is scalable.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>We create a stronger base for all your organic and paid campaigns.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-left">
        Our technical SEO services fix the bottlenecks so every channel, including 
        paid search and Bing ads, can perform better.
      </p>
      <div className="w-full flex justify-center">
        <Link to={"/contact/"} target="_self" className="w-fit">
          <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Schedule a Consultation
          </button>
        </Link>
      </div>
    </>
  );
  const ApproachSectionCards = [
    {
      cardNumber: "1",
      cardTitle: "Full Website Audit ",
      content:
        "We scan your whole site, check speed and indexing, and spot the issues that stop Google from reading your pages.",
    },
    {
      cardNumber: "2",
      cardTitle: "Custom Strategy",
      content:
        "We turn what we find into a clear plan that fits your goals, CMS and how fast your team can ship changes.",
    },
    {
      cardNumber: "3",
      cardTitle: "Technical SEO Upgrades ",
      content:
        "We fix crawl problems, sitemaps, redirects, schema and core web vitals so the site runs smoothly for search engines.",
    },
    {
      cardNumber: "4",
      cardTitle: "Search-Focused Content ",
      content:
        "We improve key pages so they match what people search for and link pages together to help rankings.",
    },
    {
      cardNumber: "5",
      cardTitle: "On-Going Optimisation ",
      content:
        "We track results, tidy up new pages and keep making small fixes so your site stays healthy over time.",
    },
  ];
  const ApproachSectionCTACard = {
    content: "Get your website running at full strength. Book a technical SEO audit today and start turning hidden site issues into measurable performance gains.",
    ctaText: "We Know You Have Questions - Ask Us Here",
  };
  const ExploreMoreSectionCards = [
    {
      title: "Improving Website Speed ",
      content:
        "We optimise page load by compressing assets, removing unused scripts, enabling caching and improving server response times. We also monitor Core Web Vitals so your site stays fast for users and for Google, even on slower mobile connections.",
      classStyle: "sticky top-0 1024:static",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Fixing Crawl Errors ",
      content:
        "We find 404s, redirect loops, blocked pages and parameter issues that waste crawl budgets. We fix internal links, improve redirects and update sitemaps so search engines can reach every important page without hitting dead ends.",
      classStyle: "sticky top-0 1024:static",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Technical SEO Audit ",
      content:
        "We run a full audit of site health, speed, indexation, internal linking and duplication. Then we deliver a prioritised list of fixes your dev and content teams can action without breaking existing pages or designs.",
      classStyle: "sticky top-0 1024:static",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Mobile Optimisation ",
      content:
        "We make your site work perfectly on phones and tablets by fixing layout shifts, font sizes, tap targets and image scaling. We test key templates on real devices so mobile users get a smooth experience that search engines reward.",
      classStyle: "sticky top-0 1024:static",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "Structured Data and Schema ",
      content:
        `We add and validate <a href="https://www.forbes.com/councils/theyec/2018/11/14/seo-secret-making-schema-markup-work-for-you/">schema markup</a> so Google can better understand your pages, services, products and FAQs. This helps you become eligible for rich results, improves relevance signals and makes your listings more noticeable in search.`,
      classStyle: "sticky top-0 1024:static",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Goal-Focused Strategies ",
      content:
        "We connect technical fixes to business goals — rankings, leads, sales or visibility in a new market. We track results, report in plain English and keep refining the plan so technical SEO keeps supporting growth.",
      classStyle: "sticky top-0 1024:static",
      imageSrc: "SEO-services-2.png",
    },
  ];
  const whyChooseSection = (
    <div className="flex flex-col gap-[30px] max-w-[844px]">
      <p className="text-_1626 text-white font-poppins">
        Seek Marketing Partners is an award-winning SEO agency trusted by teams that 
        need their websites to be fast, crawlable and future‑proof. We don’t guess — 
        we diagnose, prioritise and show you the business impact of every fix.
      </p>
      <p className="text-_1626 text-white font-poppins">
        Our technical SEO services are delivered by senior technical SEO experts who 
        understand CMS limits, security policies, analytics and multi‑site setups. We 
        collaborate closely with your developers to ensure every improvement aligns 
        with your website’s setup and performance goals.
      </p>
      <p className="text-_1626 text-white font-poppins">
        If you want a partner that can spot issues, explain them in plain English and 
        get them fixed without breaking your site, we’re the team to call.
      </p>
    </div>
  );
  const ReadyToBoostContent = (
    <>
      <p className="text-_1626 text-white font-poppins font-medium">
        Ready to stop losing traffic to slow pages, crawl errors and broken sitemaps? 
        Book a consultation with one of our technical SEO specialists and we’ll walk 
        you through the fixes that will move the needle first. 
      </p>
      <p className="text-_1626 text-white font-poppins font-medium">
        Clear actions, realistic timelines, and reporting your leadership will actually 
        be read.
      </p>
      <Link to="/contact" className="flex justify-center">
        <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
          Get an SEO consultation
        </button>
      </Link>
    </>
  );

  return (
    <Layout>
      <HeroSection
        Header="Boost Your Site Performance with Technical SEO Services"
        Content="Seek Marketing Partners is an award-winning SEO agency delivering expert technical SEO services that fix what’s slowing your site down. We audit, prioritise and optimise your code, structure and speed so search engines can crawl, index and rank you properly."
        CTA={{ Text: "Schedule a Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What is Technical SEO?"}
        htmlContent={challengesSection}
        Image="web-dev-perfopt.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Why is Technical SEO Important?"}
        htmlContent={benefitsSection}
        Image="technicalSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Proven Approach to Technical SEO"}
        subHeader={[
          "Technical SEO only works when it’s structured. We fix what’s broken first, stabilise the site, then roll out improvements in the right order so results keep compounding.",
          "Here’s how we do it:"
        ]}
        Cards={ApproachSectionCards}
        CTACard={ApproachSectionCTACard}
      />
      <ExploreMoreSection
        Header={"What’s Included in Our Technical SEO Services"}
        subHeader={
          "Our technical SEO services cover the foundations your site can’t skip — speed, crawlability, structured data, mobile, and ongoing audits."
        }
        Cards={ExploreMoreSectionCards}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Technical SEO Agency?"}
        Content={whyChooseSection}
      />
      <ReadyToBoost
        Header={"Ready to Fix What’s Holding Your Site Back?"}
        Content={ReadyToBoostContent}
        ImageBank={images}
        Image={"white-label-placeholder.webp"}
      />
      <Faqs faqData={faqs} faqTitle={"Frequently Asked Questions"} />
    </Layout>
  );
};

export default technicalSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "technical-seo" }) {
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
