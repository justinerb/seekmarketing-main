import React from 'react';

import WhiteLabelHeroSection from "../../../components/Services/WhiteLabelServices/WhiteLabelHeroSection";
import WLClientDemandsSection from "../../../components/Services/WhiteLabelServices/WLClientDemandsSection";
import WhatIsWhiteLabelSection from "../../../components/Services/WhiteLabelServices/WhatIsWhiteLabelSection";
import WhiteLabelMarketingSection from "../../../components/Services/WhiteLabelServices/WhiteLabelMarketingSection";
import WLDigitalMarketingSection from "../../../components/Services/WhiteLabelServices/WLDigitalMarketingSection";
import WhyWorkWithSmpSection from "../../../components/Services/WhiteLabelServices/WhyWorkWithSmpSection";
import WLPartnersApproachSection from "../../../components/Services/WhiteLabelServices/WLPartnersApproachSection";
import ClientsExpectSection from "../../../components/Services/WhiteLabelServices/ClientsExpectSection";

import { Breadcrumb } from "../../../components/Breadcrumb";
import CallToAction from "../../../components/CallToAction";
import Layout from "../../../components/Layout";
import SEO from "../../../components/SEO/SEO";
import InfinityList from "../../../components/InfinityList";
import Faqs from "../../../components/Faqs";

import { graphql } from "gatsby";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
)

