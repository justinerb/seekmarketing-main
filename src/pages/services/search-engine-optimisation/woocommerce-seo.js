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

const WoocommerceSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Boost Sales with Our WooCommerce SEO Agency"
        Content={[
          "Struggling to get your WooCommerce store noticed on Google? We get it – you’ve built a great online shop, but the traffic and sales just aren’t coming. That’s where our WooCommerce SEO agency steps in. At Seek Marketing Partners, we don’t do fluff or generic one-size-fits-all tactics. We’re a team of WooCommerce SEO experts who focus on what actually drives results: more targeted traffic, higher conversion rates, and real sales growth for your business."
        ]}
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Your WooCommerce SEO Isn’t Working?"}
        htmlContent={(
          <>
            <p className="text-left">
              You might be investing time and effort into SEO, yet your WooCommerce store still isn’t ranking or bringing in buyers. Maybe your product pages are stuck on page 3, your traffic has flatlined, or competitors keep overtaking you on Google. It’s frustrating – especially when you know your products deserve to be seen. The truth is, the problem often isn’t the WooCommerce platform – it’s the strategy (or lack of one).
            </p>
            <p className="text-left">
              Many WooCommerce businesses struggle because they rely on <a href="https://developer.wordpress.org/plugins/plugin-basics/">basic plugins</a> or cookie-cutter advice that doesn’t fit e-commerce. Common issues like duplicate content, slow pages, poor mobile optimisation, or targeting the wrong keywords can all hold your site back. Without a tailored approach, your content won’t reach those customers who are ready to buy.
            </p>
          </>
        )}
        Image="conversion-rate-graphic.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"What You Gain from WooCommerce SEO Done Right"}
        htmlContent={(
          <>
            <p className="text-left">
              When <a href="https://www.easywp.com/blog/woocommerce-seo/">WooCommerce SEO</a> is done correctly, your website becomes more than just an online catalogue – it turns into a 24/7 sales machine. 
            </p>
            <p className="text-left">
              You gain higher visibility on the search terms that matter, build trust and credibility as your store consistently shows up at the top, and attract quality traffic that converts into sales.
            </p>
            <p className="text-left">
              Effective WooCommerce SEO means more of the right people finding you, not just random visitors ready to bounce. By targeting high-intent keywords, improving site performance, and creating genuinely useful content, we turn your WooCommerce site into a magnet for sales.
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
        Image="digital-banner-image.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Approach to WooCommerce SEO"}
        subHeader={[
          "We don’t believe in cookie-cutter solutions. Our team crafts a bespoke WooCommerce SEO strategy around your business goals – not generic best practices. Whether you’re running a boutique WooCommerce shop or a large-scale e-commerce operation, we tailor our process to what actually moves the needle for you.",
          "Our goal? To bring in more qualified shoppers and convert them into loyal customers, outpacing your competition along the way.",
          "Here’s how we do it:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "WooCommerce SEO Audit",
            content:
              "We examine everything from site structure to speed to identify what’s holding your store back.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "Using in-depth keyword research, we develop an SEO game plan tailored to your products and audience.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical Fixes",
            content:
              "We improve site speed, fix technical issues, and ensure your store is mobile-friendly and easy to crawl.",
          },
          {
            cardNumber: "4",
            cardTitle: "On-Page Optimisation",
            content:
              "We optimise your product and category pages with the right keywords and metadata to boost visibility and conversions.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Authority Building",
            content:
              "We build quality backlinks, monitor your search performance, and continuously refine the strategy to keep your growth on track.",
          },
        ]}
        CTACard={{
          content: "Ready to scale with a proven SEO strategy? Speak with our WooCommerce SEO consultants today.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Our WooCommerce SEO Services"}
        subHeader={
          "As a full-service WooCommerce SEO agency, we cover all the bases needed to rank your store and drive sustainable growth. From technical fixes to content creation, our WooCommerce SEO services tackle every key area of optimisation your e-commerce site needs. Here are the core services we offer:"
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We help WooCommerce stores rank for local keywords, appear in map packs, and attract nearby customers who are ready to make a purchase.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../local-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We optimise your product and category pages, metadata, and internal linking to ensure search engines fully understand your site’s structure and relevance.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../on-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We build high-quality backlinks, engage in outreach, and manage digital PR to increase your domain authority and trust signals online.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "We fix backend issues, implement structured data, enhance site speed, and ensure Google can crawl, index, and rank your WooCommerce store efficiently.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We create targeted, keyword-optimised content for blogs, landing pages, and product descriptions to improve rankings and drive organic traffic.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "AI SEO",
            content:
              "We leverage AI-driven tools to uncover keyword gaps, track SERP shifts, and automate content enhancements that increase visibility and performance.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../ai-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "Our WooCommerce SEO consultants offer hands-on audits, roadmap planning, and in-house coaching to empower your team and drive long-term SEO success.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Mobile SEO",
            content:
              "We optimise the mobile user experience with responsive layouts, fast-loading pages, and touch-friendly navigation to improve search rankings and conversions.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-1.png",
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
        Header={"Why Choose Us as Your WooCommerce SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Our team lives and breathes e-commerce. We know WooCommerce inside out and have a track record of boosting organic traffic and sales for online retailers. We put that expertise to work, zeroing in on tactics that truly move the needle for your store.
            </p>
            <p className="text-_1626 text-white font-poppins">We’re straight-talkers who prioritise real results. No wasted effort on vanity metrics or services you don’t need. Every recommendation is tied directly to improving your rankings, traffic, or conversions. We back everything up with transparent reporting, so you know exactly what’s happening.</p>
            <p className="text-_1626 text-white font-poppins">
              When you partner with Seek Marketing Partners, you get a dedicated WooCommerce SEO consultant who keeps you informed every step of the way. We’re honest and accountable – if something isn’t working, you’ll hear it from us along with a fix. Consider us an extension of your team, invested in your long-term success.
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
        Header={"Ready to Boost Your WooCommerce Sales?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Let our WooCommerce SEO experts take the reins and start delivering the results you deserve. 
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Contact us today for a free, no-obligation consultation about your WooCommerce SEO goals. We’ll discuss how our tailored SEO strategies can transform your online business and craft a game plan unique to you. 
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"globalSEO1.webp"}
      />
      <Faqs
        faqTitle={"WooCommerce SEO FAQs"}
        faqData={[
          {
            question: "Is search engine optimisation important for WooCommerce stores?",
            answer: "Yes. Organic search often brings nearly half of an online store’s visitors. If your WooCommerce site isn’t optimised for search, you’re missing out on a huge number of potential customers. Good SEO ensures those ready-to-buy shoppers find you easily – which means more traffic and sales.",
          },
          {
            question: "Can I just use a plugin like Yoast and skip hiring a WooCommerce SEO agency?",
            answer: `An SEO plugin is a helpful tool for basics, but it can’t replace an experienced SEO team. Plugins won’t build quality backlinks, tackle complex technical issues, or create a tailored strategy for your business. We use tools like <a href="https://www.productiveblogging.com/what-does-yoast-do/">Yoast</a> too, but pair them with human expertise to get you ahead of the competition.`,
          },
          {
            question: "How long does it take to see results from WooCommerce SEO?",
            answer: "Typically, you’ll start noticing gains within 3 to 6 months. Some quick improvements can happen sooner (especially after fixing technical issues), but competitive keywords take longer. SEO momentum builds over time – the longer we work at it, the better your results get.",
          },
          {
            question: "Is WooCommerce SEO different from regular website SEO?",
            answer: "The core principles are similar, but WooCommerce SEO deals with some e-commerce specifics. A WooCommerce store often has lots of product pages and unique technical needs (like duplicate content and product schema). Our approach also ties into improving conversions and the user experience in your store. A generalist might miss these nuances – we cover all the bases so your SEO is spot on.",
          },
        ]}
      />
    </Layout>
  );
};

export default WoocommerceSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "woocommerce-seo" }) {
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
