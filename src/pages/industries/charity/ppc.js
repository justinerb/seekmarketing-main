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

const charityPPC = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Charity PPC Services That Drive Donations",
        subText: [
          "At Seek Marketing Partners, we offer results-driven charity PPC services to help UK charities, nonprofits, and foundations maximise their impact online. We drive more donations, event sign-ups, and awareness through strategic pay-per-click campaigns tailored for tight budgets. Your ad spend is focused on engaging the right supporters and delivering real results for your cause.",
        ],
        button: {
          text: "Get a Free Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"Maximising Impact on Limited Budgets"}
        content={(
          <>
            <p>
              For many charities, budgets are limited – but that doesn’t mean your results have to be. As a specialist agency, we focus on PPC for charities that need to make every click count. By using cost-effective strategies and careful targeting, we ensure your ads reach people most likely to donate or get involved. 
            </p>
            <p>
              Our expert team leverages free opportunities like <a href="https://www.google.com/grants/">Google Ad Grants</a> and low-cost channels to stretch your budget further. We constantly refine campaigns to eliminate wasteful spend and focus on what truly matters: driving donations, recruiting volunteers, and amplifying your mission.
            </p>
          </>
        )}
        ctaText="Get a Free Consultation"
        image="charityPPC01.webp"
        images={images}
      />
      <SeoServicesSection
        header="Charity PPC Services We Offer"
        subText={[
          "At Seek Marketing Partners, we offer a comprehensive range of PPC management solutions to help your charity reach donors and supporters across the web. Our team will craft a multi-channel strategy that suits your goals and resources. Explore some of our key charity PPC services below:",
        ]}
        cards={[
          {
            header: "Google Ads Management",
            content: "We manage Google Ads (including grant accounts) to maximise your charity’s visibility on search engines. Our data-driven approach targets relevant keywords so you connect with potential donors at the exact moment they’re searching, driving meaningful traffic and donations to your site.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/google-ads-management/"
          },
          {
            header: "Bing Ads Management",
            content: "We run Microsoft (Bing) Ads to capture searches beyond Google. Bing often offers less competition than Google, which can result in more cost-efficient clicks for many charities. It’s a savvy way to expand your reach and secure more conversions from every ad pound.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/bing-advertising/"
          },
          {
            header: "TikTok Advertising",
            content: "We build We build creative TikTok ad campaigns to tap into viral trends and younger demographics. By sharing your cause through short, engaging videos, we spark interest and awareness among a new generation of supporters – inspiring them to get involved and support your charity. ad campaigns that capture attention quickly among target audiences. Our creative short-video content boosts your clinic’s visibility and supports patient awareness and enquiry generation.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/tiktok-advertising/"
          },
          {
            header: "Facebook Advertising",
            content: "We design targeted Facebook ad campaigns to engage a broad audience of supporters. From awareness drives to fundraising appeals, we utilise Facebook’s extensive reach and precise targeting to rally supporters, build your community, and drive online donations or event sign-ups.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/facebook-advertising/"
          },
          {
            header: "LinkedIn Advertising",
            content: "Our LinkedIn ads help your charity connect with professionals and corporate partners. We target decision-makers and organisations likely to support your mission. This approach builds relationships with corporate sponsors, attracts skilled volunteers, and opens doors to grants or sponsorship opportunities.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/linkedin-advertising/"
          },
          {
            header: "Instagram Advertising",
            content: "We create eye-catching Instagram ads that tell your charity’s story visually. By leveraging compelling images and video, we engage younger audiences and inspire them to support your mission. Every Instagram campaign is optimised to boost your cause’s visibility and turn followers into active donors.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/instagram-advertising/"
          },
        ]}
        ctaText="Get a Free Consultation"
        images={images}
      />
      <PPCApproachSection
        header="Our Approach to PPC for Charities"
        subText={[
          "We design PPC campaigns around your charity’s unique goals and audience. Our team uses data analytics to continually study performance, refine targeting, and improve ad copy. Every campaign is closely monitored and optimised to improve ROI and drive measurable results for your cause. ",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We shape campaigns around your priorities – donations, volunteers, event sign-ups, or awareness – so every ad has a clear job to do.",
            image: "globalSEO3.webp"
          },
          {
            count: "2",
            content: "We test, refine, and reallocate budget to what performs, cutting wasted spend and pushing more value out of every pound.",
            image: "onPageSEO2.webp"
          },
          {
            count: "3",
            content: "We use each platform’s strengths to reach the right people with precision and intent – search for demand, social for storytelling, retargeting for follow-through.",
            image: "onPageSEO1.png"
          },
          {
            count: "4",
            content: "Every action is tied to outcomes: more donations, more sign-ups, and stronger visibility, backed by transparent reporting you can actually use.",
            image: "nationalSEO2.webp"
          },
        ]}
        ctaText="Get a Free Consultation"
      />
      <WhyChooseSection
        header="Why Choose Seek Marketing Partners as Your Charity PPC Agency?"
        content={(
          <>
            <p>
              We don’t just run ads – we rally support. Our specialist team treats PPC as a data-driven way to accelerate your mission, using precise targeting, analytics, and ongoing optimisation to turn ad spend into real growth in donations and engagement. 
            </p>
            <p>
              We pair creative storytelling with deep nonprofit insight, taking the time to understand your mission, audience, and website before building a tailored strategy. Nothing is off-the-shelf – every campaign is designed to fit your cause and deliver meaningful results.
            </p>
            <p>
              We provide transparent reporting so you see exactly how each ad is boosting awareness and delivering donations. With us as your charity PPC agency, you get a partner who treats your cause as their own and is dedicated to driving sustainable support for your mission.
            </p>
          </>
        )}
        images={images}
        ctaText="Meet The Team"
        ctaLink="/about"
      />
      <WhatToDoSection
        header="Start Driving Donations with PPC Today"
        content={(
          <>
            <p>
              Ready to turn your charity’s ad spend into real impact? Speak to our PPC specialists today for a tailored campaign strategy that brings in more donors, greater awareness, and measurable results for your cause. Let’s work together to fuel your mission and drive the donations that make a difference.
            </p>
          </>
        )}
        ctaText1="View Our Case Studies"
        ctaLink1="/digital-marketing-case-studies"
        ctaText2="Get a Free Consultation"
        ctaLink2="/contact"
      />
      <Faqs
        faqTitle={"FAQs about Charity PPC"}
        faqData={[
          {
            question: "What is PPC, and why does it matter for charities?",
            answer: "PPC, also known as pay-per-click, is a form of online advertising where you pay only when someone clicks your ad. It delivers fast, targeted traffic and measurable impact, which is invaluable for charities. PPC lets your organisation boost visibility, attract new donors and volunteers, and raise more funds quickly by reaching the right people who are interested in your cause.",
          },
          {
            question: "Why are PPC services important for nonprofits today?",
            answer: `<a href="https://wfanet.org/about-wfa/our-priorities/the-value-of-advertising">Advertising</a> is essential in today’s digital landscape to help your charity stand out and inspire action. PPC services ensure your campaigns reach the right audience at the right time. By investing in PPC, nonprofits can significantly increase awareness, compete for attention online, and drive supporter engagement even in a crowded space – all in a cost-controlled way.`,
          },
          {
            question: "What makes Seek Marketing Partners different from other charity PPC agencies in the UK?",
            answer: "We offer a truly data-driven, tailored approach with a personal touch. Our team has experience in the nonprofit sector and uses the latest best practices to craft campaigns aligned with your specific goals. We’re also a friendly, no-nonsense bunch, dedicated to maximising your results. You’ll get an honest partnership focused on ROI and impact.",
          },
          {
            question: "How do you measure the success of a charity's PPC campaign?",
            answer: "We track key metrics tied to your objectives – such as click-through rates, conversion rates (e.g. donations or sign-ups), cost per conversion, and return on ad spend. More importantly, we look at the real-world impact, like how many donations or actions resulted from the ads. Our transparent reports show exactly how your campaigns are performing and the difference they’re making for your charity’s mission.",
          },
          {
            question: "Can PPC help any charity or nonprofit organisation?",
            answer: "Yes. PPC can be effective for charities of all sizes and types – from small local nonprofits to large international NGOs. We customise each campaign to fit your audience, region, and goals. Whether you’re focused on a community project or a global cause, pay-per-click advertising can connect you with people who care about your mission and encourage them to support it.",
          },
          {
            question: "How often do you optimise PPC campaigns?",
            answer: "We monitor and adjust your campaigns continuously. That means we’re frequently tweaking bids, refining keywords, updating ad copy, and adjusting targeting. This proactive optimisation ensures your ads stay effective and cost-efficient over time. By responding to the data in real time, we keep your campaigns performing at their best and quickly address any opportunities to improve results.",
          },
          {
            question: "What is Google Ad Grants, and can you manage it for us?",
            answer: "Google Ad Grants is a programme that provides eligible charities with up to $10,000 USD per month in free Google Search advertising. It’s an amazing opportunity for nonprofits to get their message out without using their own budget. Yes, we have experience managing Google Ad Grant accounts. We’ll handle the application (if you haven’t got the grant yet), ensure your campaigns comply with Google’s requirements, and optimise the grant funds so your charity gets the maximum benefit in free ads every month.",
          },
          {
            question: "What’s the minimum budget required for an effective charity PPC campaign?",
            answer: "It really depends on your goals and channels. The good news is that even a modest budget can yield results when spent wisely. Many small charities start seeing impact with a few hundred pounds per month in paid advertising. Plus, if you’re eligible for the Google Ad Grant, you’ll have up to $10,000 USD per month in free Google Search advertising. We’ll work with whatever budget you have and make sure every pound drives value for your cause.",
          },
        ]}
      />
    </Layout>
  );
};

export default charityPPC;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "charity-ppc" }) {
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
