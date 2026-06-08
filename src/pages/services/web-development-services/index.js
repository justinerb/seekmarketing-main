import React from "react";
import Layout from "../../../components/Layout";

import WebDevHeroSection from "../../../components/Services/WebDevelopmentServices/WebDevHeroSection";
import WhatIsWebDevSection from "../../../components/Services/WebDevelopmentServices/WhatIsWebDevSection";
import WebDevBannerSection from "../../../components/Services/WebDevelopmentServices/WebDevBannerSection";
import WebDevPhilosophySection from "../../../components/Services/WebDevelopmentServices/WebDevPhilosophySection";
import WebDevServicesSection from "../../../components/Services/WebDevelopmentServices/WebDevServicesSection";
import SmpAdvantageSection from "../../../components/Services/WebDevelopmentServices/SmpAdvantageSection";
import WebDevPresenceSection from "../../../components/Services/WebDevelopmentServices/WebDevPresenceSection";
import WebDevSliderSection from "../../../components/Services/WebDevelopmentServices/WebDevSliderSection";

import InfinityList from "../../../components/InfinityList";

import { graphql } from "gatsby";
import SEO from "../../../components/SEO/SEO";
import { Breadcrumb } from "../../../components/Breadcrumb";
import { StaticImage } from "gatsby-plugin-image";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const WebDevelopment = ({ location, data }) => {
  const images = data.allFile.nodes;

  return (
    <Layout>
      <WebDevHeroSection
        header={"Award-Winning Web Development Agency"}
        subText={"Web development is essential for business growth in today’s digital landscape. At Seek Marketing Partners, we build websites designed to help businesses achieve their objectives. Discover how our web development expertise can enhance your online presence and increase your profitability."}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} />
      <WhatIsWebDevSection
        header={"What is Web Development? A Strategic Approach for Enterprise Growth"}
        content={(
          <>
            <p>Web development is more than just coding and design. It is a comprehensive process that includes strategy,
              user experience, and performance optimisation. For mid-size to large organisations, effective web
              development is important for:</p>
            <InfinityList
              list={[
                { "content": "Building brand credibility online" },
                { "content": "Enhancing operational efficiency through integrated systems" },
                { "content": "Increasing customer engagement and sales with user-friendly websites" },
                { "content": "Providing valuable data insights to support decision-making across departments" },
                { "content": "Supporting scalable growth and smooth adaptation to market changes" },
              ]}
              theme="dark"
            />
            <p>The importance of web development is huge in today’s digital-first business world. It forms the foundation of your entire online strategy, directly influencing your ability to attract, engage, and convert customers. A well-developed website functions as a 24/7 sales and marketing tool, a platform for customer support, and a hub for collecting and analysing data.</p>
          </>
        )}
        image={null}
        images={images}
      />
      <WebDevBannerSection
        header={"Seek Marketing Partners: Your Strategic Web Development Partner"}
        content={(
          <>
            <p>
              Seek Marketing Partners brings extensive experience and focuses on delivering results-driven web development solutions for enterprise clients. We use data to inform decisions, prioritise user experience, and consistently align our work with your business objectives.
            </p>
          </>
        )}
        ctaText={"Schedule a Consultation"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <WebDevPhilosophySection
        header={"Our Web Development Philosophy"}
        subText={[
          "We do more than build websites; we craft digital experiences that deliver measurable business results. Our team employs the latest technologies and industry best practices to ensure your website is visually compelling, highly functional, and optimised for conversions.",
          "We prioritise scalable architecture to ensure your digital assets can grow alongside your business, accommodating increased traffic and new features seamlessly."
        ]}
        cards={[
          {
            title: "Data-Driven Decision Making",
            content: "Utilising analytics to guide development choices and enhance user journeys.",
            image: "icon_path.webp",
          },
          {
            title: "User-Centric Design",
            content: "Creating intuitive websites that boost sales and improve customer satisfaction.",
            image: "icon_seo.webp",
          },
          {
            title: "Scalable and Future-Proof Solutions",
            content: "Building adaptable systems that grow with your business and embrace new technologies",
            image: "icon_promo.webp",
          },
          {
            title: "Continuous Optimisation",
            content: "Monitoring performance continuously and implementing improvements to maximise ROI and user satisfaction",
            image: "icon_perf.webp",
          },
        ]}
        ctaText={"About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <WebDevServicesSection
        header={"Comprehensive Web Development Services"}
        subText={"At Seek Marketing Partners, we offer a full range of web development services tailored to meet the complex needs of enterprise clients. Our services include:"}
        columns={[
          {
            title: "Maintenance & Support",
            content: [
              "We actively monitor, improve, and secure your websites to ensure they consistently deliver value and perform optimally. This includes regular updates, security patches, and performance enhancements to keep your site running smoothly and securely.",
              "Our team proactively identifies potential issues before they impact your business, minimising downtime and maximising efficiency."
            ],
          },
          {
            title: "Website Hosting",
            content: [
              "We provide scalable, secure, and high-performance hosting solutions tailored for enterprise-level websites and applications.",
              "Our hosting services support high traffic volumes, ensure fast load times, and maintain 99.9% uptime for your critical web assets.",
              "Leveraging advanced cloud infrastructure, we deliver flexibility and reliability, with comprehensive backup systems to safeguard your data."
            ],
          },
          {
            title: "E-commerce Web Development",
            content: [
              "Our e-commerce solutions are designed to deliver seamless user experiences, robust backend systems, and powerful analytics to maximise your online sales potential.",
              "We build scalable, secure, and feature-rich e-commerce platforms capable of managing complex product catalogues, multiple payment methods, and advanced inventory management systems.",
              "Our solutions integrate with your existing CRM and ERP systems, providing a unified view of your business operations and customer interactions.",
            ],
          },
          {
            title: "Website Migration",
            content: [
              "We specialise in complex website migrations, ensuring data integrity, SEO preservation, and improved functionality throughout the process.",
              "Our migration services include thorough planning, careful execution, and post-migration optimisation to ensure your new site outperforms the previous one from day one.",
              "We develop comprehensive migration strategies that minimise downtime, preserve your search engine rankings, and enhance your site’s overall performance and user experience."
            ],
          },
          {
            title: "Web Design",
            content: [
              "Great web development goes hand-in-hand with exceptional web design. Our design services include:",
              `<b>Responsive Web Design:</b><br/>Creating flexible layouts that deliver an optimal viewing experience across all devices and screen sizes`,
              `<b>Custom Web Design:</b><br/> Developing unique, brand-aligned designs that differentiate you from competitors and engage your target audience`,
              `<b>E-commerce Web Design:</b><br/>Designing intuitive, conversion-focused online stores that boost sales and enhance customer experience`,
            ],
          },
        ]}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
      />
      <WebDevSliderSection
        header={"Leveraging the Right Platform for Your Success"}
        subText={"At Seek Marketing Partners, we have deep expertise across a range of leading web development platforms, allowing us to choose the best solution for each client's unique needs."}
        cards={[
          {
            id: 1,
            title: "Wordpress",
            description:
              "For WordPress’s migrations, we handle everything from full-site crawls to permalink restructuring and schema continuity. Our team ensures posts, pages, taxonomies, and media assets retain their search equity. Whether you’re moving to or from WordPress, we build a stable technical bridge that protects rankings and site authority.",
            image: "slider-wordpress.webp",
            imageBg: "#3958E5",
            isCenter: true,
          },
          {
            id: 2,
            title: "Shopify",
            description:
              "We leverage Shopify’s robust features to create customised, high-performance online stores capable of handling enterprise-level traffic and transactions. Our Shopify expertise enables us to build complex, feature-rich e-commerce solutions that meet demanding business requirements. We utilise Shopify’s extensive app ecosystem and custom development capabilities to deliver unique functionalities tailored to your specific needs",
            image: "slider-shopify.webp",
            imageBg: "#95BF47",
          },
          {
            id: 3,
            title: "Magento",
            description:
              "For businesses requiring advanced e-commerce capabilities, our Magento expertise enables us to build sophisticated online stores with complex product catalogues, multi-store setups, and advanced B2B features. We utilise Magento’s powerful architecture to create highly customised e-commerce solutions capable of managing large inventories, complex pricing structures, and intricate business logic.",
            image: "slider-magento.webp",
            imageBg: "#4D4D4D",
          },
          {
            id: 4,
            title: "Wix",
            description:
              "For projects requiring a quick turnaround without compromising quality, our Wix expertise enables us to create polished, functional websites efficiently. We leverage Wix’s advanced features to deliver customised solutions that meet enterprise-level standards. Our team utilises Wix’s Velo platform for sophisticated customisation and enhanced functionality, bridging the gap between rapid development and tailored solutions.",
            image: "slider-wix.webp",
            imageBg: "#1C1C1C",
          },
          {
            id: 5,
            title: "Gatsby",
            description:
              `We use Gatsby to build lightning-fast, secure, and scalable web applications that deliver superior user experiences and performance. Gatsby’s static site generation capabilities enable us to create highly optimised sites that load instantly and offer excellent SEO benefits. By combining Gatsby with headless CMS solutions, we deliver content-rich sites with the speed and security of static generation.`,
            image: "slider-gatsbyjs.webp",
            imageBg: "#663399",
          },
          {
            id: 7,
            title: "Instagram Marketing",
            description:
              "Instagram excels at visual storytelling and connecting with audiences on a personal level. We create" +
              " stunning, brand-aligned content that resonates with your followers and encouragesinteraction. <br/><br/>" +
              "Our Instagram marketing includes<br/><br/>" +
              "&#10687;&nbsp; Managing posts, Stories and Reels<br/>" +
              "&#10687;&nbsp; Maintaining influencer collaborations to boost engagement and brand awareness.<br/><br/>" +
              "By analysing audience insights and platform trends, we continuously refine your Instagram strategy to" +
              " maximise reach and conversion.",
            image: "slider-instagram.webp",
            imageBg: "#BA06EC",
          },
          {
            id: 8,
            title: "X (formerly Twitter Marketing)",
            description:
              "Twitter or X is ideal for real-time engagement and building brand voice.<br/><br/>" +
              "Our X/Twitter marketing services focus on<br/><br/>" +
              "&#10687;&nbsp; Creating compelling<br/>" +
              "&#10687;&nbsp; Timely content<br>" +
              "&#10687;&nbsp; Managing influencer collaborations to amplify your reach.<br/><br/>" +
              "We use targeted campaigns to engage relevant audiences, monitor" +
              " conversations, and respond quickly to trends and customer feedback.<br/><br/>This dynamic approach helps" +
              " your brand stay visible, relevant, and connected with your community.",
            image: "slider-x.webp",
            imageBg: "#000000",
          },
          {
            id: 9,
            title: "Facebook Marketing",
            description:
              "Facebook remains a powerhouse for reaching broad and diverse audiences.<br/><br/>" +
              "Our Facebook marketing services focus on:<br/><br/>" +
              "&#10687;&nbsp; Creating engaging content<br/>" +
              "&#10687;&nbsp; Managing your page<br/>" +
              "&#10687;&nbsp; Running targeted ad campaigns that drive qualified leads and conversions.<br/><br/>" +
              "We leverage Facebook’s advanced targeting tools to connect your brand with the right demographics," +
              "interests, and behaviours.<br/><br/>" +
              "Additionally, we build vibrant online communities through active engagement and timely responses, helping" +
              " to foster loyalty and brand advocacy.",
            image: "slider-facebook.webp",
            imageBg: "#1977F3",
          },
          {
            id: 10,
            title: "TikTok Marketing",
            description:
              "TikTok is the fastest-growing platform for reaching younger, highly engaged audiences through creative," +
              " short-form video content.<br/><br/>Our TikTok marketing services focus on<br/><br/>" +
              "&#10687;&nbsp; Developing unique strategies<br/>" +
              "&#10687;&nbsp; Producing authentic content that highlights your brand’s personality and values.<br/><br/>" +
              "We leverage TikTok’s trends and algorithm to maximise visibility and engagement, helping your " +
              "business connect with new audiences in a fresh, impactful way.",
            image: "slider-tiktok.webp",
            imageBg: "#000",
          },
          {
            id: 11,
            title: "LinkedIn Marketing",
            description:
              "For B2B enterprises and professional services, LinkedIn is the go-to platform.<br/><br/>" +
              "Our LinkedIn marketing approach includes<br/><br/>" +
              "&#10687;&nbsp; Optimising your company profile<br/>" +
              "&#10687;&nbsp; Crafting thought leadership content<br/>" +
              "&#10687;&nbsp; Executing precise ad campaigns that reach decision-makers and industry influencers.<br/><br/>" +
              "We specialise in keyword optimisation, video marketing, and influencer partnerships to position your " +
              "brand as a market leader.<br/><br/>Our data-driven strategies ensure your LinkedIn presence generates " +
              "meaningful connections and drives business growth.",
            image: "slider-linkedin.webp",
            imageBg: "#0A66C2",
          },
        ]}
        ctaText={"Get a Web Development Consultation"}
        ctaLink={"/contact"}
        images={images}
      />
      <SmpAdvantageSection
        header={"The Seek Marketing Partners Advantage in Web Development"}
        subText={"What sets us apart in web development? Here’s why enterprise clients choose Seek Marketing Partners:"}
        cards={[
          {
            title: "Data-Driven Strategy and Execution",
            content: "Every decision we make is backed by data and analytics, ensuring your web development project delivers measurable results and ROI. We use advanced analytics tools to track user behaviour, optimise conversion paths, and continuously improve your site’s performance. Our data-driven approach includes A/B testing, user flow analysis, and predictive modelling to inform design and functionality decisions.",
            image: "web-dev-datadriven.webp",
          },
          {
            title: "Seamless Integration with Digital Marketing",
            content: "Our web development services are designed to align seamlessly with your broader digital marketing strategy, creating a cohesive and powerful online presence. We ensure your website is not merely a standalone asset but a central hub for all your digital marketing efforts, from SEO to social media marketing. This integrated approach maximises the impact of your marketing investments and delivers a consistent user experience across all digital touchpoints.",
            image: "web-dev-marketing.webp",
          },
          {
            title: "Focus on User Experience and Conversion Optimisation",
            content: "We prioritise creating intuitive, engaging user experiences that guide visitors towards desired actions, maximising conversions and business impact. Our designs are not only visually appealing but strategically crafted to drive conversions and achieve your business goals. We employ advanced UX research techniques, including user testing, heatmapping, and behavioural analysis, to create interfaces that resonate with your target audience and encourage desired actions.",
            image: "web-dev-conversion.webp",
          },
          {
            title: "Scalability and Future-Proofing",
            content: "Our solutions are built to grow with your business, incorporating flexible architectures and forward-thinking technologies to ensure long-term value. We design and develop with scalability in mind, ensuring that your website can handle increased traffic and functionality as your business grows. This includes considerations for future integrations, expansions into new markets, and adoption of emerging technologies.",
            image: "web-dev-proofing.webp",
          },
          {
            title: "Ongoing Performance Optimisation",
            content: "We do not simply launch and forget. Our team continuously monitors, analyses, and optimises your web assets to ensure optimal performance and results. Using advanced performance monitoring tools, we identify and address issues before they impact your business, ensuring your site consistently operates at peak efficiency. This includes regular security audits, performance benchmarking, and proactive updates to keep your site at the forefront of web technologies.",
            image: "web-dev-perfopt.webp",
          },
        ]}
        ctaTitle={"Digital Strategies That Deliver Results"}
        ctaContent={(
          <>
            <p>At Seek Marketing Partners, we don’t focus on vanity metrics or vague promises. Our work consistently delivers measurable, enterprise-level impact—whether that means doubling global keyword rankings, reducing cost-per-acquisition, or driving thousands more qualified users to high-converting pages.</p>
            <p>We’ve helped brands achieve:</p>
            <InfinityList 
              list={[
                {"content": "Over 400% increases in Google search visibility"},
                {"content": "12-fold improvements in page-one keyword rankings"},
                {"content": "Up to 31,000% growth in total keywords ranked globally"},
                {"content": "Significant uplifts in conversion rates and online sales"},
                {"content": "Major reductions in wasted ad spend"},
              ]}
              theme="light"
            />
            <p>These aren’t hypotheticals—they’re outcomes we’ve delivered for real businesses across SaaS, ecommerce, B2B, and non-profit sectors.</p>
          </>
        )}
        ctaText={"View Our Case Studies"}
        ctaLink={"/digital-marketing-case-studies"}
        images={images}
      />
      <WebDevPresenceSection
        header={`Improve Your Digital Presence <br className="hidden xl:block" />with Seek Marketing Partners`}
        content={(
          <>
            <p>
              Having a strong web presence is crucial for enterprise organisations to drive growth, enhance efficiency, and maintain a competitive advantage. Seek Marketing Partners brings the expertise, strategic insight, and results-focused approach needed to transform your web development projects into powerful business assets.
            </p>
            <p>
              From custom e-commerce solutions to complex web applications, our team handles the most challenging web development projects. We do more than build websites; we craft digital experiences that deliver measurable business outcomes. Our commitment to data-driven decision-making, user-centric design, and continuous optimisation ensures your web presence remains a valuable asset well beyond launch.
            </p>
          </>
        )}
        ctaText1={"Explore Our Web Development Services"}
        ctaLink1={"#webServices"}
        ctaText2={"Get a Web Development Consultation"}
        ctaLink2={"/contact"}
      />
    </Layout>
  );
};

export default WebDevelopment;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "web-development-services" }) {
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
