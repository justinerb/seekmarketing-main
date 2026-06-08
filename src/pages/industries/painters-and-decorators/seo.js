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
      question: "What are the key differences between local SEO and organic SEO for painters?",
      answer: "Local SEO focuses on optimising your online presence to attract customers in your specific geographic area. This includes managing your Google Business Profile and using location-based keywords. In contrast, organic SEO aims to improve your website's visibility on a broader scale, targeting a wider audience through keyword-rich content and backlinks. For painters, both strategies are essential; local SEO helps you connect with nearby clients, while organic SEO builds your overall online authority and reach.",
    },
    {
      question: "How long does it take to see results from SEO efforts?",
      answer: "The timeline for seeing results from SEO can vary significantly based on several factors, including the competitiveness of your market, the current state of your website, and the strategies implemented. Generally, you may start to see improvements in rankings and traffic within three to six months. However, achieving significant results often takes longer, as SEO is a long-term investment that requires ongoing optimisation and content development to maintain and improve your position in search results.",
    },
    {
      question: "Can I do SEO for my painting business on my own?",
      answer: "While it is possible to implement SEO strategies on your own, it can be quite challenging without a solid understanding of SEO principles and best practises. DIY SEO requires time, research, and continuous learning to stay updated with the latest trends and algorithm changes. If you have the resources, hiring a professional SEO service can save you time and ensure that your strategies are effective, allowing you to focus on your painting business while experts handle your online visibility.",
    },
    {
      question: "What role does content play in SEO for painters and decorators?",
      answer: "Content is a critical component of SEO for painters and decorators, as it helps attract and engage potential customers. High-quality, informative content can improve your website's search rankings by targeting relevant keywords and providing value to your audience. This includes blog posts, service descriptions, and guides that showcase your expertise. Additionally, well-crafted content can encourage backlinks from other websites, further enhancing your site's authority and visibility in search engine results.",
    },
    {
      question: "How can I measure the success of my SEO efforts?",
      answer: "Measuring the success of your SEO efforts involves tracking various metrics that indicate performance. Key performance indicators (KPIs) include organic traffic, keyword rankings, conversion rates, and bounce rates. Tools like Google Analytics and Google Search Console can provide insights into how users interact with your site and which keywords are driving traffic. Regularly reviewing these metrics allows you to assess the effectiveness of your SEO strategies and make necessary adjustments to improve results.",
    },
    {
      question: "What are some common SEO mistakes to avoid for painting businesses?",
      answer: "Common SEO mistakes that painters and decorators should avoid include neglecting local SEO, using irrelevant keywords, and failing to optimise website speed and mobile usability. Additionally, not regularly updating content or ignoring the importance of backlinks can hinder your SEO efforts. It's also crucial to avoid keyword stuffing, as this can lead to penalties from search engines. Focusing on quality over quantity and ensuring a user-friendly experience will help you achieve better results in your SEO strategy.",
    },
  ];

  const challengesSection = (
    <>
      <p className="text-left">
        Search Engine Optimisation is the process of improving your website’s visibility in 
        search engines like Google. For painters and decorators, this means ensuring your 
        services appear when potential customers search for professionals in their area. At 
        Seek Marketing Partners, we design SEO strategies that help you climb the rankings, 
        attract local clients, and stay ahead of competitors.
      </p>
      <p className="text-left">
        Core elements of effective SEO include:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">On-page optimisation:</span> Refining your web content, headings, and metadata to target important keywords like “SEO for painters and decorators.”</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Technical SEO:</span> Ensuring your site loads fast, is mobile-friendly, and works flawlessly behind the scenes.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Content creation:</span> Producing valuable, keyword-rich articles and landing pages that drive traffic.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">Link building:</span> Earning high-quality backlinks that boost your site’s authority and trust.</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td><span className="font-bold">User experience:</span> Designing pages that are intuitive, engaging, and conversion-focused.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
  const benefitsSection = (
    <>
      <p className="text-left">
        SEO is crucial for painters and decorators who want to generate consistent business 
        from online searches. When your potential customers look for services like yours, 
        your website needs to be visible, trustworthy, and appealing. SEO for painters and 
        decorators helps ensure your business appears towards the top of relevant search 
        results, driving more qualified leads and increasing bookings.
      </p>
      <p className="text-left">
        Key benefits of our painter and decorator SEO service include:
      </p>
      <div className="md:pl-[30px]">
        <table className="border-0">
          <tbody>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Higher visibility in local and national searches</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Increased website traffic from ready-to-buy customers</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Enhanced credibility through improved rankings</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Better conversion rates from optimised web pages</td>
            </tr>
            <tr>
              <td className="align-top">
                <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
              </td>
              <td>Long-term growth and lead generation</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-left">
        With our specialist SEO for painters, your business won’t just appear online — 
        it will stand out.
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
        "A detailed analysis to identify opportunities, technical issues, and ranking potential.",
    },
    {
      cardNumber: "2",
      cardTitle: "Custom Strategy Development",
      content:
        "A tailored plan designed around your goals, market, and target audience.",
    },
    {
      cardNumber: "3",
      cardTitle: "Technical SEO Upgrades",
      content:
        "We fix site speed, mobile performance, indexing, and all backend essentials.",
    },
    {
      cardNumber: "4",
      cardTitle: "Search-Focused Content",
      content:
        "Creation of relevant, engaging, keyword-rich content targeting painter and decorator SEO opportunities.",
    },
    {
      cardNumber: "5",
      cardTitle: "Ongoing Optimisation",
      content:
        "Continuous monitoring and improvement to maintain strong rankings and maximise ROI.",
    },
  ];
  const ApproachSectionCTACard = {
    header: "Get your painting and decorating business found online. Book a free SEO consultation today and start driving qualified leads.",
    ctaText: "We Know You Have Questions - Ask Us Here",
  };
  const ExploreMoreSectionCards = [
    {
      title: "Local SEO",
      content:
        `We optimise your <a href="https://support.google.com/business/answer/7039811?hl=en-GB">Google Business Profile</a>, local listings, and location-based content to boost visibility and attract nearby customers. Our local SEO services for painters and decorators ensure your business ranks high in local searches, builds trust, and connects directly with the right audience.`,
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/local-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "On-Page SEO",
      content:
        "We optimise your website structure, headings, titles, and images to enhance visibility and user experience. Our on-page SEO ensures your content is relevant, keyword-optimised, and engaging, while schema markup helps search engines understand your services better, improving rankings and increasing click-through rates for painters and decorators.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/on-page-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "Ecommerce SEO",
      content:
        "For painters or decorators selling tools, supplies, or related products, our ecommerce SEO enhances visibility and conversions. We optimise product pages, categories, and technical elements to improve rankings, user experience, and search performance, ensuring your online store reaches the right buyers and achieves measurable business growth.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/ecommerce-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "Organic SEO",
      content:
        "Our organic SEO services focus on long-term growth by producing valuable content, detailed keyword research, and ongoing optimisation. We create useful guides, blogs, and resources that establish your painting business as a trusted authority, improve rankings, and drive more qualified visitors to your website over time.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Off-Page SEO",
      content:
        "We improve your website’s authority through high-quality backlinks, online reputation management, and targeted outreach. Our off-page SEO strategy strengthens your digital credibility, boosts brand awareness, and earns trusted links that help your painting and decorating business rank higher and attract more customers searching for reliable local services.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/off-page-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "SEO Content Writing",
      content:
        "We craft engaging, keyword-rich content that boosts visibility and builds authority. Our SEO writing for painters and decorators attracts search traffic, highlights your expertise, and supports conversions by turning interested visitors into loyal clients through informative articles, service pages, and helpful, high-quality resources designed to inspire trust.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/content-marketing-services",
      imageSrc: "SEO-services-2.png",
    },
  ];
  const whyChooseSection = (
    <div className="flex flex-col gap-[30px] max-w-[844px]">
      <p className="text-_1626 text-white font-poppins">
        Seek Marketing Partners is the home of data-driven local SEO services in the UK, 
        built to help you dominate your area. We start with a detailed SEO audit to uncover 
        growth gaps, then execute a precise strategy combining geo-targeted keywords, 
        on-page optimisation, and citation building. As your trusted local SEO agency, 
        we track performance, adapt fast, and deliver measurable results.
      </p>
      <p className="text-_1626 text-white font-poppins">
        We stay ahead of SEO trends and <a href="https://www.techtarget.com/whatis/feature/Google-algorithms-explained-Everything-you-need-to-know">search engine algorithm updates</a>, adapting 
        strategies to maintain your painting and decorating business’s top rankings. 
        Our comprehensive approach covers every aspect of your online presence, from 
        website design and content to local SEO, providing a complete solution that 
        drives growth.
      </p>
    </div>
  );
  const ReadyToBoostContent = (
    <>
      <p className="text-_1626 text-white font-poppins font-medium">
        Boost your visibility, attract local clients, and turn traffic into enquiries 
        with Seek Marketing Partners. Our complete SEO solutions for painters and decorators 
        combine data, strategy, and hands-on optimisation to get measurable results. 
      </p>
      <p className="text-_1626 text-white font-poppins font-medium">
        Let’s build your online presence and turn searches into steady, profitable business growth.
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
        Header="SEO for Painters and Decorators: Boost Online Visibility"
        Content="SEO is essential for those aiming to grow their painters and decorators business. At Seek Marketing Partners, we understand the unique challenges painters and decorators face online. We develop tailored SEO strategies that improve your search rankings, attract more qualified leads, and increase your revenue. Read on below to find out more!"
        CTA={{ Text: "Get an SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What is SEO?"}
        htmlContent={challengesSection}
        Image="paintersAndDeco1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"What is the Importance of SEO for Painters and Decorators?"}
        htmlContent={benefitsSection}
        Image="paintersAndDeco2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How we Approach Search Engine Optimisation"}
        subHeader={[
          "At Seek Marketing Partners, our approach to SEO for painters and decorators is strategic, data-led, and results-driven. We focus on understanding your business, analysing your competitors, and crafting a plan that gets measurable outcomes. Our proven process ensures your painting and decorating website performs at its best in every area of search optimisation.",
          "That process unfolds as follows:",
        ]}
        Cards={ApproachSectionCards}
        CTACard={ApproachSectionCTACard}
      />
      <ExploreMoreSection
        Header={"Key SEO Services for Painting and Decorating Businesses"}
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
        Header={"Smart SEO Solutions to Grow Your Painting Business"}
        Content={ReadyToBoostContent}
        ImageBank={images}
        Image={"paintersAndDeco3.webp"}
      />
      <Faqs faqData={faqs} faqTitle={"Frequently Asked Questions"} />
    </Layout>
  );
};

export default paintersDecoratorsSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "painters-and-decorators-seo" }) {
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
