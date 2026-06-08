import React from "react";
import { Link } from "gatsby";
import Layout from "../../../components/Layout";

import InfinityIcon from "../../../components/InfinityIcon";

import HeroSection from "../../../components/Services/SEOServices/HeroSection";
import ChallengesSection from "../../../components/Services/SEOServices/ChallengesSection";
import BenefitsSection from "../../../components/Services/SEOServices/BenefitsSection";
import ApproachSection from "../../../components/Services/SEOServices/ApproachSection";
import ExploreMoreSection from "../../../components/Services/SEOServices/ExploreMoreSection";
import WhyChooseSection from "../../../components/Services/SEOServices/WhyChooseSection";
import ReadyToBoost from "../../../components/Services/SEOServices/ReadyToBoost";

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

const paintersDecoratorsSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  const faqs = [
    {
      question: "What are the key differences between local and global SEO for fintech service providers?",
      answer: "Local SEO focuses on optimising a fintech company's online presence to attract customers within a specific geographic area. This includes targeting local keywords and managing Google Business Profiles. In contrast, global SEO aims to reach international audiences by creating multilingual content and adhering to various financial regulations across different countries. Both strategies are essential, but they cater to different market scopes and require tailored approaches to effectively engage their respective audiences",
    },
    {
      question: "How can fintech companies measure the success of their SEO efforts?",
      answer: "Fintech companies can measure the success of their SEO efforts through various metrics, including organic traffic, keyword rankings, conversion rates, and bounce rates. Tools like Google Analytics and Search Console provide insights into user behaviour and site performance. Additionally, tracking the number of high-quality backlinks and social shares can indicate the effectiveness of content strategies. Regular reporting and analysis help refine SEO tactics and ensure alignment with business goals.",
    },
    {
      question: "What role does content marketing play in fintech SEO?",
      answer: "Content marketing is crucial in fintech SEO as it helps establish authority and trust within the industry. By creating informative and engaging content, fintech companies can address customer pain points, explain complex financial products, and improve their search visibility. High-quality content also attracts backlinks from reputable sources, further enhancing a company's online reputation. Ultimately, effective content marketing drives organic traffic and supports lead generation efforts, making it a vital component of any fintech SEO strategy.",
    },
    {
      question: "How often should fintech companies update their SEO strategies?",
      answer: "Fintech companies should regularly review and update their SEO strategies to stay competitive in a rapidly evolving digital landscape. This includes monitoring changes in search engine algorithms, industry trends, and competitor activities. A quarterly review is recommended, but more frequent updates may be necessary if significant changes occur, such as new regulations or shifts in consumer behaviour. Continuous optimisation ensures that the SEO strategy remains aligned with business objectives and effectively addresses the needs of the target audience. However, if you enlist the help of a reputable fintech SEO agency like Seek Marketing Partners then your agency should handle all of this for you.",
    },
    {
      question: "What are the common challenges fintech companies face with SEO?",
      answer: "Fintech companies often encounter several challenges with SEO, including strict regulatory compliance, complex buyer journeys, and the need for clear communication of intricate financial concepts. Additionally, the competitive nature of the fintech sector makes it difficult to rank for high-value keywords. Maintaining user trust and security is also paramount, as any lapses can negatively impact reputation. Addressing these challenges requires a specialised approach that balances innovation with adherence to industry standards.",
    },
    {
      question: "Can SEO help fintech companies improve customer trust and engagement?",
      answer: "Yes, effective SEO for fintech service providers can significantly enhance customer trust and engagement for fintech companies. By optimising for relevant keywords and creating high-quality, informative content, companies can position themselves as industry authorities. Additionally, implementing best practices for website security and user experience fosters a sense of safety and reliability among users. Engaging content that addresses customer needs and concerns can also encourage interaction, leading to higher engagement rates and ultimately, improved customer loyalty.",
    },
  ];

  const challengesSection = (
    <>
      <p className="text-left">
        A fintech SEO agency helps financial technology companies rise above competitors by 
        improving how (and where) they appear in search results. Through a strategic blend 
        of optimisation, content creation, and data-driven improvements, the agency ensures 
        your fintech brand is visible to the right audience at the right time. At Seek 
        Marketing Partners, we tailor our SEO fintech services to each client, aligning every 
        action with your growth goals and compliance requirements.
      </p>
      <p className="text-left">
        Here’s what effective fintech SEO involves:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">On-Page Optimisation:</span> Refining website structure, tags, and content to ensure every page performs at its best.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Technical SEO:</span> Enhancing site speed, security, and indexing so search engines can easily crawl your site.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Content creation:</span> Producing expert-level articles, blogs, and landing pages that attract and educate your target audience.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Link building:</span> Securing high-quality backlinks from trusted financial publications to boost authority and ranking potential.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">User experience:</span> Designing intuitive, fast, and mobile-friendly sites that turn visitors into loyal customers.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
  const benefitsSection = (
    <>
      <p className="text-left">
        Partnering with a specialised fintech SEO agency is crucial for staying 
        competitive in a highly regulated, fast-moving industry. Financial technology 
        firms face unique SEO challenges—from compliance limitations to complex 
        buyer journeys—and require a strategic approach that balances innovation 
        with trust and authority. Seek Marketing Partners delivers SEO for fintech 
        service providers that focuses on long-term growth, transparency, and 
        measurable ROI.
      </p>
      <p className="text-left">
        Key benefits include:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Increased online visibility</span> for competitive financial keywords</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Improved trust</span> through compliant, secure SEO practices</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Higher conversion rates</span> driven by targeted, data-backed campaigns</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Ongoing adaptation</span> to evolving fintech trends and algorithms</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Expert insights</span> that position your business as a market leader</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-left">
        Our goal is simple: to help your fintech brand rank higher, convert better, and grow faster.
      </p>
      <div className="w-full flex justify-center">
        <Link to={"/contact/"} target="_self" className="w-fit">
          <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get a SEO Consultation
          </button>
        </Link>
      </div>
    </>
  );
  const ApproachSectionCards = [
    {
      cardNumber: "1",
      cardTitle: "Full Website Audit",
      content:
        "Identifying technical, on-page, and content issues holding your site back.",
    },
    {
      cardNumber: "2",
      cardTitle: "Custom Strategy Development",
      content:
        "Building a targeted SEO plan that aligns closely with your business objectives.",
    },
    {
      cardNumber: "3",
      cardTitle: "Technical SEO Upgrades",
      content:
        "Improving site structure, performance, and security for optimal search visibility.",
    },
    {
      cardNumber: "4",
      cardTitle: "Search-Focused Content",
      content:
        "Crafting high-value content that positions your brand as a fintech authority.",
    },
    {
      cardNumber: "5",
      cardTitle: "Ongoing Optimisation",
      content:
        "Continuously analysing performance and refining strategies to sustain long-term growth.",
    },
  ];
  const ApproachSectionCTACard = {
    header: "Boost visibility and leads with tailored fintech SEO. Partner with Seek Marketing Partners today to grow your online presence and achieve measurable results.",
    ctaText: "We Know You Have Questions - Ask Us Here",
  };
  const ExploreMoreSectionCards = [
    {
      title: "Organic SEO",
      content:
        "Our organic SEO services help fintech companies increase visibility by targeting high-intent keywords, creating authoritative content, and improving site clarity for complex financial topics. We fix technical issues, stay aligned with algorithm updates, and ensure your website builds trust while ranking for the financial services your audience actively searches for.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Local SEO",
      content:
        `We strengthen your fintech company’s local presence through optimised local keywords, active <a href="https://business.google.com/en-all/business-profile/">Google Business Profile</a> management, and backlinks from credible financial sites. Our team develops targeted location pages and leverages local events and media coverage to engage communities, improve visibility, and attract clients searching for fintech solutions nearby.`,
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/local-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "On-Page SEO",
      content:
        "We enhance your fintech website’s performance by improving speed, mobile usability, and security. Our on-page SEO optimises structure, clarity, and SSL implementation to boost rankings and user trust. We also create descriptive URLs and ensure every page communicates complex financial services clearly for both users and search engines.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/on-page-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "National SEO",
      content:
        "We help fintech companies expand reach across the country with content tailored to regional audiences and precise financial terminology. Our national SEO approach uses localisation techniques, competitor analysis, and strategic optimisation to build visibility in key markets and connect your brand with customers nationwide seeking trusted financial technology services.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/national-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Global SEO",
      content:
        "Our global SEO services help fintech companies reach international audiences with multilingual content, accurate financial translations, and full compliance with global regulations. We implement geo-targeting and hreflang tags to deliver precise content across markets while tracking global competitors to refine your worldwide SEO strategy and maximise cross-border visibility.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/global-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Off-Page SEO",
      content:
        "We build authority and trust for fintech brands through high-quality backlinks, media mentions, and expert collaborations. Our off-page SEO strategy amplifies visibility through reputable financial outlets, forums, and shareable resources. This helps your business earn recognition, increase organic traffic, and position your brand as a reliable fintech authority.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/off-page-seo",
      imageSrc: "SEO-services-1.png",
    },
  ];
  const whyChooseSection = (
    <div className="flex flex-col gap-[30px] max-w-[844px]">
      <p className="text-_1626 text-white font-poppins">
        Choosing Seek Marketing Partners as your fintech SEO agency means partnering 
        with experts who deeply understand fintech marketing. Here’s what we bring 
        to the table:
      </p>
      <div className="md:pl-[30px] text-white">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td><span className="font-bold">Industry Expertise:</span> We have in-depth knowledge of fintech trends and challenges.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td><span className="font-bold">Proven Success:</span> We also have a proven track record of helping leading fintech companies succeed.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td><span className="font-bold">Tailored Strategies:</span> Every plan is data-driven and built specifically for your goals.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td><span className="font-bold">Continuous Innovation:</span> We adapt to algorithm changes and evolving fintech regulations.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-white" />
              </td>
              <td><span className="font-bold">Transparent Reporting:</span> You get clear reports showing your progress and performance.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-_1626 text-white font-poppins">
        We focus on measurable growth through practical, data-led SEO strategies that 
        strengthen visibility and deliver lasting results for fintech businesses.
      </p>
    </div>
  );
  const ReadyToBoostContent = (
    <>
      <p className="text-_1626 text-white font-poppins font-medium">
        Get more visibility, enquiries, and growth with SEO built for the fintech sector. 
        Seek Marketing Partners improves your rankings, increases qualified traffic, and 
        helps turn visitors into real clients. 
      </p>
      <p className="text-_1626 text-white font-poppins font-medium">
        Our data-led process focuses on measurable results, not guesswork. If you want 
        consistent, proven growth in competitive financial markets, our fintech SEO 
        agency can help you achieve it.
      </p>
      <Link to="/contact" className="flex justify-center">
        <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
          Get an SEO Consultation
        </button>
      </Link>
    </>
  );

  return (
    <Layout>
      <HeroSection
        Header="Results-Driven Fintech SEO Agency"
        Content="The fintech market is crowded, with over 30,000 startups competing for attention. Standing out requires strategy, not luck. Seek Marketing Partners is a fintech SEO agency that helps you gain visibility, attract qualified leads, and grow with tailored SEO strategies built to deliver measurable results in the financial technology sector."
        CTA={{ Text: "Get an SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What does a Fintech SEO Agency Do?"}
        htmlContent={challengesSection}
        Image="fintech1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"How a Fintech SEO Agency Helps You"}
        htmlContent={benefitsSection}
        Image="fintech2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach SEO for Fintech Service Providers"}
        subHeader={[
          "At Seek Marketing Partners, we combine data-driven precision with industry insight to deliver tailored SEO for fintech service providers. We don’t believe in one-size-fits-all strategies — every campaign we run is built around your goals, audience, and the unique challenges of the financial technology space. Our process is designed to strengthen visibility, improve performance, and turn your website into a reliable lead-generation and revenue engine.",
          "Our proven five-stage process works as follows:",
        ]}
        Cards={ApproachSectionCards}
        CTACard={ApproachSectionCTACard}
      />
      <ExploreMoreSection
        Header={"Our SEO Services For Fintech Businesses"}
        subHeader={
          "By focusing on key areas tailored to your business needs, we create comprehensive SEO plans that ensure you reach the right audience, at the right time, with the right message. The services and tactics that we use may include some (or all) of the following:"
        }
        Cards={ExploreMoreSectionCards}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Seek Marketing Partners?"}
        Content={whyChooseSection}
      />
      <ReadyToBoost
        Header={"Ready to Grow Your Fintech Business Online?"}
        Content={ReadyToBoostContent}
        ImageBank={images}
        Image={"fintech3.png"}
      />
      <Faqs faqData={faqs} faqTitle={"Frequently Asked Questions"} />
    </Layout>
  );
};

export default paintersDecoratorsSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "fintech-seo" }) {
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
