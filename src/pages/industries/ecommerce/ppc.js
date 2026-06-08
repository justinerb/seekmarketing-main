import React from "react";
import { Link } from "gatsby";
import Layout from "../../../components/Layout";

import InfinityIcon from "../../../components/InfinityIcon";

import ServicesHeroTemplate from "../../../components/Services/ServicesHeroTemplate";
import WhyAdvertisingSection from "../../../components/Services/PPCServices/WhyAdvertisingSection";
import SeoServicesSection from "../../../components/Services/PPCServices/SeoServicesSection";
import PPCApproachSection from "../../../components/Services/PPCServices/PPCApproachSection";
import WhyChooseSection from "../../../components/Services/PPCServices/WhyChooseSection";
import WhatToDoSection from "../../../components/Services/PPCServices/WhatToDoSection";

import Faqs from "../../../components/Faqs";
import InfinityList from "../../../components/InfinityList";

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

const ecommercePPC = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "PPC Services for UK eCommerce that Boost Sales",
        subText: [
          "For UK and global eCommerce brands, our eCommerce PPC services deliver measurable sales growth by targeting high-intent shoppers with precision. We run data-driven, ROI-focused campaigns with a no-nonsense approach, designed to drive profit and growth as efficiently as possible.",
        ],
        button: {
          text: "Get a Free Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"Google Shopping Ads: Putting Your Products Front and Centre"}
        content={(
          <>
            <p>
              When potential customers search for products online, <a href="https://www.shopify.com/uk/blog/shopping-ads-google">Google Shopping ads</a> make sure your items stand out prominently on search results pages. At Seek Marketing Partners, as your eCommerce paid search agency, we help you shine in those product listing results by optimising your <a href="https://business.google.com/en-all/merchant-center/">Google Merchant Center</a> feed and campaign settings. Key product details, from images to pricing, are fine-tuned so your ads show up for the most relevant searches.  
            </p>
            <p>
              The results? Higher visibility on search pages, more clicks from ready-to-buy shoppers, and ultimately more sales for your eCommerce store.
            </p>
          </>
        )}
        ctaText="Get a Free Consultation"
        image="ecommerce2.webp"
        images={images}
      />
      <SeoServicesSection
        header="Our eCommerce PPC Services"
        subText={[
          "We provide a full suite of eCommerce PPC services that drive results at every stage of your customer’s journey, from first click to final sale. Explore our core PPC solutions below to see how we can fuel your online store’s growth through paid advertising:",
        ]}
        cards={[
          {
            header: "Google Ads Management",
            content: "We create and manage Google Ads campaigns that maximise your visibility on search results. By targeting high-intent keywords and optimising bids, we drive consistent traffic and sales growth.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/google-ads-management/"
          },
          {
            header: "Bing Ads Management",
            content: "We manage Bing Ads to capture shoppers beyond Google. Our Microsoft Advertising campaigns boost conversions, tap into a unique audience, and expand your reach with cost-effective clicks.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/bing-advertising/"
          },
          {
            header: "Instagram Advertising",
            content: "Our Instagram ads showcase your products in a visually compelling way. We engage your ideal customers with scroll-stopping creatives, turning followers and browsers into loyal shoppers.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/instagram-advertising/"
          },
          {
            header: "Facebook Advertising",
            content: "We create high-impact Facebook ad campaigns to drive engagement and sales. Every ad is optimised for performance, helping you reach new customers and achieve a strong return on ad spend.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/facebook-advertising/"
          },
          {
            header: "Pinterest Advertising",
            content: "We harness Pinterest Ads to inspire shoppers early in their planning. Our visually rich, targeted Pins drive traffic to your site, spark product discovery, and turn inspiration into conversions.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/pinterest-advertising/"
          },
          {
            header: "TikTok Advertising",
            content: "We launch creative TikTok campaigns that capture attention fast. Leveraging trending sounds and visuals, we boost brand visibility among young audiences, support product discovery, while contributing to eCommerce revenue.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/tiktok-advertising/"
          },
        ]}
        ctaText="Get a Free Consultation"
        images={images}
      />
      <PPCApproachSection
        header="Our Approach to eCommerce PPC"
        subText={[
          `As a specialist agency, we build PPC around your commercial goals and your catalogue. That means smarter targeting, cleaner data, and constant optimisation so you grow sales, protect <a href="https://www.coursera.org/gb/articles/what-is-roas">ROAS</a>, and stop funding clicks that don’t convert.`,
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We prioritise revenue, margin and stock, then structure campaigns to drive profitable orders, not empty clicks.",
            image: "globalSEO3.webp"
          },
          {
            count: "2",
            content: "We optimise bids, audiences, creatives and search terms, shifting budget to winners and cutting wasted spend.",
            image: "onPageSEO2.webp"
          },
          {
            count: "3",
            content: "We use Search and Shopping for demand, social for discovery, and remarketing to encourage recovery of abandoned baskets.",
            image: "onPageSEO1.png"
          },
          {
            count: "4",
            content: "We report on ROAS, CPA and revenue, so you know what’s working and what we’ll fix next.",
            image: "nationalSEO2.webp"
          },
        ]}
        ctaText="Get a Free Consultation"
      />
      <WhyChooseSection
        header="Why Choose Us as Your eCommerce PPC Agency?"
        content={(
          <>
            <p>
              PPC is more than just getting clicks; it’s a data-driven engine that supports sales growth. At Seek Marketing Partners, we use precise targeting, analytics, and continuous optimisation to turn ad spend into profitable revenue more efficiently.
            </p>
            <p>
              We combine this with creative thinking, taking time to analyse your website, data, and customer journey before launching any campaign. This ensures every activity starts from a strong foundation.
            </p>
            <p>
              Our team remains focused on ROI at every stage, using real-time performance data to refine campaigns and improve results. The outcome is higher conversions, increased revenue, and sustainable growth for your eCommerce business - delivered with full transparency and a no-nonsense approach.
            </p>
          </>
        )}
        images={images}
        ctaText="Meet The Team"
        ctaLink="/about"
      />
      <WhatToDoSection
        header="Start Boosting Your eCommerce Sales with PPC Today"
        content={(
            <p>
              Ready to turn your ad spend into real revenue? Our PPC specialists are here to craft a bespoke strategy for your eCommerce store that brings in more customers, higher ROI, and measurable growth. Contact us today to get started, and let’s start converting clicks into customers.
            </p>
        )}
        ctaText1="View Our Case Studies"
        ctaLink1="/digital-marketing-case-studies"
        ctaText2="Get a Free Consultation"
        ctaLink2="/contact"
      />
      <Faqs
        faqTitle={"FAQs about eCommerce PPC"}
        faqData={[
          {
            question: "Which PPC advertising platforms work best for eCommerce?",
            answer: "For most online stores, Google Ads (Search and Shopping campaigns) and Facebook/Instagram ads tend to deliver the best results. Google captures shoppers actively searching for products, while social platforms like Facebook and Instagram can target users based on interests and behaviour. Depending on your audience, channels like Bing, TikTok, or Pinterest can also be valuable to expand your reach to more customers.",
          },
          {
            question: "How much should I budget for an eCommerce PPC?",
            answer: "It depends on your goals and industry, but PPC is flexible. Some smaller eCommerce businesses start with a few hundred pounds per month, while larger retailers may invest thousands. The great thing about pay-per-click is that you can scale your budget up or down as needed – you might begin with a modest spend and increase it once you see a profitable return. The key is to spend what you’re comfortable with and ensure every pound is used efficiently to drive sales.",
          },
          {
            question: "How quickly will I see results from eCommerce PPC?",
            answer: "One big advantage of PPC advertising is speed. You can start seeing traffic – and even sales – within days of launching your campaigns. However, achieving the best results can take a few weeks as we gather data and fine-tune your ads and keywords. The initial weeks are all about learning and optimising, but you’ll generally have a steady flow of clicks very soon after your ads go live.",
          },
          {
            question: "Can I target specific audiences or products with PPC?",
            answer: "Absolutely. PPC platforms offer very precise targeting options for eCommerce. You can aim your ads at specific demographics, locations, interests, or even people who have visited your website before. For example, you might show ads for a particular product to users who previously viewed that item or added it to their cart. This level of targeting ensures your ads reach the shoppers most likely to buy your products, rather than a broad general audience.",
          },
          {
            question: "Can PPC help any charity or nonprofit organisation?",
            answer: "Yes. PPC can be effective for charities of all sizes and types – from small local nonprofits to large international NGOs. We customise each campaign to fit your audience, region, and goals. Whether you’re focused on a community project or a global cause, pay-per-click advertising can connect you with people who care about your mission and encourage them to support it.",
          },
          {
            question: "How do you measure success in an eCommerce PPC campaign?",
            answer: "We track key metrics to gauge success, such as click-through rate (CTR), conversion rate, cost per acquisition (CPA), and return on ad spend (ROAS). An experienced eCommerce PPC consultant will also tie these metrics directly to your revenue and profit. In practice, that means we not only look at clicks and conversions, but also at how much those conversions are worth to your business. This way, you see a clear picture of how your PPC campaigns are contributing to your bottom line.",
          },
          {
            question: "What kind of ROI can I expect from an eCommerce PPC?",
            answer: "Return on investment can vary, but a well-run eCommerce PPC campaign often delivers a strong return. Many businesses aim for ROAS benchmarks such as 3:1 or higher – for every £1 spent, £3 or more in revenue generated. Your actual ROI will depend on factors like product margins, competition, and how optimised your campaigns are. Our goal is always to maximise the revenue you earn for each pound spent on ads, making your PPC investment as profitable as possible.",
          },
        ]}
      />
    </Layout>
  );
};

export default ecommercePPC;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "ecommerce-ppc" }) {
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
