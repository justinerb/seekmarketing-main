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

const ecommerceSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  const faqs = [
    {
      question: "What are ecommerce SEO services?",
      answer: "Ecommerce SEO services involve optimising online stores to improve visibility in organic search results, attract high-intent traffic, and boost sales.",
    },
    {
      question: "How long does ecommerce SEO take? ",
      answer: "Most clients see measurable results in 3–6 months, with long-term ROI compounding as we refine and expand your SEO strategy.",
    },
    {
      question: "Which ecommerce platforms do you work with? ",
      answer: "Or ecommerce SEO specialists have experience with Shopify, Magento, WooCommerce, BigCommerce, and custom CMS builds.",
    },
    {
      question: "Do ecommerce SEO services actually increase sales?",
      answer: "Yes—when done right. Our ecommerce SEO combines rankings, UX, and CRO to convert traffic into paying customers.",
    },
    {
      question: "How much do ecommerce SEO services cost?",
      answer: "Pricing depends on the scale of your store, product count, and goals. We offer clear, tailored proposals based on your growth targets.",
    },
    {
      question: "Do you offer SEO for B2B ecommerce?",
      answer: "Yes. We work with manufacturers, wholesalers, and distributors to create SEO strategies tailored to longer sales cycles and technical products.",
    },
  ];

  const challengesSection = (
    <>
      <p className="text-left">
        In a crowded marketplace, visibility alone isn't enough to make an impact.
        Without a strategic SEO plan, your ecommerce store might be:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Ranking for the wrong keywords—or not at all</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Losing traffic due to slow page loads or poor UX</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Missing out on local and mobile search intent</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Overloaded with duplicate content and crawl errors</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Attracting visitors who bounce before buying</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-left">
        Our ecommerce SEO services fix these issues at the root. We combine technical
        precision, smart content, and user experience improvements to drive real
        revenue—not just traffic.
      </p>
      <p className="text-left">
        We’ve helped ecommerce brands cut their bounce rate by up to 35%, improve page
        speed scores by over 50%, and double their year-over-year revenue through search.
        Whether you're looking to reduce ad spend or scale efficiently, we’ve got you
        covered.
      </p>
    </>
  );
  const benefitsSection = (
    <>
      <p className="text-left">
        Investing in ecommerce SEO services delivers long-term, measurable growth for your
        online store. Unlike paid ads that stop when your budget runs dry, SEO builds lasting
        visibility and credibility in search results—bringing in qualified, ready-to-buy
        customers 24/7. Effective ecommerce SEO helps your products appear in front of the
        right audience, increases organic traffic, and reduces customer acquisition costs over
        time. It also enhances user experience through faster load times, mobile optimisation,
        and improved navigation—turning more visitors into buyers. With optimised product
        descriptions, structured data, and category hierarchies, your site becomes easier for
        both users and search engines to understand. Ultimately, ecommerce SEO strengthens your
        brand authority, boosts conversion rates, and drives consistent revenue growth while
        setting a solid foundation for sustainable online success.
      </p>
    </>
  );
  const ApproachSectionCards = [
    {
      cardNumber: "1",
      cardTitle: "Technical Audit & Crawl Optimisation",
      content:
        "We identify and fix issues with site speed, crawlability, indexing, schema, and mobile UX to eliminate ranking blockers and strengthen your technical foundation.",
    },
    {
      cardNumber: "2",
      cardTitle: "Keyword Research & Product Mapping",
      content:
        "We conduct in-depth keyword research to map high-intent search terms to your core products and categories, ensuring your site structure matches real user behaviour.",
    },
    {
      cardNumber: "3",
      cardTitle: "Content Optimisation for Product & Category Pages",
      content:
        "Our team writes and optimises engaging, SEO-friendly content to boost organic visibility while making your product and category pages persuasive and conversion-focused.",
    },
    {
      cardNumber: "4",
      cardTitle: "CRO-Focused On-Page SEO",
      content:
        "We combine SEO with <a href='https://seekmarketingpartners.com/services/conversion-rate-optimisation-services/'>conversion rate optimisation (CRO)</a>—testing CTAs, refining layouts, and improving on-page UX so your ecommerce store not only ranks but sells.",
    },
    {
      cardNumber: "5",
      cardTitle: "Platform-Specific Optimisation",
      content:
        "Whether you’re using Shopify, WooCommerce, Magento, or BigCommerce, our experts tailor strategies to fit your CMS. Our ecommerce SEO services are built to work with your platform’s unique structure, plugins, and capabilities for seamless, scalable growth.",
    },
  ];
  const ApproachSectionCTACard = {
    header: "Smart Marketing That Drives Real Results",
    content: "From SEO to social media, we create strategies that move the needle — boosting visibility, leads, and ROI.",
    ctaText: "Ready to grow faster? Let’s talk.",
  };
  const ExploreMoreSectionCards = [
    {
      title: "Ecommerce Technical SEO",
      content:
        "We identify and resolve ecommerce-specific technical issues including crawl efficiency, indexation, site speed, structured data, and complex URL structures that limit organic visibility and scalable growth.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Ecommerce SEO Content",
      content:
        "We plan, create, and optimise ecommerce content that supports category growth, product discovery, and buyer intent - avoiding duplication while strengthening topical relevance across large product inventories.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Product Page Optimisation",
      content:
        "We optimise product pages for search visibility and conversion by improving content relevance, metadata, internal linking, structured data, and on-page UX aligned with how customers search and buy.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Category Page Optimisation",
      content:
        "We optimise category pages to rank for high-intent commercial keywords through improved structure, internal linking, and search-led content that strengthens topical authority and supports conversions.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Ecommerce Website Migrations",
      content:
        "We protect organic performance during website migrations through detailed planning, URL mapping, technical validation, and post-launch monitoring - minimising traffic loss during replatforming or domain changes.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Digital PR & Link Building",
      content:
        "We build authority to priority ecommerce pages through relevant, editorial digital PR and link acquisition - strengthening rankings while supporting brand visibility and long-term organic growth.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "SEO Analytics & Reporting",
      content:
        "We track ecommerce SEO performance using clear, revenue-focused reporting that connects rankings and traffic to commercial outcomes - supporting informed decisions, prioritisation, and continuous optimisation.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Platform-Aware Ecommerce SEO",
      content:
        "We tailor ecommerce SEO strategies around your platform’s capabilities and limitations - whether Shopify, WooCommerce, Magento, or BigCommerce - ensuring technical alignment, scalability, and sustainable organic growth.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    /* {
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
        "Effectively target your local audience by optimising your online presence to attract more foot traffic to your physical store and boost your reputation in your area. Here ,we focus on local keywords and local citations to ensure your business stands out in local search results.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../local-seo",
      imageSrc: "SEO-services-1.png",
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
        "Reach international audiences with multilingual and market-specific strategies that help your brand perform across borders. From <a href='https://www.semrush.com/blog/hreflang-attribute-101/'>hreflang</a> implementation to culturally relevant content localisation, we tailor every aspect of your SEO for international success.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../global-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "On-Page SEO",
      content:
        "Optimise individual web pages to rank higher and drive more relevant traffic. Our on-page SEO services include keyword research and optimisation of written copy and metadata, helping to ensure a user-friendly website structure to enhance search engine visibility.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../on-page-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "Off-Page SEO",
      content:
        "Boost your website’s authority and reputation through external optimisation techniques. We utilise link building, social media marketing, influencer outreach, and more to create a robust online presence and improve your search engine rankings.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../off-page-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Content Writing",
      content:
        "Fuel your SEO strategy with expertly crafted, search-optimised content. From blogs to landing pages, our team ensures every word works toward higher rankings and stronger engagement.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../../content-marketing-services",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "White Label SEO Services",
      content:
        "Our white label SEO services let agencies deliver expert optimisation under their own brand. We handle strategy, content, and reporting, helping you scale results for clients without the workload or extra hires.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../../white-label-digital-marketing",
      imageSrc: "SEO-services-2.png",
    }, */
  ];
  const whyChooseSection = (
    <div className="flex flex-col gap-[30px] max-w-[844px]">
      <p className="text-_1626 text-white font-poppins">
        Most agencies promise rankings. We deliver revenue.
      </p>
      <p className="text-_1626 text-white font-poppins">
        Here’s why mid-size and enterprise ecommerce brands partner with us:
      </p>
      <div className="md:pl-[30px] text-white">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td>Built for E-commerce: From site architecture to product copy, we know what drives online sales.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td>Analytics-Led: We don’t guess—we measure, forecast, and optimise based on real data.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td>Conversion-First Thinking: Traffic is great. But we focus on what turns clicks into revenue.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td>Scalable Systems: Our strategies grow with your product range and market.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td>Transparent Reporting: You’ll always know what we’re doing and what it’s delivering.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-_1626 text-white font-poppins">
        We work like an extension of your in-house team—only faster, sharper,
        and laser-focused on growth. If you're searching for an SEO agency for
        ecommerce that gets results, look no further.
      </p>
      <Link to="/contact" className="flex justify-center">
        <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
          Get an Ecommerce SEO Audit
        </button>
      </Link>
    </div>
  );
  const ReadyToBoostContent = (
    <>
      <p className="text-_1626 text-white font-poppins font-medium">
        Boost your online store’s visibility, conversions, and revenue with Seek
        Marketing Partners’ ecommerce SEO services in the UK. From optimised product
        listings to enterprise-level strategies, our ecommerce SEO experts help your
        business rank higher, attract more qualified traffic, and turn visitors into
        loyal customers through data-driven, results-focused optimisation.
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
        //Header="Expert Ecommerce SEO Services: Grow Your Online Sales"
        Header="Maximise Online Visibility with Our Ecommerce SEO Services"
        //Content="Struggling to turn website traffic into real revenue? At Seek Marketing Partners, we specialise in ecommerce SEO services in the UK that help online retailers increase visibility, boost sales, and scale sustainably. Our team of SEO experts combines data-driven strategies with deep ecommerce knowledge to deliver measurable growth. From technical SEO and product optimisation to CRO and beyond, we ensure your store ranks higher, attracts qualified buyers, and becomes your most profitable sales channel."
        Content="Struggling to turn website traffic into real revenue? At Seek Marketing Partners, we specialise in ecommerce SEO services that help online retailers increase visibility, boost sales, and scale sustainably. Our team of SEO experts combines data-driven strategies with deep ecommerce knowledge to deliver measurable growth. From technical SEO and product optimisation to CRO and beyond, we ensure your store ranks higher, attracts qualified buyers, and becomes your most profitable sales channel."
        CTA={{ Text: "Get in Touch", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"The Challenges Ecommerce SEO Solves"}
        htmlContent={challengesSection}
        Image="ecommerce1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"The Benefits of Ecommerce SEO Services for Your Business"}
        htmlContent={benefitsSection}
        Image="ecommerce2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to Ecommerce SEO"}
        subHeader={[
          "At Seek Marketing Partners, our ecommerce SEO services are built on precision, performance, and personalisation. We don’t believe in one-size-fits-all SEO packages—every ecommerce business is unique, and so we craft tailored strategies that align with your goals, your platform, and your customers.",
          "Here’s how we deliver ecommerce SEO that converts:",
        ]}
        Cards={ApproachSectionCards}
        CTACard={ApproachSectionCTACard}
      />
      <ExploreMoreSection
        Header={"What’s Included in Our Ecommerce SEO Solutions"}
        subHeader={
          //"Our ecommerce SEO services in the UK integrate with a full digital ecosystem. Explore our complete SEO service offering below:"
          "Our ecommerce SEO services focus on the areas that directly impact visibility, revenue, and scalability. Every engagement is tailored, but these are the core components most ecommerce SEO strategies include."
        }
        Cards={ExploreMoreSectionCards}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Seek Marketing Partners?"}
        Content={whyChooseSection}
      />
      <ReadyToBoost
        Header={"Ready to Boost Your Ecommerce Sales?"}
        Content={ReadyToBoostContent}
        ImageBank={images}
        Image={"ecommerce3.webp"}
      />
      <Faqs faqData={faqs} faqTitle={"Frequently Asked Questions"} />
    </Layout>
  );
};

export default ecommerceSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "ecommerce-seo" }) {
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
