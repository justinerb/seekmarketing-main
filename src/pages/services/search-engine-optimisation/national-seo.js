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

const nationalSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  const faqs = [
    {
      question: "What is national SEO?",
      answer: "National SEO focuses on improving your site’s visibility across an entire country, rather than just local areas. It’s ideal for businesses that either already have, or wish to target a national audience.",
    },
    {
      question: "Who needs national SEO in the UK?",
      answer: "Companies with products or services that serve customers across multiple regions or nationwide—e.g., ecommerce sites, franchises, or B2B firms.",
    },
    {
      question: "Do you only offer national SEO in the UK?",
      answer: "No. While we work with many UK businesses, our national SEO services are not limited by borders. We also support international clients who want to target customers across the UK, US, and other English-speaking markets. Our approach adapts to your audience, location, and growth goals.",
    },
    {
      question: "What makes national SEO services different from local SEO?",
      answer: "Local SEO targets specific geographic areas, while national SEO targets broader, non-location-specific keywords and requires content and technical strategies that are more scalable.",
    },
    {
      question: "How long do your national SEO services take to show results?",
      answer: "Most clients see measurable gains within 3–6 months. However, ROI increases significantly over time with consistent optimisation.",
    },
    {
      question: "What’s the cost of national SEO services?",
      answer: "Pricing depends on scope, site size, competition, and goals. At SMP, we offer transparent pricing tailored to your business needs.",
    },
  ];

  const challengesSection = (
    <>
      <p className="text-left">
        Scaling your brand beyond local boundaries introduces a whole new set of challenges.
        Without the right national SEO strategy, you may face issues like:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Inconsistent visibility across regions</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Traffic that doesn’t convert due to misaligned search intent</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Keyword cannibalisation between service areas or pages</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Disjointed content strategies and fragmented brand messaging</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Competitors outranking you despite lower-quality offerings</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-left">
        If your current strategy isn’t yielding scalable results, you’re not alone.
        Many businesses hit a ceiling when expanding without the right SEO partner.
        Seek Marketing Partners helps you break through that barrier, with national
        SEO services designed to scale.
      </p>
    </>
  );
  const benefitsSection = (
    <>
      <p className="text-left">
        National SEO is important because it enables businesses to expand beyond their
        local market and compete on a broader scale. If you want to reach customers
        across the country, you need more than local optimisation. A strong national
        strategy:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Improves visibility for high-volume, competitive keywords searched nationwide.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Aligns your website structure, content, and technical SEO with national search intent.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Builds authority and trust with quality backlinks and consistent optimisation.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Helps you compete with established brands in multiple regions.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Delivers steady organic traffic, qualified leads, and sales across the country.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-left">
        Without national SEO, competitors can dominate the search results and capture the
        market share you’re aiming for. However, national SEO done right turns your website
        into a driver of growth, and positions your brand as a recognised leader nationwide.
      </p>
      <div className="w-full flex justify-center">
        <Link to={"/contact/"} target="_self" className="w-fit">
          <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get Started Touch
          </button>
        </Link>
      </div>
    </>
  );
  const ApproachSectionCards = [
    {
      cardNumber: "1",
      cardTitle: "Strategic National SEO Audit",
      content:
        "We review your site’s technical health, rankings, and content performance to uncover visibility gaps and prioritise fixes that deliver the biggest impact.",
    },
    {
      cardNumber: "2",
      cardTitle: "Keyword Strategy",
      content:
        "We identify high-traffic, high-converting non-geo-specific keywords that align with your audience, search intent, and commercial objectives.",
    },
    {
      cardNumber: "3",
      cardTitle: "Content Development and Optimisation",
      content:
        "We develop and refine content, including everything from your homepage and pillar content to product landing pages, priming them to rank nationally and convert visitors into customers.",
    },
    {
      cardNumber: "4",
      cardTitle: "Technical SEO and Site Structure",
      content:
        "We optimise your site architecture, metadata, speed, and UX/UI elements to support scalability, crawlability, and a smooth user experience.",
    },
    {
      cardNumber: "5",
      cardTitle: "Authority Building and Ongoing Optimisation",
      content:
        "Backlinks are essential for earning national rankings. We launch ethical, white-hat link-building campaigns—including digital PR and outreach—to build domain authority and trustworthiness at scale.",
    },
  ];
  const ApproachSectionCTACard = {
    header: "Ready to expand your visibility nationwide? Let’s talk about your national SEO strategy.",
    ctaText: "We Know You Have Questions - Ask Us Here",
  };
  const ExploreMoreSectionCards = [
    {
      title: "National Keyword Coverage",
      content:
        "We focus on broad, non-location-specific keywords that reflect national search demand, helping your website compete for high-volume terms and attract qualified traffic from users across the UK.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Site Architecture for National Rankings",
      content:
        "National SEO requires clear structure at scale. We ensure your site architecture supports discoverability, internal linking, and topical relevance across multiple services, categories, or product areas.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../on-page-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Content for a Nationwide Audience",
      content:
        "We develop and optimise content designed to appeal to users across regions, ensuring pages answer common questions, support commercial intent, and perform consistently in national search results.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../global-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Technical Foundations",
      content:
        "A strong technical foundation supports national visibility. We focus on crawlability, indexation, performance, mobile usability, and structured data to help search engines interpret and rank your site reliably.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../technical-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "Authority & Trust Signals",
      content:
        "Competing nationally requires authority. We strengthen trust signals through relevant backlinks, brand mentions, and digital PR, helping your website earn credibility in competitive national search landscapes.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../off-page-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "National Performance Insights",
      content:
        "We assess national SEO performance through rankings, visibility trends, and organic traffic data, giving clear insight into how your website performs across broad, competitive search terms.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../managed-seo",
      imageSrc: "SEO-services-2.png",
    },
    /* {
      title: "Content Writing",
      content:
        "Build authority with well-researched, keyword-led content. Our writers create blogs, web pages, and guides that attract traffic, engage readers, and support higher search rankings.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../../content-marketing-services",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "AI SEO",
      content:
        "Use artificial intelligence to power your SEO strategy. AI-driven insights uncover keyword opportunities, analyse behaviour, and automate optimisation to help your site perform smarter and faster.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "#",
      imageSrc: "SEO-services-2.png",
    }, */
  ];
  const whyChooseSection = (
    <div className="flex flex-col gap-[30px] max-w-[844px]">
      <p className="text-_1626 text-white font-poppins">
        There are plenty of SEO agencies out there, but very few combine analytics, 
        content expertise, and national strategy the way we do. Our focus is on 
        helping ambitious brands achieve measurable growth across the country with 
        a process that is both data-driven and performance-led.
      </p>
      <p className="text-_1626 text-white font-poppins">
        Analytics sit at the core of everything. We measure, model, and refine based 
        on real data rather than guesswork. Alongside this, our content specialists 
        create copy that not only reads well but also ranks. Every page, post, and 
        landing page is built with performance in mind.
      </p>
      <p className="text-_1626 text-white font-poppins">
        You also get full transparency with clear reporting, regular check-ins, and no jargon.
      </p>
      <p className="text-_1626 text-white font-poppins">
        If you are looking for a national SEO agency that understands scale and 
        enterprise growth, you are in the right place.
      </p>
      <Link
        to="/contact"
        target="_self"
        className="w-fit mx-auto flex justify-center font-farnham-text bg-seekred !no-underline text-_1626 1024:text-_1826 !text-white py-3 px-20 1024:mt-14 rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform"
      >
        Request a National SEO Proposal
      </Link>
    </div>
  );
  const ReadyToBoostContent = (
    <>
      <p className="text-_1626 text-white font-poppins font-medium">
        If you’re serious about dominating national search results, it’s time to partner 
        with a team that knows how to scale. Seek Marketing Partners brings strategy, 
        creativity, and performance together to build SEO campaigns that win across 
        every region.
      </p>
      <p className="text-_1626 text-white font-poppins font-medium">
        With the best national SEO agency on your side, you can get ready for visibility 
        and business on a nationwide scale, so get in touch with us today to get the 
        ball rolling!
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
        Header="Dominate Search with Our National SEO Services"
        Content="Want to reach customers across the country? Our national SEO services help businesses grow visibility beyond local markets. With tailored strategy, technical improvements, and content built to convert, Seek Marketing Partners drives higher rankings, qualified traffic, and measurable results nationwide—no shortcuts, just sustainable growth that supports your goals."
        CTA={{ Text: "Get in Touch", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"The Problems National SEO Solves"}
        htmlContent={challengesSection}
        Image="nationalSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Why is National SEO Important?"}
        htmlContent={benefitsSection}
        Image="nationalSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to National SEO"}
        subHeader={[
          "At Seek Marketing Partners, we understand that national SEO isn’t just “local SEO on a bigger map.” As a national SEO agency, we utilize a refined process tailored to help you compete for high-volume, high-value keywords nationwide, while supporting both your brand authority and bottom line.",
          "Here’s how we do it:"
        ]}
        Cards={ApproachSectionCards}
        CTACard={ApproachSectionCTACard}
      />
      <ExploreMoreSection
        Header={"Our National SEO Solutions: What’s Included"}
        subHeader={
          "National SEO focuses on building visibility across the UK, rather than targeting individual locations. Our SEO services cover the core areas required to compete for high-volume, non-geo search terms at scale."
        }
        Cards={ExploreMoreSectionCards}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Seek Marketing Partners?"}
        Content={whyChooseSection}
      />
      <ReadyToBoost
        Header={"Ready to Grow Nationwide? Let’s talk."}
        Content={ReadyToBoostContent}
        ImageBank={images}
        Image={"nationalSEO3.webp"}
      />
      <Faqs faqData={faqs} faqTitle={"Frequently Asked Questions"} />
    </Layout>
  );
};

export default nationalSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "national-seo" }) {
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
