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

const shopifySEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Shopify SEO Agency UK – Boost Your Store’s Traffic"
        Content={[
          "With Shopify powering roughly 20% of UK ecommerce stores, running a Shopify store means facing fierce online competition. Search engines drive about 95% of consumer journeys, so if your store isn’t ranking, you’re losing sales.",
          "At Seek Marketing Partners, we are an accredited Shopify SEO agency that uses data-led strategies to improve your site’s visibility and traffic. We optimise every part of your store – from product pages to technical settings – to connect you with the customers ready to buy."
        ]}
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Your Shopify Store’s SEO Isn’t Working?"}
        htmlContent={(
          <>
            <p className="text-left">
              You’ve likely tried SEO on your Shopify store, but the results just aren’t there. It’s frustrating when your products deserve the spotlight but buyers can’t find them. The problem isn’t effort – it’s the direction.
            </p>
            <p className="text-left">
              Many SEO campaigns fail because they chase vanity metrics, use outdated tactics, or lack a clear ROI-focused strategy. Shopify adds its own challenges: default URL structures, duplicate pages and rigid sitemaps can hurt your rankings unless they’re carefully managed.
            </p>
            <p className="text-left">
              Without data-led insight and technical precision, even good content won’t reach the right customers. As an experienced Shopify SEO agency, we know what’s holding your store back. We eliminate the guesswork and focus on the fixes that drive growth – improving speed, product content and site structure so you get measurable results.
            </p>
          </>
        )}
        Image="slider-shopify.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"What You Gain from Doing Shopify SEO Right?"}
        htmlContent={(
          <>
            <p className="text-left">
              When SEO works on your Shopify store, it becomes more than just an online catalogue – it becomes a steady source of new customers and sales. You’ll gain higher visibility on Google for the searches that matter, bringing in high-intent traffic that is far more likely to convert. By targeting the right keywords and optimising product pages, we drive more customers to your products and boost conversions.
            </p>
            <p className="text-left">
              Our approach builds sustainable growth. We improve site speed and mobile usability, target genuine buyer intent, and produce engaging content that attracts shoppers naturally. Every strategy is backed by data, so you know exactly what’s driving your results. Over time, this means your store’s traffic and sales keep growing without constant ad spend.
            </p>
            <p className="text-left">
              With our Shopify SEO expertise, your store can outrank competitors and capture more market share. We help turn your search presence into a reliable sales channel, maximising long-term ROI and letting you focus on running your business.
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
        Image="organicSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach Shopify SEO"}
        subHeader={[
          "At Seek Marketing Partners, we build Shopify SEO strategies around your store’s goals. Whether you're aiming to dominate local UK search, scale nationally, or expand globally, we tailor our process to what actually moves the needle for you.",
          "Our goal? To help you bring in more qualified traffic, leads and sales so you can outpace the competition.",
          "Here’s what that process looks like:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We dig into your site’s structure, speed, content and technical health to find out what’s holding it back.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Shopify Strategy",
            content:
              "We build a data-driven plan based on your audience, market and business goals.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl errors, speed issues and mobile usability problems that impact your rankings and user experience.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We create or optimise quality content around the keywords that bring the right customers to your store.",
          },
          {
            cardNumber: "5",
            cardTitle: "Continuous Optimisation",
            content:
              "We monitor performance, test changes and refine regularly to keep results moving upward.",
          },
        ]}
        CTACard={{
          content: "Finally, we make sure your store is fast, mobile-friendly and conversion-ready — because visibility means nothing if it doesn’t turn into sales. Have questions? Get in touch to see how our Shopify SEO experts can help your store grow.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Shopify SEO Services We Offer"}
        subHeader={
          "Whether your Shopify store is local or global, our Shopify SEO services scale with you. We build tailored strategies to boost your store’s visibility, traffic and sales — helping it stand out where it matters most."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We optimise your Shopify store for local search so nearby customers can find you. This includes Google Business setup, local keywords and citations, and geo-targeted content.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../local-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We enhance your product and collection pages with keyword-rich content, optimised meta tags and schema markup. We also improve internal linking, page speed and mobile usability to make your store more visible and user-friendly.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../on-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We build your store’s authority with ethical link-building, influencer partnerships and brand mentions. More trusted links translate into higher rankings in search results.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "We ensure your store runs smoothly behind the scenes. We fix crawl errors, broken links and performance issues, and optimise images and code so Google can easily crawl and index your site.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "Engaging content is key to Shopify SEO. We create keyword-optimised blog posts, product descriptions and guides to attract shoppers and support your ranking goals.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "AI SEO",
            content:
              "We use AI-driven tools to analyse your site against top competitors and identify optimisation opportunities. This accelerates keyword research and content creation, giving your store an edge in search.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../ai-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Mobile SEO",
            content:
              `We ensure your Shopify store is fast and user-friendly on smartphones. <a href="https://deltafulfilment.co.uk/ecommerce-statistics-uk-2023-navigating-the-digital-marketplace/">Around 75% of UK shoppers</a> buy on mobile, so we fix mobile usability and page speed issues to keep customers engaged.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Shopify SEO Consulting",
            content:
              "Our consulting covers everything from technical audits and keyword research to content strategy and link building. We tailor all recommendations to your Shopify store’s goals, ensuring an effective strategy for growth.",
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
        Header={"Why Choose Seek Marketing Partners as Your Shopify SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              We’re in it for the long haul. We focus on driving real business results – not just vanity wins like superficial rankings. Everything we do is tailored to your Shopify store’s specific goals, and we keep you informed with clear reporting. You’ll always know what we’re working on and why, and how it helps your bottom line.
            </p>
            <p className="text-_1626 text-white font-poppins">
              As Shopify SEO specialists, we know the platform inside out. We follow ethical SEO practices – no quick hacks or shortcuts. Instead, we combine deep technical know-how with creative content to build long-term authority and trust. Your success is our success, so we treat your budget as if it were our own.
            </p>
            <p className="text-_1626 text-white font-poppins">
              Most importantly, we stay ahead of the curve. SEO and Google’s algorithms constantly evolve, so we continuously learn and adapt. We promise open, transparent work and measurable growth, because no reputable agency can guarantee a #1 ranking.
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
        Header={"Ready to Grow Your Traffic?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              SEO is about real revenue growth, not just clicks. On average, SEO delivers roughly 500% ROI over time, far more than paid ads.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Don’t let competitors outrank you – with our Shopify SEO consultant, you’re optimising for success, not just search engines. Let’s unlock your store’s full potential and grow your business together.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"services-data-bg1.webp"}
      />
      <Faqs
        faqTitle={"FAQs about Shopify SEO"}
        faqData={[
          {
            question: "What is Shopify SEO?",
            answer: "Shopify SEO involves optimising your online store to rank higher in search results and attract more targeted traffic. It includes improving your site’s content, structure and technical setup so shoppers can find your products easily.",
          },
          {
            question: "What Shopify SEO services do you offer?",
            answer: "We offer a full suite of Shopify SEO services. This covers everything from local SEO and on-page optimisation to content creation, off-page link building and technical improvements. Each service is customised to your store’s goals and market.",
          },
          {
            question: "How long does it take to see results?",
            answer: "SEO is a long-term strategy. Typically, you’ll start seeing noticeable improvements within 3 to 6 months, depending on competition, your current setup and the scope of work.",
          },
          {
            question: "Do you guarantee first-page rankings?",
            answer: "No reputable SEO agency can guarantee a first-page ranking, since search engines control the results. Instead, we promise transparent, data-driven work that delivers measurable growth over time.",
          },
          {
            question: "Is Shopify good for SEO?",
            answer: `Yes. Shopify is a scalable, SEO-friendly platform used by <a href="https://www.chargeflow.io/blog/shopify-statistics">about 20% of online stores</a>. It includes built-in SEO features, and with expert optimisation of its specific structure, your store can rank strongly.`,
          },
          {
            question: "Why invest in Shopify SEO?",
            answer: "Shopify SEO is a powerful, cost-effective way to grow sales. One study found that SEO campaigns can yield around 500% ROI in 6–12 months, far more than typical paid advertising. That means your investment in SEO can return five times the revenue, making it well worth the effort.",
          },
        ]}
      />
    </Layout>
  );
};

export default shopifySEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "shopify-seo" }) {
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
