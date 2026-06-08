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

const localSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  const faqs = [
    {
      question: "What Are Local SEO Services?",
      answer:
        "Local SEO services focus on improving a business’s visibility within a specific geographic area. They optimise your online presence so local customers easily find you in search results.",
    },
    {
      question: "How Can Local SEO Services Help Businesses?",
      answer:
        "Local SEO helps businesses increase visibility in area-specific searches, attract nearby customers, and drive in-store visits. It boosts local awareness, enhances engagement, and strengthens credibility with audiences searching for your products or services locally.",
    },
    {
      question: "Do Local SEO Services Work?",
      answer:
        "Yes - in fact, they can be highly effective when implemented strategically. Local SEO can increase rankings, website traffic, and conversions by targeting searchers within your service area, ensuring higher visibility and measurable long-term growth.",
    },
    {
      question: "Okay, but are Local SEO Services Worth It?",
      answer:
        "Absolutely. For businesses serving specific areas, local SEO delivers strong ROI by improving rankings, increasing qualified leads, and boosting overall visibility in map listings, search engines, and local directories.",
    },
    {
      question: "How Much Do Local SEO Services Cost?",
      answer:
        "Pricing varies depending on goals, competition, and required services. Partnering with an experienced local SEO agency ensures your strategy fits your budget, targets high-value keywords, and delivers sustainable, measurable results.",
    },
  ];

  const challengesSection = (
    <>
      <p className="text-left">
        Over 83% of consumers now rely on Google to discover and evaluate local
        businesses—so if you’re invisible in local search or Google Maps, your
        competitors are winning that traffic and revenue.
      </p>
      <p className="text-left">
        Our Local SEO Services are designed to fix the issues that hold your
        business back from ranking and converting locally. We resolve common
        challenges such as missing visibility in Google’s Local Pack
        or organic results for the local keywords that matter to you, incomplete
        or underperforming Google Business Profiles, and inconsistent citations
        across directories.
      </p>
      <p className="text-left">
        We also optimise your website to include local relevance, service areas,
        and location signals that boost authority. Even if you already have a
        great reputation online, we align it with a structured SEO strategy that
        turns your good standing into measurable growth. Whether you’re a
        single-location shop or a growing multi-site brand, we help your
        business stand out where it matters most to you.
      </p>
    </>
  );
  const benefitsSection = (
    <>
      <p className="text-left">
        At Seek Marketing Partners, we believe local visibility isn’t just about
        ranking—it’s about connecting your business to real customers who are
        searching nearby. That’s why our local SEO services in the UK start with
        understanding your market data and uncovering why your site may be
        underperforming when it comes to current local visibility.
      </p>
      <p className="text-left">
        Through in-depth audits, geo-targeted keyword mapping, and local
        citation strategies, we strengthen your online footprint to deliver on a
        local scale. Every optimisation decision is backed by performance data,
        not guesswork - so you know why we’re making every move that we make,
        and how we came to it’s being the next step forward.
      </p>
      <p className="text-left">
        In addition, we continuously refine campaigns to align with algorithm
        shifts and evolving consumer behaviour. So, by choosing to work with us,
        you gain a partner committed to turning ‘what’s actually happening’ into
        more search traffic and genuine local demand.
      </p>
      <div className="w-full flex justify-center">
        <Link to={"/contact/"} target="_self" className="w-fit">
          <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get a SEO Consultation
          </button>
        </Link>
      </div>
    </>
  );
  const ApproachSectionCards = [
    {
      cardNumber: "1",
      cardTitle: "Boosting Your Local Visibility",
      content:
        "Increase local visibility through keyword optimisation, accurate listings, and targeted strategies that position your business higher in local searches.",
    },
    {
      cardNumber: "2",
      cardTitle: "Google Business Profile Optimisation",
      content:
        "We optimise and maintain your Google Business Profile with accurate info, visuals, and keywords to boost visibility and credibility locally.",
    },
    {
      cardNumber: "3",
      cardTitle: "Improve Your Online Presence",
      content:
        "Build trust with genuine customer reviews. We manage, encourage, and amplify feedback to strengthen your reputation and attract new leads.",
    },
    {
      cardNumber: "4",
      cardTitle: "Local Citation Management",
      content:
        "Audit, fix, and create accurate local citations to boost authority, credibility, and consistency across key online directories.",
    },
    {
      cardNumber: "5",
      cardTitle: "Local Content Creation",
      content:
        "We create locally focused, SEO-driven content that builds relevance, attracts backlinks, and strengthens your brand’s local search presence.",
    },
  ];
  const ApproachSectionCTACard = {
    header:
      "Get found where it matters most. Talk to our team today and start turning local searches into paying customers.",
    ctaText: "We Know You Have Questions - Ask Us Here",
  };
  const ExploreMoreSectionCards = [
    {
      title: "Increased Visibility in Local Search Results",
      content:
        "Local SEO helps your business appear prominently in local search results, including map listings and location-based queries, ensuring nearby customers can find you quickly when searching for relevant services.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "More Qualified Local Traffic",
      content:
        "Local search attracts users actively looking for solutions in their area. This results in higher-quality website visits from people with immediate intent, leading to stronger engagement and more meaningful enquiries.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Stronger Presence on Google Maps",
      content:
        "A visible presence in Google Maps puts your business in front of mobile and “near me” searches. This increases calls, direction requests, and visits from customers ready to take action locally.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Greater Trust and Local Credibility",
      content:
        "Consistent business information, strong local signals, and visible reviews help build trust with both search engines and potential customers, improving click-through rates and confidence in your brand.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Sustainable Growth Without Paid Advertising",
      content:
        "Local SEO builds long-term visibility that doesn’t disappear when ad spend stops. Over time, your rankings strengthen, delivering a steady stream of local leads without ongoing pay-per-click costs.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Competitive Advantage in Your Area",
      content:
        "Optimising for local intent allows your business to outrank nearby competitors who overlook local search, helping you capture demand and market share within your target region.",
      classStyle: "sticky top-0 1024:static",
      //buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    /* {
      title: "Organic SEO",
      content:
        "Grow long-term visibility with our organic SEO. We handle everything from keyword strategy and site audits to content and link building, helping your business rank naturally without paid ads.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "On-Page SEO",
      content:
        "Optimise every page to perform better in search. We refine your keywords, metadata, content, and site structure to improve visibility and attract qualified traffic.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../on-page-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "Off-Page SEO",
      content:
        "Strengthen your domain authority with strategic off-page SEO. Through link outreach, brand mentions, and online partnerships, we help your site gain trust and climb search rankings.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../off-page-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Ecommerce SEO",
      content:
        "Boost your online store’s visibility and sales with targeted eCommerce SEO. We optimise products, categories, and user experience to drive traffic that converts.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../ecommerce-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "National SEO",
      content:
        "Build brand presence across the UK with tailored national SEO. We focus on consistent visibility, authority, and keyword targeting to capture traffic in every key region.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../national-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Global SEO",
      content:
        "Reach international customers with market-specific SEO strategies. We adapt content, keywords, and technical elements to help your website perform worldwide.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../global-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Content Writing",
      content:
        "Power your SEO with content that ranks and engages. Our writers create blog posts, landing pages, and web copy designed to boost visibility and user connection.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../../content-marketing-services",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "SEO Consulting Services",
      content:
        "Our SEO consulting services deliver expert insight to refine your strategy, fix technical issues, and improve performance. We analyse data, find opportunities, and build clear, actionable plans that get real results",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "../seo-consulting",
      imageSrc: "SEO-services-2.png",
    }, */
  ];
  const whyChooseSection = (
    <div className="flex flex-col gap-[30px] max-w-[844px]">
      <p className="text-_1626 text-white font-poppins">
        Choosing the right local SEO partner means working with people who
        understand how your customers search—and what actually drives them to
        convert. Those people work at Seek Marketing Partners, and we use that
        knowledge to build strategies that blend content, data, and local
        signals to drive measurable results.
      </p>
      <div className="md:pl-[30px] text-white">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td>
                We’re Built for Results: We don’t waste time on vanity
                metrics—we focus on leads, foot traffic, and ROI.
              </td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td>
                We’re Transparent: You get regular reports and direct
                communication, not just a set of generic dashboards.
              </td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td>
                We’re Experienced: From single-location trades to multi-site
                chains, we know how to scale local SEO.
              </td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td>
                We’re Content-Driven: We don’t just build citations—we write,
                optimise, and rank content that converts.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-_1626 text-white font-poppins">
        Whether you’re out to dominate your postcode or expand regionally, we’re
        the local SEO partner that gets it done.
      </p>
    </div>
  );
  const ReadyToBoostContent = (
    <>
      <p className="text-_1626 text-white font-poppins font-medium">
        Seek Marketing Partners is the home of data-driven local SEO services, built to help you dominate your area. We start with a detailed
        SEO audit to uncover growth gaps, then execute a precise strategy combining geo-targeted keywords, on-page optimisation, and citation
        building. As your trusted local SEO agency, we track performance, adapt fast, and deliver measurable results.
      </p>
      <p className="text-_1626 text-white font-poppins font-medium">
        Ready to outshine competitors and own your local market? Click the link
        below…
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
        Header="Dominate Local Search with Expert Local SEO Services"
        Content="Struggling to rank locally or appear on Google Maps? Seek Marketing Partners delivers expert Local SEO services that position your business in front of the right people—right when they need you. From Google Business Profile optimisation to local content and citations, we help convert nearby searches into loyal customers."
        CTA={{ Text: "Get a Local SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What Local SEO Problems Do We Solve?"}
        htmlContent={challengesSection}
        Image="localSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Why Choose Seek Marketing Partners for Local SEO"}
        htmlContent={benefitsSection}
        Image="localSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Attract More Leads with Our Local SEO Services"}
        subHeader={[
          "Local search drives real, ready-to-convert customers to your business. Our Local SEO Services are designed to strengthen your visibility, credibility, and conversions within your target region. From optimising your Google Business Profile to creating locally relevant content, we ensure your brand stands out exactly where you want it to the most.",
          "Our Local SEO Services can help you with:",
        ]}
        Cards={ApproachSectionCards}
        CTACard={ApproachSectionCTACard}
      />
      <ExploreMoreSection
        Header={"Why Local SEO Delivers Better Leads"}
        subHeader={
          "Local search visibility isn’t about traffic for traffic’s sake. It’s about appearing at the exact moment nearby customers are ready to call, visit, or enquire. When supported by experienced local SEO experts, your business connects with high-intent searches that convert."
        }
        Cards={ExploreMoreSectionCards}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"What Makes Seek Marketing Partners Different?"}
        Content={whyChooseSection}
      />
      <ReadyToBoost
        Header={"Ready for Local Growth That Lasts?"}
        Content={ReadyToBoostContent}
        ImageBank={images}
        Image={"localSEO3.webp"}
      />
      <Faqs faqData={faqs} faqTitle={"Frequently Asked Questions"} />
    </Layout>
  );
};

export default localSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "local-seo" }) {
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
