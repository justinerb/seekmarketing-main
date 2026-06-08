import React from "react";

import ServicesHeroTemplate from "../../../components/Services/ServicesHeroTemplate";
import WhyAdvertisingSection from "../../../components/Services/PPCServices/WhyAdvertisingSection";
import SeoServicesSection from "../../../components/Services/PPCServices/SeoServicesSection";
import PPCApproachSection from "../../../components/Services/PPCServices/PPCApproachSection";
import WhyChooseSection from "../../../components/Services/PPCServices/WhyChooseSection";
import WhatToDoSection from "../../../components/Services/PPCServices/WhatToDoSection";

import Faqs from "../../../components/Faqs";
import Layout from "../../../components/Layout";
import SEO from "../../../components/SEO/SEO";
import { Breadcrumb } from "../../../components/Breadcrumb";

import { graphql } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const Ppc = ({ location, data }) => {
  const images = data.allFile.nodes;
  const serviceBasePath = (location?.pathname || "/services/pay-per-click/").replace(/\/+$/, "");
  const buildServiceLink = (servicePage) => `${serviceBasePath}/${servicePage}/`;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        //title: "Drive More Sales with our PPC Services in the UK",
        title: "Drive More Sales with our PPC Services",
        subText: [
          //"Our PPC services in the UK deliver fast growth, high conversion rates, and a strong return on investment. We’ve helped clients achieve measurable success through data-led campaigns that attract qualified leads and drive real revenue. Every ad we run is built for performance, precision, and profit.",
          "Our PPC services deliver fast growth, high conversion rates, and a strong return on investment. We’ve helped clients achieve measurable success through data-led campaigns that attract qualified leads and drive real revenue. Every ad we run is built for performance, precision, and profit.",
        ],
        button: {
          /* text: "Get a Free Consultation",
          link: "/contact", */
          text: "Explore Out PPC Services",
          link: "/services/pay-per-click#ppcServices"
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"How Our Partnership Will Win You More Customers"}
        content={(
          <>
            <p>
              Partnering with our PPC specialists means gaining fast, measurable growth. We build campaigns that target high-intent customers, maximise conversions, and deliver strong returns on investment.
            </p>
            <p>
              Every ad is designed with precision, guided by data, and optimised to drive real business results. You’ll see exactly where your budget goes and how it generates consistent, qualified leads that grow your revenue.
            </p>
            <p>
              Speak to our PPC specialists today and start turning your ad spend into predictable, profitable growth.
            </p>
          </>
        )}
        ctaText="Get a Free Consultation"
        image="PPC.png"
        images={images}
      />
      <SeoServicesSection
        header="PPC Management Services that we offer"
        subText={[
          "We provide PPC management services that drive results at every stage of the customer journey, from awareness to conversion. Explore our range of solutions below to see how we can help your business grow through paid advertising.",
        ]}
        cards={[
          {
            header: "Google Ads Management",
            content: "We create and manage Google Ads campaigns that maximise visibility, attract high-intent users, and generate consistent leads. Our data-driven approach improves ROI and ensures every click contributes to measurable business growth.",
            image: "whatweoffer5.png",
            buttonLink: buildServiceLink("google-ads-management")
          },
          {
            header: "Bing Ads Management",
            content: " We manage Bing Ads to reach audiences beyond Google. Our targeted campaigns help increase conversions, capture valuable leads, and expand your brand’s presence across Microsoft’s powerful advertising network.",
            image: "whatweoffer5.png",
            buttonLink: buildServiceLink("bing-advertising")
          },
          {
            header: "Remarketing / Retargeting Services",
            content: "We reconnect with users who’ve shown interest in your business. Our retargeting campaigns boost conversions, build trust, and keep your brand top-of-mind until customers are ready to buy.",
            image: "icon_promo.webp",
            buttonLink: "/contact"
          },
          {
            header: "Facebook Advertising",
            content: "We design Facebook ad campaigns that drive engagement, generate leads, and convert audiences. Every campaign is optimised for performance, delivering measurable results and high returns on ad spend.",
            image: "SEO-services-1.png",
            buttonLink: buildServiceLink("facebook-advertising")
          },
          {
            header: "Linkedin Advertising",
            content: "Our LinkedIn ad campaigns connect your business with decision-makers. We create professional, targeted ads that generate high-quality B2B leads and strengthen your authority within your industry.",
            image: "TextFlow.png",
            buttonLink: buildServiceLink("linkedin-advertising")

          },
          {
            header: "Tiktok Advertising",
            content: "We build TikTok ad campaigns that capture attention fast. Our creative strategies engage users, increase brand visibility, and convert views into leads through short, high-impact video content.",
            image: "icon_video.webp",
            buttonLink: buildServiceLink("tiktok-advertising")
          },
          {
            header: "Instagram Advertising",
            content: "Our Instagram ads showcase your brand visually and persuasively. We target ideal audiences, boost engagement, and turn followers into loyal customers through scroll-stopping, conversion-focused campaigns.",
            image: "icon_retainclients.webp",
            buttonLink: buildServiceLink("instagram-advertising")
          },
          {
            header: "Pinterest Advertising",
            content: "We use Pinterest Ads to reach users actively searching for ideas. Our targeted visuals drive website traffic, generate interest, and inspire action that leads to measurable conversions.",
            image: "whatweoffer2.png",
            buttonLink: buildServiceLink("pinterest-advertising")
          },
        ]}
        ctaText="Get a Free Consultation"
        images={images}
      />
      <PPCApproachSection
        header="Our Pay-Per-Click Approach"
        subText={[
          "We build PPC campaigns tailored to your goals and audience. Our team uses data analytics to study performance, refine targeting, and boost conversions. Every campaign is monitored, optimised, and adjusted for maximum ROI, ensuring your ads perform stronger, reach the right customers, and drive measurable business growth.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We design PPC campaigns aligned with your goals to drive engagement, conversions, and measurable growth.",
            image: "PPC-Approach-1.png"
          },
          {
            count: "2",
            content: "Campaigns are continuously optimised to improve performance, reduce costs, and maximise return on investment.",
            image: "PPC-Approach-2.png"
          },
          {
            count: "3",
            content: "We leverage each platform’s strengths to target the right audience with precision and intent.",
            image: "PPC-Approach-3.png"
          },
          {
            count: "4",
            content: "Every action focuses on results, increasing leads, sales, and brand visibility with transparent reporting.",
            image: "PPC-Approach-4.png"
          },
        ]}
        ctaText="Get a Free Consultation"
      />
      <WhyChooseSection
        header="Why Choose Seek Marketing Partners for PPC Advertising Services?"
        content={(
          <>
            <p>
              We don’t just run ads. We build performance. PPC is more than clicks; it’s a data-driven system built to deliver results fast. Our strategies use precise targeting, analytics, and continuous optimisation to turn ad spend into measurable growth.
            </p>
            <p>
              We combine creativity and innovation to produce campaigns that stand out and convert. Before launching, we take a deep dive into your business and website to uncover issues, opportunities, and areas for improvement.
            </p>
            <p>
              Our team focuses on results at every stage, refining campaigns through data and insight to maximise performance, strengthen conversions, and drive sustainable business growth.
            </p>
          </>
        )}
        images={images}
        ctaText="About Us"
        ctaLink="/about"
      />
      <WhatToDoSection
        header="Start Driving Results with PPC Today"
        content={(
          <p>
            Ready to turn your ad spend into real growth? Speak to our PPC specialists today and get a tailored strategy that drives more customers, stronger returns, and measurable results.
          </p>
        )}
        ctaText1="View Our Case Studies"
        ctaLink1="/digital-marketing-case-studies"
        ctaText2="Get a PPC Consultation"
        ctaLink2="/contact"
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What is PPC, and why does it matter?",
            answer:
              "PPC (pay-per-click) is a digital advertising method where you pay only for clicks. It delivers fast, targeted traffic and clear ROI, making it a powerful tool for business growth.",
          },
          {
            question: "Why are pay-per-click services important in today’s market?",
            answer:
              "Advertising is essential because it helps your brand stand out, builds awareness, and drives customer action. Effective advertising, including PPC, connects you with the right audience at the right time.",
          },
          {
            question:
              "What makes Seek Marketing Partners different from other PPC agencies in the UK?",
            answer:
              "We combine a data-driven approach with deep platform expertise. Our certified team crafts tailored strategies that align with your business goals, using the latest industry best practises.",
          },
          {
            question: "How do you measure the success of a PPC campaign?",
            answer:
              "We track key metrics like click-through rates, conversions, and return on ad spend, always linked to your specific objectives. Our clear reporting shows the real impact on your growth.",
          },
          {
            question: "Can a PPC service work for any type of business?",
            answer:
              "Yes. PPC is effective across industries and sizes, but we customise strategies to fit your audience, products, and goals—whether local, retail, or global B2B.",
          },
          {
            question: "How often do you optimise PPC campaigns?",
            answer:
              "We monitor and adjust campaigns continuously, refining bids, ad copy, keywords, and targeting to keep your ads performing at their best.",
          },
          {
            question:
              "What's the minimum budget required for an effective PPC marketing service?",
            answer:
              "While it varies, we generally suggest a minimum of £500/month for smaller businesses. Budget depends on your industry and goals, and we help ensure every pound drives results.",
          },
        ]}
      />
    </Layout>
  );
};

export default Ppc;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "what-is-ppc-advertising" }) {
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
