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

const smallBusinessSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Small Business SEO Services That Drive Results"
        Content="Running a small business is exciting – but standing out online can be a real challenge. At Seek Marketing Partners, our small business SEO services are built to grow your UK-based company through data-led strategies that increase traffic, leads, and revenue. We always focus on what works – improving your search visibility, targeting the customers most likely to buy, and turning your website into a reliable lead generator. "
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Does Your Small Business Need SEO?"}
        htmlContent={(
          <>
            <p className="text-left">
              Many small businesses rely on foot traffic or word-of-mouth, but today most customers start online. If you’re not ranking well in search, competitors are eating your lunch. We often see small companies with outdated websites, unoptimised content, or no local SEO - and <a href="https://searchengineland.com/google-continuous-scroll-orm-445239">with 75% of users never scrolling past the first page</a>, that’s a costly problem. Good SEO fixes this by making sure your site appears for the keywords local buyers use. By investing in small business SEO services, you capture those ready-to-buy customers before anyone else.
            </p>
            <p className="text-left">
              Beyond local visibility, SEO builds credibility. Consistent search presence increases trust, improves click-through rates, and drives more conversions. By combining competitive analysis with targeted keyword research, we help you reach buyers actively searching for what you offer. Over time, the right SEO strategy turns your website from a passive brochure into a reliable source of qualified leads and real business growth.
            </p>
          </>
        )}
        Image="smallBusinessSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Small Business SEO Strategies That Work"}
        htmlContent={(
          <>
            <p className="text-left">
              Every small business is different, which is why we don’t rely on one-size-fits-all SEO tactics. Our approach is tailored to your goals, market, and budget, combining technical improvements with content and outreach to deliver measurable ROI. 
            </p>
            <p className="text-left">
              We begin by understanding your customers and competitive landscape, then build a phased plan that prioritises impact - such as fixing site speed and mobile issues before developing optimised service pages or helpful content.
            </p>
            <p className="text-left">
              Along the way, we act on quick wins where possible and continuously refine performance. Clear reporting keeps everything transparent, so you always know how your SEO is driving traffic, leads, and growth.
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
        Header={"How We Approach Small Business SEO"}
        subHeader={[
          "At Seek Marketing Partners, we build strategies around your business goals - not generic best practices. Whether you aim to dominate local search or scale regionally, we tailor our process to move the needle for you. ",
          "Our goal? To help you attract more qualified traffic, generate leads, and increase sales while keeping your marketing budget efficient.",
          "Here’s what our small business SEO process looks like:"
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We dive into your site’s structure, page speed, content and technical setup to identify issues.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We create a data-driven plan based on your audience, market and goals – and one that fits your budget.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl errors, improve site speed, and ensure your site is fully mobile-friendly and secure.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We create or optimise content around the keywords your customers use.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We continuously monitor rankings and traffic, test new ideas, and refine our strategy to keep your results moving upward.",
          },
        ]}
        CTACard={{
          content: "Ready to see what our tailored small business SEO approach can do for you? Schedule a consultation today and let’s get started!",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Our SEO Services for Small Businesses"}
        subHeader={
          "We offer a comprehensive suite of SEO services designed for UK small businesses. Whether you need to boost local visibility or create content that converts, our experts have you covered."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "Target customers in your area by optimising your GBP and building consistent local citations. We create location-focused content and encourage positive reviews so you appear in map searches and local results, helping community customers find you.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We optimise title tags, meta descriptions and content for your target keywords, set up structured data (schema), and improve internal linking. All changes make your pages more relevant to search engines and friendlier for visitors.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We secure high-quality backlinks and brand mentions from reputable UK sites to boost your reputation in search. The stronger and more trusted your site appears, the more likely it is to perform well in search results.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Organic SEO",
            content:
              "We conduct thorough keyword research and competitor analysis to create a content plan that drives natural traffic. By producing consistent, high-quality content, your site gains visibility and authority without relying on paid ads.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "We fix technical issues like slow page speed, mobile usability problems and crawl errors. With a solid technical foundation, your site is easier for Google to find and ranks better.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Content Writing",
            content:
              "Our in-house writers craft engaging, keyword-optimised copy – from blog articles and landing pages to product descriptions. We align each piece with your audience’s needs, helping to attract traffic and convert visitors into customers.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "We review your current efforts, recommend improvements, and help you understand best practices. You’ll get a clear, actionable roadmap to improve your search performance.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Mobile SEO",
            content:
              "We optimise your site’s mobile design and speed, making sure pages load quickly and look great on smartphones. A mobile-friendly site ranks better in Google and keeps mobile visitors engaged.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/mobile-seo",
            imageSrc: "SEO-services-1.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Small Business SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              At Seek Marketing Partners, we don’t just aim for higher rankings - we focus on measurable growth for your business. That means more qualified traffic, better leads and real returns on your investment. Our team has years of experience helping small businesses across the UK grow online. We’ll work closely with you to define clear goals and metrics, so every action we take is tied to results you care about.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              We understand the challenges of small business budgets and markets. As your dedicated small business SEO agency, we tailor everything to you – from content and links to strategies that fit your niche. You’ll always know what we’re doing and why, thanks to clear reporting and open communication.   
            </p>
            <p className="text-_1626 text-white font-poppins">
              Most importantly, we bring a no-nonsense approach. We’re friendly and straightforward, but also highly professional and data-driven. We won’t oversell or use fancy jargon. Instead, we’ll roll up our sleeves and get stuck in, using technical skill and creative content to make SEO work for your small business. 
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Grow Your Business?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Don’t let competitors outrank you. Contact Seek Marketing Partners today and unlock the full potential of your online presence. Our small business SEO experts are ready to craft a customised strategy that drives leads and sales for your company.  
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Whether you want a full SEO campaign or just advice from an SEO consultant for small businesses, we’re here to help. Book your free consultation now.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"fintech2.webp"}
      />
      <Faqs
        faqTitle={"FAQs about Small Business SEO"}
        faqData={[
          {
            question: "What are small business SEO services?",
            answer: "Small business SEO services are specialised search engine optimisation services focused on the needs of smaller companies. They include everything from improving local search presence (like Google Business Profiles) to on-page optimisations, content creation and link-building. These services help small businesses attract more online visitors, generate leads and compete with larger firms.",
          },
          {
            question: "How can small business SEO benefit my company?",
            answer: `SEO drives targeted traffic to your site. By ranking for the keywords customers use, you get more qualified visitors who are ready to buy. This means increased brand visibility and more sales without paying for ads. In fact, many businesses see <a href="https://www.pageoptimizer.pro/blog/seo-roi-statistics-why-investing-in-seo-is-a-smart-business-move">positive ROI from SEO</a>. For small businesses, effective SEO can level the playing field against bigger competitors and help you grow steadily.`,
          },
          {
            question: "How long does it take to see results from SEO?",
            answer: "SEO is a long-term strategy. Many small businesses begin to see early improvements within several months, depending on competition, starting point, and scope of work. We focus on quick wins like fixing technical issues to start moving the needle, then build momentum over time.",
          },
          {
            question: "How much do small business SEO services cost?",
            answer: "Costs vary based on needs and scope. Small business SEO budgets typically scale with the level of support and growth required. At Seek Marketing Partners, we work with your budget to prioritise actions that deliver the best return. We’ll always be transparent about costs and focus on strategies that grow your business efficiently.",
          },
          {
            question: "What should I look for in a small business SEO agency?",
            answer: "Choose an agency that understands small business challenges, communicates clearly, and offers customised strategies. Look for one that is data-driven, transparent in reporting, and ethical. As a professional small business SEO agency, Seek Marketing Partners ticks these boxes: we offer tailored plans, clear progress reports, and a personable approach to help your business thrive online.",
          },
          {
            question: "Can an SEO consultant for small businesses help if my budget is tight?",
            answer: "Choose an agency that understands small business challenges, communicates clearly, and offers customised strategies. Look for one that is data-driven, transparent in reporting, and ethical. As a professional small business SEO agency, Seek Marketing Partners ticks these boxes: we offer tailored plans, clear progress reports, and a personable approach to help your business thrive online.",
          },
          {
            question: "How do you measure SEO success?",
            answer: "We track the metrics that matter most to your business: increases in organic traffic, higher rankings for target keywords, and most importantly, more leads and sales originating from search. By analysing these over time, we can show you clear progress. Regular reporting and analytics mean you’ll see exactly how our small business SEO services are contributing to your growth.",
          },
        ]}
      />
    </Layout>
  );
};

export default smallBusinessSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "small-business-seo" }) {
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
