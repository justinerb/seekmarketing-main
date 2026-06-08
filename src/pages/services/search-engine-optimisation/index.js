import React from "react";

import HeroSection from "../../../components/Services/SEOServices/HeroSection";
import ChallengesSection from "../../../components/Services/SEOServices/ChallengesSection";
import BenefitsSection from "../../../components/Services/SEOServices/BenefitsSection";
import ApproachSection from "../../../components/Services/SEOServices/ApproachSection";
import ExploreMoreSection from "../../../components/Services/SEOServices/ExploreMoreSection";
import WhyChooseSection from "../../../components/Services/SEOServices/WhyChooseSection";
import ReadyToBoost from "../../../components/Services/SEOServices/ReadyToBoost";

import Layout from "../../../components/Layout";
import Faqs from "../../../components/Faqs";
import SEO from "../../../components/SEO/SEO";
import { Breadcrumb } from "../../../components/Breadcrumb";

import { graphql, Link } from "gatsby";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
)

const seo = ({ location, data }) => {
  const images = data.allFile.nodes;
  const serviceBasePath = (location?.pathname || "/services/search-engine-optimisation/").replace(/\/+$/, "");
  const buildServiceLink = (servicePage) => `${serviceBasePath}/${servicePage}/`;

  return (
    <Layout>
      <HeroSection
        Header="Get More Customers with Expert SEO Services"
        Content={[
          "You want real results from your marketing. Our SEO services are built to grow your business through data-led strategies that increase traffic, leads, and revenue. At Seek Marketing Partners, we focus on what works - improving visibility, boosting conversions, and helping your brand stand out where it matters most: in search.",
        ]}
        CTA={{
          Text: "Explore Our SEO Services",
          Link: "#seoServices",
          Text2: "Schedule a Consultation",
          Link2: "/contact",
        }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Your SEO Isn’t Working"}
        htmlContent={(
          <>
            <p className="text-left">
              You’ve invested in SEO, but the results just aren’t showing. Maybe your traffic has stalled, your leads aren’t converting, or you’re ranking for the wrong keywords. It’s frustrating when you know your business deserves visibility, yet your competitors keep showing up first. The problem isn’t effort - it’s direction. Many SEO campaigns fail because they chase vanity metrics, use outdated tactics, or lack a clear strategy tied to ROI. That’s where things fall apart.
            </p>
            <p className="text-left">
              Without data-led insight and technical precision, your content won’t reach the audience that’s ready to buy. As a trusted SEO agency in the UK, Seek Marketing Partners know what’s holding most websites back, and we fix it - simplifying the process, removing the guesswork, and focusing on what brings measurable growth. It’s not about doing more SEO, it’s about doing it right from the start.
            </p>
          </>
        )}
        Image="SEO.png"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"What You Gain from Doing SEO Right"}
        htmlContent={(
          <>
            <p className="text-left">
              When SEO works as it should, your website becomes more than a digital brochure—it becomes a steady source of leads and sales. With the right approach, you gain higher visibility where customers are already searching, stronger trust through consistent rankings, and traffic that actually converts.
            </p>
            <p className="text-left">
              Our SEO services in the UK focus on building long-term growth by improving site performance, targeting real buyer intent, and creating content that earns attention naturally. Every strategy is backed by data, so you know exactly what’s driving results.
            </p>
            <p className="text-left">
              At Seek Marketing Partners, we turn your search presence into a predictable growth channel, helping your business attract the right audience and generate measurable returns without the confusion or wasted effort that comes with guesswork.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-full 420:w-fit">
                <button className="w-full text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekblack xl:bg-seekred py-3 px-3 420:px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Schedule a Consultation
                </button>
              </Link>
            </div>
          </>
        )}
        Image="Digital-PR.png"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach Search Engine Optimisation"}
        subHeader={[
          "We don’t just do cookie-cutter SEO. At Seek Marketing Partners, we build search engine optimisation strategies around your business goals—not generic best practices. Whether you're aiming to dominate local search, scale nationally, or expand globally, we tailor our process to what actually moves the needle for you.",
          "Our goal? To help you bring in more qualified traffic, leads, and sales, so you can outpace the competition while doing it.",
          "Here’s what that process looks like:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We dig into your site’s structure, speed, content, and technical health to find what’s holding you back.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "No templates. We build a data-driven plan based on your audience, market, and goals.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl errors, speed issues, and mobile usability problems that impact rankings and UX.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We create or optimise content around the keywords that bring in the right traffic.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing optimisation",
            content:
              "SEO doesn’t stand still. We monitor performance, test, and refine regularly to keep results moving upward.",
          },
        ]}
        CTACard={{
          content: "We also ensure your site is easy to use, quick to load, and ready to convert - because visibility means nothing if it doesn’t turn into action.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Comprehensive SEO Services"}
        subHeader={
          "Whether you're targeting your neighbourhood or the world, our search engine optimisation services scale with you. Seek Marketing Partners builds strategies that adapt to your business goals (be they local, national, or global) and deliver the visibility, authority, and results you need to grow."
        }
        Cards={[
          {
            title: "Local SEO Service",
            content:
              "Our local SEO services are designed to make your business the clear choice in your area. We optimise your Google Business Profile, build consistent local citations, create content that speaks directly to nearby audiences, and help generate and manage reviews. The result? You show up where your customers are looking and rank higher than your competitors.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: buildServiceLink("local-seo"),
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO Services",
            content:
              "Effective on-page SEO is about more than just keywords. We optimise your website content, fine-tune meta tags, improve internal linking, and implement structured data (schema) to make your site more visible and user-friendly. We also address page speed and mobile usability to ensure your pages perform on all fronts, for both search engines and humans.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: buildServiceLink("on-page-seo"),
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO Services",
            content:
              "Our off-page SEO strategies help build the kind of authority search engines reward. We use ethical link building, influencer outreach, brand mentions, and online reputation management to raise your site’s profile across the web. The more trusted your site becomes, the higher you climb in search results.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: buildServiceLink("off-page-seo"),
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "E-commerce SEO Services",
            content:
              "Selling online requires more than just a storefront. It takes strategic ecommerce SEO. We optimise your product and category pages, structure your site for easy navigation and indexing, and enhance your visibility through schema and shopping feed refinement. Every improvement is geared toward driving conversions and boosting ROI.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: buildServiceLink("ecommerce-seo"),
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "National SEO Services",
            content:
              "For brands looking to reach customers across the UK, our national SEO services focus on broad, strategic growth. We develop content tailored to high-impact keywords, build authoritative links, and optimise for multi-location presence—all to help you stand out on a larger scale and compete at a nationwide level in your niche.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: buildServiceLink("national-seo"),
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO Services",
            content:
              "Organic SEO is the foundation of long-term online growth. We build strategies around keyword research, competitor analysis, and consistent, high-quality content that attracts traffic naturally. With a focus on sustainable results, we help your site grow its presence and performance over time without relying on paid ads.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: buildServiceLink("organic-seo"),
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Global SEO Services",
            content:
              "Expanding internationally? Our global SEO services are built to navigate the complexity of multilingual and multi-regional search. We combine geo-targeting, culturally adapted content, and international link building to help your business connect with the right audience, no matter the country or language.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: buildServiceLink("global-seo"),
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Content Writing",
            content:
              "Great SEO needs great content. Our in-house writers and SEO specialists work together to create engaging, keyword-optimised content that drives traffic and conversions. From blog posts and landing pages to product descriptions and whitepapers, we build content strategies that support your search engine optimisation goals and speak directly to your audience.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: buildServiceLink("seo-consulting"),
            imageSrc: "SEO-services-2.png",
          },
        ]}
        CTA={{
          ctaText1: "Learn More About Us",
          ctaText2: "Get an SEO consultation",
        }}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"What Makes Seek Marketing Partners Different?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p>
              At Seek Marketing Partners, we don’t just aim for higher rankings. We focus on driving measurable growth. That means more qualified traffic, better leads, and real business outcomes. Our search engine optimisation services are built on strategy, transparency, and long-term results.
            </p>
            <p>
              Every search engine optimisation strategy we deliver is tailored to the individual business we’re working with. We combine in-depth research with a deep understanding of your market to craft solutions that work specifically for your goals. You’ll always know what we’re doing and why, thanks to clear reporting and open communication. On top of this, we follow ethical SEO practises that align with search engine guidelines and avoid <a href="https://www.wordstream.com/black-hat-seo">shortcuts</a> that canyour brand.
            </p>
            <p>
              Most importantly, we stay ahead of the curve. SEO is always evolving, and so we continuously learn, test, and improve to keep your strategy performing at its best.
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to See What Strategic SEO Can Really Do?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              SEO is more than rankings—it’s the key to real business growth. At Seek Marketing Partners, we combine technical skill, creative content, and data insights to deliver professional SEO services that drive results. From local to global, our tailored strategies fit your unique goals and market.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Don’t let competitors outrank you. With us, you’re optimising for success, not just search engines. Let’s unlock your online potential and grow your business.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-3 420:px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get an SEO consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"Ready-To-See.png"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What is SEO, and why is it important?",
            answer: "SEO, or search engine optimisation, is the process of improving your website to rank higher in search engines like Google. It’s important because it helps potential customers find you easily, it drives qualified traffic, and it supports sustainable business growth. Our top-quality SEO services are designed to achieve exactly that.",
          },
          {
            question: "How long does it take to see results from SEO?",
            answer: "SEO is a long-term strategy. Typically, you’ll start seeing noticeable improvements within 3 to 6 months, but it depends on your industry, competition, and the scope of work.",
          },
          {
            question: "What’s included in your SEO services?",
            answer: "We cover everything from local SEO and on-page optimisation and content writing to off-page link building, link disavowals, technical SEO improvements, with specialist practices (such as those for local or ecommerce SEO) in the mix as well. Even better, we tailor everything we do to your business goals and needs too!",
          },
          {
            question: "Can SEO help my local business?",
            answer: "Absolutely. Local SEO improves your visibility in specific areas, driving more customers through targeted strategies like Google My Business optimisation, local citations, and location-specific content.",
          },
          {
            question: "How do you measure SEO success?",
            answer: "We focus on metrics that matter: increased organic traffic, higher search rankings for key terms, improved user engagement, and most importantly, more leads and sales for your business.",
          },
          {
            question: "Do you guarantee first-page rankings?",
            answer: "No reputable SEO agency can guarantee specific rankings because search engines control results. Instead, we promise transparent, data-driven work that delivers measurable growth over time.",
          },
          {
            question: "How do you tailor SEO strategies for different businesses?",
            answer: "Every business is unique. We analyse your industry, competition, and audience to create a custom search engine optimisation plan that fits your brand voice and growth goals, whether you’re local, national, or global.",
          },
        ]}
      />
    </Layout>
  );
};

export default seo;

export const data = graphql`
query{
  seo: wpService(slug: {eq: "search-engine-optimisation"}) {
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
`
