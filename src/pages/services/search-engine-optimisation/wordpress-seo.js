import React from "react";
import { Link } from "gatsby";
import Layout from "../../../components/Layout";

import HeroSection from "../../../components/Services/SEOServices/HeroSection";
import ChallengesSection from "../../../components/Services/SEOServices/ChallengesSection";
import BenefitsSection from "../../../components/Services/SEOServices/BenefitsSection";
import ApproachSection from "../../../components/Services/SEOServices/ApproachSection";
import ExploreMoreSection from "../../../components/Services/SEOServices/ExploreMoreSection";
import WhyChooseSection from "../../../components/Services/SEOServices/WhyChooseSection";
import ReadyToBoost from "../../../components/Services/SEOServices/ReadyToBoost";

import InfinityList from "../../../components/InfinityList";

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

const WordpressSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Results-Driven WordPress SEO Services in the UK"
        Content={[
          "Your WordPress site has immense potential – but only if people can find it. With over 43% of all websites built on WordPress and 93% of online experiences starting with a search engine, a smart SEO strategy is one of the most reliable ways to stand out. Seek Marketing Partners specialise in tailored WordPress SEO services that turn your site into more than a static brochure – we make it a steady source of qualified leads and sales. ",
        ]}
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Your WordPress Site Needs SEO"}
        htmlContent={(
          <>
            <p className="text-left">
              Many businesses assume “it’s just WordPress” and skip professional SEO – big mistake. WordPress is flexible but each theme and plugin can introduce SEO pitfalls like slow pages, hidden content, or poor structure. If your site isn’t ranking, you’re missing out on most of your market. By optimising WordPress properly, you ensure search engines and customers can find you.
            </p>
            <p className="text-left">
              At Seek Marketing Partners, we fix common issues and build on what works, so your site finally reaches the right audience. In short, doing SEO right turns your WordPress site into a predictable growth engine that supports real-world enquiries and sales.
            </p>
          </>
        )}
        Image="slider-wordpress.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Unlocking Growth: What Expert WordPress SEO Delivers"}
        htmlContent={(
          <>
            <p className="text-left">
              Investing in specialist WordPress SEO means more visitors who convert, not just clicks. A proper strategy increases your visibility exactly when customers search for what you offer.
            </p>
            <p className="text-left">
              The result? Higher organic traffic, stronger brand trust, and a measurable increase in enquiries and sales. In practice, effective SEO turns your website into a reliable channel for consistent, high-quality enquiries.
            </p>
            <p className="text-left">
              Our clients see real impact – whether that’s a flood of local enquiries or global reach – because we target buyer intent keywords, optimise content, and continually refine based on live data. No guesswork, just growth.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get Your SEO Consultation Today
                </button>
              </Link>
            </div>
          </>
        )}
        Image="nationalSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to WordPress SEO"}
        subHeader={[
          "We don’t do one-size-fits-all SEO. Every strategy is built around your WordPress site and business goals. Our five-step process ensures nothing is overlooked:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your WordPress site, analytics and plugins to uncover technical issues, content gaps and SEO opportunities.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We design a realistic WordPress SEO roadmap aligned with your goals, resources and timelines, prioritising actions that drive measurable growth.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl, indexation, speed and web vitals issues so search engines can access and trust your WordPress site.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We plan and optimise WordPress content around search terms, answering user questions and supporting every stage of the buying journey.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing optimisation",
            content:
              "We track rankings, traffic and conversions, then refine WordPress pages, links and content so performance improves month after month.",
          },
        ]}
        CTACard={{
          content: "Each step is overseen by WordPress SEO specialists, so you can be confident the solutions fit the platform. We also ensure your site is secure, fast and easy to navigate – because great SEO only pays off if visitors stay and engage.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Our WordPress SEO Services"}
        subHeader={
          "At Seek Marketing Partners, we offer a comprehensive suite of services to cover every aspect of WordPress SEO:"
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We optimise your WordPress site’s local signals, Google Business Profile and location pages so nearby customers can quickly find, trust and contact your business.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../local-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Organic SEO",
            content:
              "We build long-term WordPress SEO campaigns around real search demand, turning relevant queries into steady organic traffic, qualified leads and sales opportunities for your business.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../organic-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We refine titles, headings, copy, images and metadata on key WordPress pages so they match user intent, target priority keywords and guide visitors towards enquiry or purchase.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../on-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We earn high-quality backlinks and mentions from relevant, trustworthy sites, helping search engines see your WordPress domain as authoritative, credible and worth ranking above competitors.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Mobile SEO",
            content:
              "We improve mobile speed, layout and navigation across your WordPress theme so visitors on phones enjoy fast, seamless experiences that support conversions.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "We fix crawl, indexation, speed and Core Web Vitals issues specific to WordPress, ensuring search engines can reliably access, understand and rank your content.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We create optimised WordPress blogs and landing pages that answer real customer questions, build topical authority and move readers gently towards taking action.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "We provide WordPress SEO audits, consulting and training for in-house teams who need expert guidance, clear priorities and ongoing support without a full agency retainer.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        CTA={{
          ctaText1: "Explore Our SEO Services",
          ctaLink1: "../",
          ctaText2: "Get an SEO Consultation",
        }}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your WordPress SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners is a digital agency in the UK that combines analytics and specialised content to move the numbers that actually matter. We bring the same standard of thinking used for complex brands to every WordPress site we support.
            </p>
            <p className="text-_1626 text-white font-poppins">
              When your traffic or enquiries do not match your goals, we act as the team beside your team – diagnosing issues, fixing foundations and building a clear SEO plan you can execute.
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your WordPress SEO agency, we avoid vanity metrics, focus on measurable outcomes and keep you informed with transparent reporting, so you always know how your site is really performing.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get Your SEO Consultation Today
                </button>
              </Link>
            </div>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Grow Your WordPress Traffic?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Stop wondering whether your site could perform better. Talk to our WordPress SEO expert now and get actionable insights within days. 
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Whether you need a quick site audit or a full SEO overhaul, our team is ready to help.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"onPageSEO3.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What is WordPress SEO?",
            answer: "WordPress SEO is the practice of optimising a website built on the WordPress platform so it ranks higher in search engines. It involves improving on-site elements (like page titles, content and images) and technical aspects (like site speed and mobile-friendliness) specifically within a WordPress framework. Good WordPress SEO makes your site easier for Google and customers to understand.",
          },
          {
            question: "Why is SEO important for my WordPress site?",
            answer: `Even the best WordPress site needs SEO to be found. <a href="https://99firms.com/research/seo-statistics/">Over 90% of online experiences start with a search engine</a>. If your site isn’t ranking, potential customers will go to competitors instead. SEO helps you reach people actively searching for products or services like yours. It drives free, long-term traffic, builds trust, and ultimately grows sales without ongoing ad spend.`,
          },
          {
            question: "Can I just use SEO plugins like Yoast or Rank Math?",
            answer: `<a href="https://www.geeksforgeeks.org/techtips/what-are-plugins-and-how-do-they-work/">Plugins</a> are useful tools, but they’re not a magic bullet. They help you implement on-page changes, but they can’t replace strategy. SEO success requires ongoing work: keyword research, content creation, link building and technical fixes that plugins alone don’t cover. Our WordPress SEO experts use plugins as part of a bigger toolkit – then layer on strategy and analytics to get real results.`,
          },
          {
            question: "How long does WordPress SEO take to show results?",
            answer: "SEO is a marathon, not a sprint. You’ll usually see some improvements in 2–6 months, but strong, lasting results often take up to a year of consistent effort. This depends on your industry, competition and the current state of your site. We set realistic timelines based on your situation and track progress monthly. That way, you get regular wins and know exactly how your investment is paying off over time.",
          },
          {
            question: "How do I get started?",
            answer: `<a href="/contact">Just reach out</a>! We’ll schedule a quick discovery call to understand your site and goals. From there, we can perform a free audit or quote a tailored proposal. Talk to our WordPress SEO expert today, and let’s unlock your site’s full potential.`,
          },
        ]}
      />
    </Layout>
  );
};

export default WordpressSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "wordpress-seo" }) {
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