const WLSEO = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WhiteLabelHeroSection
        header={"White Label SEO Solutions from UK-based SEO Experts "}
        subText={"Proven white label SEO. Seamless delivery. Expert support for your clients."}
        ctaText={"Get in Touch"}
      />
      <Breadcrumb location={location} />
      <WLClientDemandsSection
        header={"Your clients want results."}
        subHeader={"We make sure they get them."}
        content={(
          <>
            <p>
              Running an agency means juggling deadlines, clients, and expectations. SEO shouldn’t add to the pressure. Maybe you’ve got too many projects, not enough hours, or you’re ready to scale but need an extra pair of hands.
            </p>
            <p>
              That’s where we come in. Our white label SEO reseller programme fills the gaps, supports your growth, and keeps your brand front and centre while we deliver results without stress or extra hiring.
            </p>
          </>
        )}
        ctaText={"Get a Free White Label Consultation"}
      />
      <CallToAction
        to="/contact"
        className="bg-seekblue text-white 1024:px-10 text-center xl:text-left xl:items-start"
        containerClass="3xl:px-36 xl:py-14"
        btnLabel="Request A Call From Our Team"
        btnColor="bg-seekred hover:bg-seekyellow hover:text-seekblack w-full"
        btnClass="3xl:pr-20"
        btnUpper={false}
      >
        <div className="text-_1626 3xl:pl-20">
          <p className="text-_2434 lg:text-_3545 font-farnham-text pb-3">Want Us to Give You a Call?</p>
          <p>Tight schedule? No problem. Share your details and our team will reach out when it suits you best.</p>
        </div>
      </CallToAction>
      <WhatIsWhiteLabelSection
        header={"What is White Label SEO and Why Agencies Use It"}
        content={(
          <>
            <p>
              White label SEO is when an agency outsources SEO work to a specialist team that delivers it under the agency’s brand. It lets you offer expert SEO services without hiring or managing extra staff.
            </p>
            <p>
              Agencies use it to scale faster, handle more clients, and maintain quality without stretching resources.
            </p>
            <p>
              With white label SEO, you stay in control of client relationships while experts handle the technical, creative, and reporting work behind the scenes, saving time and improving results for you and your clients.
            </p>
          </>
        )}
        ctaText={"Schedule a Call"}
        image={"white-label-image.webp"}
        images={images}
      />
      <WhiteLabelMarketingSection
        header={"How White Label Support Helps You Grow"}
        subText={"White label support helps your agency grow by filling skill gaps and boosting capacity. Here’s how partnering with us can strengthen your services, streamline delivery, and drive measurable results across every client project."}
        cards={[
          {
            title: "Easy Revenue Growth for Your Agency",
            content: "Earn more without the extra workload. We handle every SEO project from start to finish.",
          },
          {
            title: "Deliver SEO That Reflects Your Brand",
            content: "We deliver expert SEO under your name, boosting client trust.",
          },
          {
            title: "Expand Services Without Hiring",
            content: "Offer SEO instantly. No recruitment or training costs required.",
          },
          {
            title: "Scale Workload Seamlessly",
            content: "Send overflow work to us and meet every client deadline.",
          },
          {
            title: "Stay Ahead Without Training Costs",
            content: "Our experts stay ahead of SEO updates, so you don’t have to.",
          },
        ]}
        ctaContent={"Ready to scale your agency with expert UK-based white label SEO? Contact Seek Marketing Partners today and see how we can help."}
        ctaText={"Contact us"}
        ctaLink={"/contact"}
        images={images}
      />
      <WLDigitalMarketingSection
        header={"Explore Our White Label SEO Services"}
        subText={"Explore the full range of SEO services available through our white label SEO partner programme. Every service is delivered by specialists, rebranded as yours, and fully aligned with your clients’ goals and expectations."}
        cards={[
          {
            title: "Organic SEO ",
            content: "Build sustainable visibility with our organic SEO services. From keyword research and technical audits to content creation and link building, we help your clients rank naturally and stay competitive in search results without relying on paid ads.",
            link: "/services/search-engine-optimisation/organic-seo",
            image: null,
          },
          {
            title: "Off-Page SEO",
            content: "Boost your website’s authority and reputation through external optimisation techniques. We utilise link building, social media marketing, and influencer outreach to create a robust online presence and improve your search engine rankings.",
            link: "/services/search-engine-optimisation/off-page-seo",
            image: null,
          },
          {
            title: "On Page SEO",
            content: "Optimise individual web pages to rank higher and drive more relevant traffic. Our on-page SEO services include keyword optimisation, meta tags, content improvement, and ensuring a user-friendly website structure to enhance search engine visibility.",
            link: "/services/search-engine-optimisation/on-page-seo",
            image: null,
          },
          {
            title: "National SEO",
            content: "Expand your presence across the country with data-led national SEO strategies that build visibility, authority, and traffic in every key region you serve. Our national SEO approach ensures your brand is visible, consistent, and competitive across all major markets.",
            link: "/services/search-engine-optimisation/national-seo",
            image: null,
          },
          {
            title: "Content Writing Services",
            content: "Fuel your SEO strategy with expertly crafted, search-optimised content. From blogs to landing pages, our team ensures every word works toward higher rankings and stronger engagement.",
            link: "/services/content-marketing-services",
            image: null,
          },
          {
            title: "Global SEO",
            content: "Reach international audiences with multilingual and market-specific strategies that help your brand perform effectively across global markets.",
            link: "/services/search-engine-optimisation/global-seo",
            image: null,
          },
          {
            title: "AI SEO Services",
            content: "Use advanced AI tools to analyse data, identify trends, and optimise performance. Our AI-driven SEO helps you make smarter decisions, improve rankings, and stay ahead of search algorithm changes.",
            link: "#",
            image: null,
          },
          {
            title: "Enterprise SEO Services",
            content: "Designed for large organisations with complex websites, our enterprise SEO strategies enhance visibility, improve site structure, and deliver consistent growth across multiple markets and search engines.",
            link: "/services/search-engine-optimisation/enterprise-seo",
            image: null,
          },
          {
            title: "Outsource SEO Services",
            content: "Outsource your SEO to a trusted team of experts. We handle everything from audits to link building, helping your clients grow traffic, improve rankings, and deliver measurable long-term results.",
            link: "/services/search-engine-optimisation/outsource-seo",
            image: null,
          },
          {
            title: "Ecommerce SEO",
            content: "Drive more traffic and sales to your online store with specialised SEO strategies for eCommerce websites. Our services include product page optimisation, category page enhancements, and implementing SEO best practices to improve your online store’s visibility and conversion rates.",
            link: "/services/search-engine-optimisation/ecommerce-seo",
            image: null,
          },
          {
            title: "Local SEO",
            content: "Effectively target your local audience by optimising your online presence to attract more foot traffic to your physical store. We focus on local keywords and local citations to ensure your clients stands out in local search results.",
            link: "/services/search-engine-optimisation/local-seo",
            image: null,
          },
        ]}
        cardCTA={{
          content: "We’ve spent years in the agency world, so we know how demanding it can be. That’s why we built our white label programme to support your team, strengthen your service, and help you grow with confidence."
        }}
        images={images}
      />
      <WhyWorkWithSmpSection 
        header={"Why Choose Seek Marketing Partners?"}
        content={(
          <>
            <p>
              Seek Marketing Partners is a trusted white label SEO reseller, known for precision, performance, and partnership. We don’t just fulfil tasks – we deliver strategy, execution, and clarity. <b>With us, you gain:</b>
            </p>
            <InfinityList 
              theme="dark"
              list={[
                { content: "Scalable, white-labelled SEO campaigns tailored to your clients" },
                { content: "Zero client conflict—we work only behind your brand" },
                { content: "Proven strategies built on data and experience" },
              ]}
            />
            <p>You focus on the client relationship. We focus on getting their sites to rank.</p>
          </>
        )}
        ctaText={"See Our Case Studies"}
        ctaLink={"/digital-marketing-case-studies"}
        images={images}
      />
      <WLPartnersApproachSection 
        header={"The Seek Marketing Partners Approach"}
        subText={"Our approach to white label SEO is straightforward. You manage your clients. We deliver expert SEO behind the scenes."}
        cards={[
          {
            title: "We Listen",
            content: "We start by understanding your clients, your goals, and how SEO fits into your wider service offering. Our aim is to blend into your team so smoothly it feels effortless.",
            image: null,
          },
          {
            title: "We Plan",
            content: "Using performance data and competitor insights, we create tailored SEO strategies designed to meet your clients’ goals and strengthen your agency’s results.",
            image: null,
          },
          {
            title: "We Deliver",
            content: "From technical audits and on-page fixes to link building and content optimisation, we handle every task under your agency’s brand.",
            image: null,
          },
          {
            title: "We Report",
            content: "We provide branded reports with clear metrics and insights, so you can showcase results confidently and keep your clients informed.",
            image: null,
          },
          {
            title: "We Improve",
            content: "SEO never stops evolving, and neither do we. We monitor performance, refine strategies, and keep your clients’ rankings moving upward.",
            image: null,
          },
        ]}
        ctaContent={"We’re a white label SEO agency that fits into your team quietly, seamlessly, and without the drama."}
        ctaText={"Schedule a Consultation"}
        ctaLink={"/contact"}
        images={images}
      />
      <ClientsExpectSection 
        header={"Ready to Scale Smarter?"}
        content={(
          <>
            <p>
              Let Seek Marketing Partners be your behind-the-scenes white label SEO partner. Whether you’re looking to expand your service offering or free up internal capacity, we’ve got the strategy, execution, and reporting to help your agency grow.
            </p>
          </>
        )}
        ctaText={"Get a Consultation Today"}
        ctaLink={"/contact"}
        images={images}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What are white label SEO services?",
            answer: "SEO services delivered by our team, rebranded as yours. From audits to content, you manage the client relationship – we do the SEO work. It's a seamless way to offer SEO without investing in in-house delivery.",
          },
          {
            question: "Is white labelling illegal?",
            answer: "No, white labelling is not illegal. It’s a common, legitimate practice across many industries, especially marketing. As long as both parties agree to the terms and you’re transparent with your clients where necessary, it’s perfectly compliant.",
          },
          {
            question: "How much does white label SEO cost in the UK?",
            answer: "White label SEO pricing in the UK varies by scope, complexity, and campaign volume. At Seek Marketing Partners, we offer transparent and consistent pricing across all white label reseller plans to ensure predictability and value.",
          },
          {
            question: "What is a white label in marketing?",
            answer: "A white label in marketing is a product or service provided by one company that other businesses rebrand and sell as their own. In digital marketing, this often includes services like SEO, PPC, content writing, and web development delivered under the reseller’s brand.",
          },
          {
            question: "How does a white label SEO reseller model work?",
            answer: "You outsource the SEO tasks to us. We deliver everything under your brand, so it looks like your agency is doing it all. This approach helps you scale quickly without compromising on results.",
          },
          {
            question: "What makes a good white label SEO agency?",
            answer: "Look for proven expertise, reliable delivery, transparent communication, and alignment with your workflows, like what we offer at Seek Marketing Partners. The right partner works as a true extension of your team.",
          },
          {
            question: "Who benefits from white label SEO services?",
            answer: "Agencies, consultants, and multi-brand organisations that need expert SEO execution without building an internal team. It’s ideal for growth-focused businesses wanting to expand services efficiently.",
          },
        ]}
      />
    </Layout>
  );
};

export default WLSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "white-label-seo" }) {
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