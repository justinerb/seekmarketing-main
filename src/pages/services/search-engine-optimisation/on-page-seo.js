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

const onPageSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  const faqs = [
    {
      question: "What is on-page SEO?",
      answer: "On-page SEO involves optimising individual web pages to improve their search engine rankings and drive more organic traffic. This includes optimising page content, HTML source code, meta tags, images, and internal linking to ensure that each page is search engine-friendly and relevant to the target audience.",
    },
    {
      question: "Who needs an on-page SEO service?",
      answer: "Any business or website that wants to improve its visibility on search engines can benefit from on-site SEO services. This includes e-commerce sites, healthcare providers, real estate agencies, financial institutions, educational platforms, travel and hospitality businesses, law firms, technology companies, automotive services, food and beverage businesses, retail shops, gyms and fitness centres, and beauty and wellness businesses.",
    },
    {
      question: "Does on-page SEO work?",
      answer: "Yes, on-page SEO is highly effective in improving search engine rankings, increasing website traffic, and enhancing user experience. By optimising various elements of your web pages, these services help search engines understand your content better and match it with relevant search queries, leading to better visibility and higher traffic.",
    },
    {
      question: "Is on-page SEO worth it?",
      answer: "Absolutely. Investing in on-page SEO can significantly enhance your online presence, attract more organic traffic, and ultimately lead to increased conversions and revenue. The improvements made to your website’s SEO will continue to benefit your business over the long term, making it a worthwhile investment.",
    },
    {
      question: "How much do on-page SEO services cost?",
      answer: "The cost of on-page SEO services can vary depending on the scope of the project, the size of your website, and the specific services you require. Prices can range from a few hundred to several thousand pounds per month. It’s best to consult with an on-page SEO agency to get a tailored quote based on your specific needs and goals.",
    },
  ];

  const challengesSection = (
    <>
      <p className="text-left">
        Even high-quality websites can underperform in search if their on-page
        foundations are weak. Without a well-optimised structure, you may be:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Ranking for the wrong keywords—or none at all</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Getting traffic that bounces without converting</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Missing out on clicks due to poor meta titles and descriptions</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Failing to support internal linking or site structure</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Suffering from slow page speed and mobile issues</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-left">
        Sound familiar? These are the technical and content issues that hold
        back strong brands. Our on-page SEO services solve them—permanently.
      </p>
    </>
  );
  const benefitsSection = (
    <>
      <p className="text-left">
        Why does on-page SEO matter? Because it's the difference between showing
        up and standing out. With good on-page SEO, you’ll get:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Higher Search Rankings: Targeted, optimised content ranks faster and higher.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Improved User Experience: Better layouts, faster loads, and structured content lead to more engagement.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Better Conversion Rates: Every optimised page increases the likelihood of a conversion.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Stronger Brand Authority: Well-written, relevant content positions you as the expert in your niche.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Future-Proof Performance: Structured SEO helps you adapt quickly to algorithm changes.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-left">
        Want to maximise what you already have? On-page SEO is the most efficient
        way to do it. Our on-site SEO services ensure your content, structure, and
        performance work together to drive growth.
      </p>
      <div className="w-full flex justify-center">
        <Link to={"/contact/"} target="_self" className="w-fit">
          <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Speak to a Local SEO Specialist
          </button>
        </Link>
      </div>
    </>
  );
  const ApproachSectionCards = [
    {
      cardNumber: "1",
      cardTitle: "Research What Your Audience Actually Searches For",
      content:
        "Identify keywords that match user intent. Build pages around real queries, not guesses. Let data guide your content and structure every time.",
    },
    {
      cardNumber: "2",
      cardTitle: "Create a Clear and Search-Friendly Structure",
      content:
        "Use headings logically. Keep copy concise and purposeful. Include internal links, bullet points, and visuals that make content easy to scan and understand.",
    },
    {
      cardNumber: "3",
      cardTitle: "Optimise Technical SEO Elements",
      content:
        "Refine titles, meta descriptions, and URLs. Add schema markup where useful. Ensure images have descriptive alt text for both accessibility and search context.",
    },
    {
      cardNumber: "4",
      cardTitle: "Focus on User Experience",
      content:
        "Make pages fast, mobile-friendly, and easy to navigate. Remove friction points and distractions. Guide visitors naturally towards conversion without overcomplicating the journey.",
    },
    {
      cardNumber: "5",
      cardTitle: "Review and Improve Continuously",
      content:
        "Check performance metrics regularly. Update outdated content. Re-optimise underperforming pages. Keep your site fresh, relevant, and aligned with user behaviour trends",
    },
  ];
  const ApproachSectionCTACard = {
    header: "Get in touch today and let’s optimise your website for performance, rankings, and real business results.",
    ctaText: "We Know You Have Questions - Ask Us Here",
  };
  const ExploreMoreSectionCards = [
    {
      title: "Organic SEO",
      content:
        "Achieve long-term visibility through strategic keyword targeting, in-depth audits, and quality content. We help your website rank naturally, build authority, and stay competitive without depending on paid advertising or short-term tactics.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Local SEO",
      content:
        "Reach nearby customers by optimising for local searches and map results. We refine your local listings, citations, and keywords to attract genuine foot traffic and boost community visibility.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../local-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Off-Page SEO",
      content:
        "Enhance your domain authority with strategic outreach, backlinks, and digital PR. We strengthen your brand’s credibility and influence across the web to improve rankings and reputation.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../off-page-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Ecommerce SEO",
      content:
        "Increase product visibility and sales with targeted optimisation. We fine-tune product pages, categories, and site architecture to attract high-intent shoppers and maximise online revenue growth.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../ecommerce-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "National SEO",
      content:
        "Build nationwide visibility with a structured SEO strategy. We optimise your content and authority signals to improve rankings, traffic, and brand consistency across your country's major markets.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../national-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Global SEO",
      content:
        "Grow internationally with multi-regional SEO strategies. We optimise your website for global audiences, ensuring high rankings across multiple countries and search engines.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../global-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Outsource SEO Services",
      content:
        "Let our specialists handle every detail. From technical audits and keyword strategy to content and outreach, we deliver measurable growth while you focus on running your business.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../../search-engine-optimisation",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "Technical SEO",
      content:
        "Perfect your website’s foundation with technical optimisation. We improve site speed, structure, indexing, and crawlability to help search engines easily find, understand, and rank your content.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../technical-seo",
      imageSrc: "SEO-services-2.png",
    },
  ];
  const whyChooseSection = (
    <div className="flex flex-col gap-[30px] max-w-[844px]">
      <p className="text-_1626 text-white font-poppins">
        SEO is more than rankings—it’s the key to sustainable business growth. 
        At Seek Marketing Partners, we combine technical expertise, creative 
        content, and data-driven insights to deliver search engine optimisation 
        that drives measurable results. From local to global, our tailored strategies, 
        including expert on-page SEO services, are designed to align with your 
        unique goals and market.
      </p>
      <p className="text-_1626 text-white font-poppins">
        Don’t let competitors outrank you. With us, you’re optimising for success—not 
        just search engines. As a trusted provider of on-page SEO solutions in the UK, 
        we fine-tune every element of your website to boost visibility, engagement, 
        and conversions.
      </p>
      <p className="text-_1626 text-white font-poppins">
        Let’s unlock your online potential and elevate your brand where it matters most.
      </p>
    </div>
  );
  const ReadyToBoostContent = (
    <>
      <p className="text-_1626 text-white font-poppins font-medium">
        Contact our team to boost your online visibility with expert on-page SEO. We 
        refine your content, structure, and technical setup to improve rankings, 
        attract quality visitors, and increase conversions. 
      </p>
      <p className="text-_1626 text-white font-poppins font-medium">
        Every change is focused on performance, clarity, and measurable growth. 
        Your website should drive results, and we’ll make sure it does.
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
        Header="On-Page SEO Services: Drive More Sales From Search"
        Content="Boost your rankings and turn traffic into results with Seek Marketing Partners. Our expert on-page SEO services optimise content, metadata, and site structure to maximise visibility and performance. Strengthen your SEO foundation—partner with our data-driven on-page SEO agency today."
        CTA={{ Text: "Get in Touch", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"The Problems On-Page SEO Solves"}
        htmlContent={challengesSection}
        Image="onPageSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Benefits of On-Page SEO"}
        htmlContent={benefitsSection}
        Image="onPageSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to On-page SEO"}
        subHeader={[
          "Our approach to on-page SEO is practical, data-led, and focused on performance. We refine every element of your site to improve rankings, engagement, and conversions.",
          "Here’s how we do it:",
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
        Header={"Ready to See What Strategic SEO Can Really Do?"}
        Content={whyChooseSection}
      />
      <ReadyToBoost
        Header={"Ready to Transform Your Business?"}
        Content={ReadyToBoostContent}
        ImageBank={images}
        Image={"onPageSEO3.webp"}
      />
      <Faqs faqData={faqs} faqTitle={"Frequently Asked Questions"} />
    </Layout>
  );
};

export default onPageSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "on-page-seo" }) {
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
