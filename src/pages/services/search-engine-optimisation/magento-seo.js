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

const MagentoSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Specialist Magento SEO Agency for UK Ecommerce Stores"
        Content={[
          "Running a successful Magento ecommerce store is only half the battle – getting it seen is the other half. That’s where our specialist Magento SEO agency comes in. We help mid-sized and enterprise UK online retailers turn their Magento websites into customer magnets. No fluff, just data-driven Magento SEO services that boost your visibility, traffic, and sales.",
          "At Seek Marketing Partners, we focus on what works: making sure your products appear front and centre when ready-to-buy customers search online."
        ]}
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Your Magento SEO Isn’t Working?"}
        htmlContent={(
          <>
            <p className="text-left">You’ve invested in Magento, but the organic traffic isn’t flowing. Out of the box, <a href="https://whop.com/blog/magento-ecommerce-guide/">Magento</a> has SEO hurdles – slow pages, duplicate content, and complex navigation – that can hide your site from buyers. If you’re targeting the wrong keywords or using outdated tactics, it’s no surprise your products are stuck on page 3 while competitors reap the rewards.</p>
            <p className="text-left">
              The issue isn’t your effort or Magento itself – it’s the strategy. Magento SEO demands a specialised approach. Without it, you get a lot of activity with little to show.
            </p>
          </>
        )}
        Image="slider-magento.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"What You Gain from Magento SEO Done Right?"}
        htmlContent={(
          <>
            <p className="text-left">
              When Magento SEO is done right, your store becomes a top-performing sales channel. You gain higher search visibility, stronger customer trust, and traffic that actually converts. Your category pages start dominating high-intent searches, and your product pages draw ready-to-buy visitors day after day. With every technical tweak and content improvement driven by data, search engines turn into a steady source of new customers, fueling your sales growth.
            </p>
            <p className="text-left">
              At Seek Marketing Partners, we focus on real results, not vanity metrics. Our Magento SEO services improve site performance, target genuine buyer intent, and create content that earns clicks and trust. Everything we do is backed by data and clearly reported, so you know exactly what’s working.
            </p>
            <p className="text-left">
              In the end, your Magento store becomes a predictable, scalable growth engine for your business.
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
        Image="ecommerce2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to Magento SEO"}
        subHeader={[
          "We don’t do one-size-fits-all SEO. We craft Magento SEO strategies around your business goals and Magento’s unique challenges. Whether you aim to dominate the UK market or expand globally, our approach adapts to your needs.",
          "Our goal is simple. It is to bring you more qualified traffic and sales so you can outpace competitors.",
          "Here’s how we do it:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Magento SEO Audit",
            content:
              "We check for speed issues, crawl errors, index bloat, and technical blocks hurting your Magento site’s visibility.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "Your goals shape our plan. We create a bespoke SEO roadmap that fits your audience, niche, and growth targets.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix backend SEO issues: crawl errors, duplicate content, and slow speeds—ensuring Magento’s settings are search-friendly.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We optimise product and category pages and create helpful content to attract and convert search-driven shoppers.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We refine strategy monthly by tracking rankings, refreshing content, and building backlinks to keep your growth on track.",
          },
        ]}
        CTACard={{
          content: "Ready to make it happen? Talk to our SEO consultant today and we’ll show you exactly how to grow your Magento store. ",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Our Magento SEO Services"}
        subHeader={
          "Our SEO services are designed to tackle every angle of search performance. From technical tuning to content that sells, we’ve got your e-commerce store covered."
        }
        Cards={[
          {
            title: "Technical SEO",
            content:
              "We fix technical issues in your Magento store – speeding up load times, fixing crawl errors, and ensuring search engines can index your pages.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "Optimisation of on-site elements like meta titles, headings, and product content. We fine-tune every page to match target keywords and compel users to click and buy.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../on-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "Build your site’s authority with quality backlinks and digital PR. We earn mentions and links from reputable websites, boosting your Magento store’s credibility.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Content Writing",
            content:
              `<a href="https://www.searchenginejournal.com/how-to-create-high-quality-content/254511/">High-quality content</a> is the backbone of SEO. Our writers create keyword-optimised blog posts, guides, and product descriptions that attract organic traffic and keep shoppers engaged.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "AI SEO",
            content:
              "Harness cutting-edge AI tools to supercharge your SEO. We use AI-driven analysis and content scaling to find opportunities faster and keep you ahead of algorithm changes.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../ai-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Local SEO",
            content:
              "For Magento stores with physical locations, we optimise your local presence – Google Business Profile, local content, citations – so nearby customers find you first.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../local-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Mobile SEO",
            content:
              "We make sure your Magento site shines on mobile devices. By improving mobile speed, usability, and Core Web Vitals, we deliver a smooth experience that Google rewards with higher rankings.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Magento SEO Consulting",
            content:
              "Already have an in-house team? Our Magento SEO consulting gives your staff expert audits, strategic advice, and hands-on guidance – expert support on tap as needed.",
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
        Header={"Why Choose Us as Your Magento SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners isn’t a generic SEO firm – we’re e-commerce and Magento SEO specialists. Our team has years of experience optimising Magento for UK retailers, so we understand the technical quirks that others might miss.
            </p>
            <p className="text-_1626 text-white font-poppins">
              Everything we do is tied to results you care about – more online orders, higher revenue, better ROI. We won’t bamboozle you with jargon or vanity metrics. Instead, we provide clear, straightforward reports and speak in plain language. You’ll know exactly what we’re doing, why we’re doing it, and how it’s impacting your bottom line.
            </p>
            <p className="text-_1626 text-white font-poppins">
              We work closely with your developers to implement changes safely and with your marketing team to align SEO with your campaigns. If you want straight-talking experts who fit into your way of working and deliver results, you’re in the right place.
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
        Header={"Ready to Unlock Your Magento Store’s Full Potential?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Your Magento store should be driving sales, not sitting unseen while competitors take your customers. If you’re determined to dominate search results and turn Magento into a sales powerhouse, let’s talk.</p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a free consultation with one of our Magento SEO specialists. We’ll review your site, discuss your goals, and outline a clear plan to boost your organic traffic and sales.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"ecommerce3.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "Why does Magento need special SEO attention?",
            answer: "Magento is a powerful platform, but its complexity can make SEO tricky. Some built-in features – like faceted filters and heavy themes – need a specialist’s touch. A Magento SEO expert configures the platform so Google can crawl it properly and customers can find your products.",
          },
          {
            question: "How long does it take to see results from Magento SEO?",
            answer: "SEO is a long-term investment. You can typically see initial improvements within 3–6 months of consistent Magento SEO work. For competitive markets or large sites it may take longer to reach top positions, but momentum builds over time with the right approach.",
          },
          {
            question: "Can you improve my existing Magento website without a redesign?",
            answer: "Absolutely. Most Magento SEO improvements – speeding up your site, fixing meta tags, improving content, building links – can be made on your current site. We work with your Magento 2 (or Magento 1) setup to boost performance and rankings without a full rebuild.",
          },
          {
            question: "Will your Magento SEO work slow down my site?",
            answer: "No. One of our top priorities is to increase your site speed. We optimise your Magento store’s Core Web Vitals and overall performance. The result is a faster, smoother site that shoppers and Google love – meaning better rankings and more conversions.",
          },
        ]}
      />
    </Layout>
  );
};

export default MagentoSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "magento-seo" }) {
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
