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

const healthcarePPC = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <ServicesHeroTemplate data={{
        title: "Professional Healthcare PPC Agency That Drives Leads",
        subText: [
          "Seek Marketing Partners is a UK-based healthcare PPC agency that drives a steady flow of patient leads to your practice while maximising return on investment. We run data-driven, fully compliant campaigns that boost your online visibility and conversion rates, minimising wasted spend and improving efficiency across your campaigns. The result? Measurable growth delivered through focused, data-driven campaigns."
        ],
        button: {
          text: "Get a Free Consultation",
          link: "/contact",
        },
      }} />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhyAdvertisingSection
        header={"How Our Partnership Will Win You More Patients"}
        content={(
          <>
            <p>
              Partnering with our healthcare PPC specialists means your clinic gains new patients faster and more reliably. At Seek Marketing Partners, we design every campaign to attract high-intent patient enquiries, so you see more appointment bookings and real revenue growth faster than relying on organic marketing alone.
            </p>
            <p>
              We also understand the healthcare marketing landscape inside out. Unlike generalist agencies, we navigate the strict advertising regulations that govern healthcare ads to keep your campaigns compliant. 
            </p>
            <p>
              Our team crafts sensitive, trust-building ad copy that resonates with patients and meets all industry standards - so your ads run smoothly and deliver results, rather than getting stuck in review or disapproved for policy violations. 
            </p>
          </>
        )}
        ctaText="Get a Free Consultation"
        image="healthcareSEO2.webp"
        images={images}
      />
      <SeoServicesSection
        header="Healthcare PPC Services We Offer"
        subText={[
          "As a specialist agency, we provide expert healthcare PPC services that drive results at every stage of the patient journey, from initial awareness through to consultation bookings. Below are the core services we offer to help your practice grow through strategic paid advertising:",
        ]}
        cards={[
          {
            header: "Google Ads Management",
            content: "We manage Google Ads campaigns to place your practice prominently in search results when patients look for your services. Our data-driven strategy delivers consistent, qualified leads and a strong ROI for your healthcare business.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/google-ads-management/"
          },
          {
            header: "Bing Ads Management",
            content: "We manage Bing Ads to reach patients who search beyond Google. These targeted campaigns capture additional high-quality leads, boost conversions, and expand your healthcare brand’s presence across Microsoft’s advertising network.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/bing-advertising/"
          },
          {
            header: "Instagram Advertising",
            content: "Our Instagram ads use visual storytelling to showcase your practice. We target the right demographics to boost engagement and convert interested followers into booked appointments for your healthcare services.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/instagram-advertising/"
          },
          {
            header: "Facebook Advertising",
            content: "We create Facebook ad campaigns to engage your local community and drive patient enquiries. Each campaign is optimised to deliver measurable results and a high return on ad spend for your clinic.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/facebook-advertising/"
          },
          {
            header: "LinkedIn Advertising",
            content: "Our LinkedIn ad campaigns connect your healthcare business with professionals and organisations in the medical field. We craft targeted ads that raise your profile, build authority, and generate valuable B2B referrals for your services.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/linkedin-advertising/"
          },
          {
            header: "TikTok Advertising",
            content: "We build TikTok ad campaigns that capture attention quickly among target audiences. Our creative short-video content boosts your clinic’s visibility and supports patient awareness and enquiry generation.",
            image: "DisplayAds.png",
            buttonLink:"/services/pay-per-click/tiktok-advertising/"
          },
        ]}
        ctaText="Get a Free Consultation"
        images={images}
      />
      <PPCApproachSection
        header="Our Healthcare PPC Approach"
        subText={[
          "We execute PPC campaigns tailored specifically to your healthcare goals and target patient audience. Each campaign is closely monitored and proactively optimised for maximum ROI – ensuring your ads keep reaching the right people and driving measurable growth for your practice.",
        ]}
        images={images}
        cards={[
          {
            count: "1",
            content: "We design PPC campaigns aligned with your healthcare business goals to drive patient engagement, conversions, and tangible growth.",
            image: "globalSEO3.webp"
          },
          {
            count: "2",
            content: "Campaigns are continuously refined to improve performance, reduce wasted spend, and maximise your return on investment.",
            image: "onPageSEO2.webp"
          },
          {
            count: "3",
            content: "We leverage each advertising platform’s strengths (Google, social media, etc.) to target the right audience with precision and intent.",
            image: "onPageSEO1.png"
          },
          {
            count: "4",
            content: "Every action focuses on results, such as increasing patient leads, bookings, and brand visibility – with transparent reporting so you see exactly where your budget goes.",
            image: "nationalSEO2.webp"
          },
        ]}
        ctaText="Get a Free Consultation"
      />
      <WhyChooseSection
        header="Why Choose Seek Marketing Partners as Your Healthcare PPC Agency?"
        content={(
          <>
            <p>
              We don’t just run ads - we solve problems and drive growth. For us, PPC is more than getting clicks; it’s about delivering real patient results quickly through smart, data-driven tactics. We focus your budget on strategies designed to deliver tangible returns – no wasted spend.
            </p>
            <p>
              We combine creativity with deep healthcare insight to make your ads stand out and convert. Before launching any campaign, we audit your website and marketing funnel to uncover issues or missed opportunities. This attention to detail ensures your PPC campaigns run on a solid foundation for success from day one.
            </p>
            <p>
              Our work doesn’t stop once your ads are live. We continually refine campaigns based on real-time data and industry trends, always looking to boost performance and lower costs. By iterating at every step, we turn PPC into a sustainable, scalable source of new patients for your practice.
            </p>
          </>
        )}
        images={images}
        ctaText="Meet The Team"
        ctaLink="/about"
      />
      <WhatToDoSection
        header="Start Driving Patient Leads with PPC Today"
        content={(
          <>
            <p>
              Ready to fill your calendar with new patient appointments? Speak to our healthcare PPC experts today for a custom strategy that brings you more patients, higher returns, and measurable results. Get a free PPC consultation today!
            </p>
          </>
        )}
        ctaText1="View Our Case Studies"
        ctaLink1="/digital-marketing-case-studies"
        ctaText2="Get a Free Consultation"
        ctaLink2="/contact"
      />
      <Faqs
        faqTitle={"FAQs about Healthcare PPC"}
        faqData={[
          {
            question: "What is healthcare PPC?",
            answer: "Healthcare PPC (pay-per-click) advertising - sometimes called medical PPC – is the practice of running paid online ads for healthcare services on platforms like Google, Bing, or social media. It helps your practice appear prominently when potential patients search for the treatments or services you offer, driving targeted traffic and leads to your website.",
          },
          {
            question: "Why do healthcare providers need PPC services?",
            answer: "Competition for patient attention is high, and PPC is crucial to ensure your clinic stands out online. Effective healthcare PPC services put your message in front of people actively searching for care right now, giving you immediate visibility and an edge over relying solely on referrals or organic search.",
          },
          {
            question: "What makes Seek Marketing Partners different from other healthcare PPC agencies?",
            answer: "We pair specialised healthcare marketing knowledge with a truly data-driven approach on every campaign. Our team is Google-certified and experienced in medical advertising, so we craft compliant, high-performing ads tailored to your practice’s specific goals. We also prioritise transparency and communication – so you’ll always know how your ads are performing and why, with clear reporting and honest insights.",
          },
          {
            question: "How do you ensure healthcare PPC campaigns comply with regulations?",
            answer: `We stay up-to-date with all relevant advertising policies and healthcare industry guidelines. Before any ad goes live, we review it (and its landing page) to make sure it meets <a href="https://support.google.com/adspolicy/answer/176031?hl=en">Google Ads’ healthcare requirements</a> and UK advertising standards (like <a href="https://www.asa.org.uk/advice-and-resources/resource-library/advertising-guidance.html">ASA rules</a>). By proactively checking compliance, we prevent disapprovals or issues and keep your campaigns running smoothly.`,
          },
          {
            question: "How do you measure success in a healthcare PPC campaign?",
            answer: "At Seek Marketing Partners, we define success by the growth it brings to your practice. Key metrics we track include the number of patient enquiries or appointment bookings, click-through rates on your ads, cost per acquisition, and return on ad spend. Most importantly, we tie these metrics back to your specific objectives so you can see the real impact on your business in terms of new patients and revenue.",
          },
          {
            question: "Will PPC work for my type of healthcare practice?",
            answer: "Yes. PPC can be effective for nearly any healthcare provider – from dental clinics and private GPs to specialist surgeons and care services. We tailor each campaign to your specific services and target demographics, whether you serve a local community or a national audience. Whatever your size or niche, we adapt our approach to deliver relevant patient leads and positive ROI for you.",
          },
          {
            question: "How much budget do I need for healthcare PPC?",
            answer: "It depends on your location, competition, and goals. We generally suggest a starting budget that reflects your location, competition, and goals. We’ll help determine a level that makes sense for your practice. ",
          },
        ]}
      />
    </Layout>
  );
};

export default healthcarePPC;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "healthcare-ppc" }) {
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
