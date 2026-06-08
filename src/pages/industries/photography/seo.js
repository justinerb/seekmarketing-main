import React from "react";
import { Link } from "gatsby";
import Layout from "../../../components/Layout";

import InfinityList from "../../../components/InfinityList";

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

  const challengesSection = (
    <>
      <p className="text-left">
        Search Engine Optimisation (SEO) is the process of improving your website’s 
        visibility so that potential clients find you first when they search online 
        and not your competitors. Effective SEO combines technical precision with 
        creative strategy to help you rank higher, attract qualified leads, and grow 
        your photography business sustainably. 
      </p>
      <p className="text-left">
        Here’s what that involves:
      </p>
      <InfinityList 
        theme="dark"
        list={[
          { title: "On-page Optimisation:", content: "Fine-tuning every page’s titles, meta tags, and content so search engines understand your services." },
          { title: "Technical SEO:", content: "Ensuring your site loads fast, is mobile-friendly, and has a clean structure for smooth crawling and indexing." },
          { title: "Content Creation:", content: "Producing keyword-rich blog posts, service pages, and guides that showcase your photography expertise." },
          { title: "Link Building:", content: `Earning <a href="https://backlinko.com/hub/seo/backlinks">backlinks</a> from reputable sites to boost your domain authority and credibility.` },
          { title: "User Experience:", content: "Making your website intuitive, engaging, and designed to convert visitors into paying clients." },
        ]}
      />
    </>
  );
  const benefitsSection = (
    <>
      <p className="text-left">
        Search Engine Optimisation (SEO) is the process of optimising your website 
        so it ranks higher when potential clients search for services you offer. 
        Strong rankings mean more visibility, more enquiries, and ultimately more 
        bookings. A well-executed SEO strategy for photographers will therefore 
        provide sustainable growth, often a cornerstone of success for photography 
        businesses competing in crowded local markets.
      </p>
      <p className="text-left">
        Lastly, don’t forget that our photographer SEO services focus on outcomes: 
        higher-quality leads, better conversion rates, and visibility where it 
        matters most.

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
        "We assess your website’s current performance, uncovering technical issues and identifying growth opportunities.",
    },
    {
      cardNumber: "2",
      cardTitle: "Custom Strategy Development",
      content:
        "Every plan is bespoke, designed to target your niche and match your business objectives.",
    },
    {
      cardNumber: "3",
      cardTitle: "Technical SEO Upgrades",
      content:
        "From page speed to structured data, we optimise your site so search engines can read it clearly.",
    },
    {
      cardNumber: "4",
      cardTitle: "Search-Focused Content",
      content:
        "We create engaging, keyword-rich content that drives both traffic and trust.",
    },
    {
      cardNumber: "5",
      cardTitle: "Ongoing Optimisation",
      content:
        "SEO isn’t set-and-forget — we continuously refine and update your campaign for long-term success.",
    },
  ];
  const ApproachSectionCTACard = {
    content: "This 5-stage process is tried and tested, and ensures that our SEO agency doesn’t just deliver rankings — it delivers results for your photography business.",
    ctaText: "We Know You Have Questions - Ask Us Here",
  };
  const ExploreMoreSectionCards = [
    {
      title: "Organic SEO",
      content:
        "Organic SEO focuses on improving your website’s visibility in unpaid search results. For photographers, it’s a cost-effective way to attract clients who are actively searching for your services. Our photographer SEO service ensures your site earns lasting authority, consistent traffic, and long-term growth without relying on ads.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/organic-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Local SEO",
      content:
        `Local SEO service for photography brands is crucial for driving real-world bookings, because local SEO helps your photography business dominate searches in your area — think keywords like “portrait photographer near me” or “Manchester wedding photography.” We optimise your Google Business Profile, local citations, and map listings so clients in your area find you quickly.`,
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/local-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "National SEO",
      content:
        "National SEO expands your reach beyond your immediate area, positioning your photography brand across an entire nation. Whether you shoot corporate events or e-commerce products, SEO for photographers at a national level helps you compete in bigger markets and attract clients searching nationwide.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/national-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Global SEO",
      content:
        "For photographers offering services to international clients or selling imagery worldwide, Global SEO ensures visibility across different regions. With a strong SEO agency for photographers like Seek Marketing Partners behind you, borders won’t limit your reach.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/global-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "On-Page SEO",
      content:
        "On-page SEO fine-tunes individual pages on your site to perform better in search results. From optimising keywords and headings to enhancing image alt text, we ensure your pages communicate relevance clearly to both users and search engines. It’s the foundation of strong performance when it comes to SEO for photographers.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/on-page-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "Off-Page SEO",
      content:
        "Off-page SEO builds your website’s reputation beyond its own pages. Through strategic link-building, brand mentions, and partnerships, these photographer SEO services strengthen your authority so search engines see your site as a trusted source. This makes your site even more powerful and sustainable.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/off-page-seo",
      imageSrc: "SEO-services-1.png",
    },
    {
      title: "Ecommerce SEO",
      content:
        "If you sell prints, presets, or photo packages online, Ecommerce SEO helps your products stand out. We optimise product pages, descriptions, and schema markup so customers find and buy from you effortlessly. ",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/services/search-engine-optimisation/ecommerce-seo",
      imageSrc: "SEO-services-2.png",
    },
    {
      title: "SEO Content Writing",
      content:
        "Content is key when it comes to successful SEO service for photographers, and content writing is where creativity meets strategy. We craft online content like blog posts, guides, and landing pages that boost rankings while reflecting your unique photography style and written tone - building authority, driving traffic, and turning readers into paying clients.",
      classStyle: "sticky top-0 1024:static",
      buttonLink: "/content-marketing-services",
      imageSrc: "SEO-services-2.png",
    },
  ];
  const whyChooseSection = (
    <div className="flex flex-col gap-[30px] max-w-[844px]">
      <p className="text-_1626 text-white font-poppins">
        Plenty of agencies can talk about SEO for photographers. Few can back it up 
        with real expertise in industries like photography, where visuals, local 
        targeting, and technical detail collide. However, as <a href="https://seekmarketingpartners.com/digital-marketing-case-studies/pocket-creatives/" className="!text-seekred hover:!underline">this case study</a> for 
        long-time partner Pocket Creatives shows, we can talk the talk and walk the walk.
      </p>
      <p className="text-_1626 text-white font-poppins">
        We don’t offer generic packages. We build strategies that connect directly 
        to your revenue goals, bringing you more enquiries, better clients, and 
        long-term growth.
      </p>
      <p className="text-_1626 text-white font-poppins">
        If you’re ready to stop guessing and start winning, it’s time to put your 
        photography business in expert hands.
      </p>
    </div>
  );
  const ReadyToBoostContent = (
    <>
      <p className="text-_1626 text-white font-poppins font-medium">
        Work with Seek Marketing Partners to attract better clients, boost visibility, 
        and increase bookings through SEO that actually delivers results. 
      </p>
      <p className="text-_1626 text-white font-poppins font-medium">
        Our data-led strategies help photographers stand out in search and convert 
        traffic into loyal customers. 
      </p>
      <Link to="/contact" className="flex justify-center">
        <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
          Get your free SEO consultation today
        </button>
      </Link>
    </>
  );

  return (
    <Layout>
      <HeroSection
        Header="SEO for Photographers: Elevating Photography Businesses Online"
        Content={[
          "Running a photography business means being found by the right people. With most searches driven by local intent, SEO for photographers delivers consistent results.",
          "Seek Marketing Partners creates clear, data-led strategies that help photographers increase visibility, attract better clients, and grow sustainably without relying solely on referrals or social media.",
        ]}
        CTA={{ Text: "Get an SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What Is SEO?"}
        htmlContent={challengesSection}
        Image="photography1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"The Importance of SEO for Photographers"}
        htmlContent={benefitsSection}
        Image="photography2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach SEO for Photographers"}
        subHeader={[
          "Every successful campaign begins with understanding your goals, your audience, and your competition. Our tailored approach to SEO combines strategic insight with hands-on optimisation to deliver measurable results.",
          "Here’s how we do it:",
        ]}
        Cards={ApproachSectionCards}
        CTACard={ApproachSectionCTACard}
      />
      <ExploreMoreSection
        Header={"The SEO Services We Provide"}
        subHeader={
          "There are many types of SEO, and your goals determine which matter most to your success. Seek Marketing Partners provides every service listed below with expertise, precision, and measurable results, helping you focus on what drives real growth."
        }
        Cards={ExploreMoreSectionCards}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Work with Seek Marketing Partners?"}
        Content={whyChooseSection}
      />
      <ReadyToBoost
        Header={"Grow Your Photography Business with Expert SEO"}
        Content={ReadyToBoostContent}
        ImageBank={images}
        Image={"photography3.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What are the common mistakes photographers make with SEO?",
            answer: "Many photographers overlook optimising image alt texts, which creates an accessibility issue and therefore can have a significant negative impact on their pages’ ranking potential. Additionally, failing to create quality content that showcases their expertise can hinder their ability to attract potential clients. Lastly, not regularly updating their website or SEO strategy can lead to stagnation in rankings and traffic.",
          },
          {
            question: "How long does it take to see results from SEO?",
            answer: "SEO is a long-term strategy, and results can vary based on several factors, including competition, current website performance, and the effectiveness of the SEO strategy implemented. Generally, photographers may start to see improvements in organic traffic and rankings within three to six months. However, achieving significant results - such as increased bookings and enquiries - may take longer, often requiring ongoing optimisation and content updates to maintain momentum.",
          },
          {
            question: "Can I do SEO for my photography business myself?",
            answer: "While it is possible to manage SEO for your photography business on your own, it requires a solid understanding of SEO principles, tools, and best practises. Many photographers find it challenging to keep up with the ever-evolving landscape of SEO, which can lead to missed opportunities. Hiring a professional SEO agency can provide tailored strategies and save you time, allowing you to focus on your photography while experts handle the technical aspects of optimisation.",
          },
          {
            question: "What role does social media play in SEO?",
            answer: "Social media can complement your SEO efforts by driving traffic to your website and increasing brand visibility. While social media signals do not directly influence search rankings, having a strong social media presence can enhance your online reputation and lead to more backlinks, which are crucial for SEO. Engaging with your audience on platforms like Instagram and Facebook can also help you showcase your work and attract potential clients, indirectly benefiting your SEO strategy.",
          },
          {
            question: "How can I optimise my photography website for local searches?",
            answer: "To optimise your photography website for local searches, start by ensuring your Google Business Profile is fully completed and regularly updated. Use local keywords in your website content, including your location in titles, meta descriptions, and service pages. Additionally, encourage satisfied clients to leave reviews on your Google profile and other platforms. Building local citations and backlinks from reputable local websites can also enhance your visibility in local search results.",
          },
          {
            question: "What is the importance of mobile optimisation for photographers?",
            answer: "Mobile optimisation is crucial for photographers as a significant portion of users search for services on their mobile devices. A mobile-friendly website ensures that potential clients can easily navigate your portfolio, view images, and contact you without frustration. Google prioritises mobile-optimised sites in its rankings, so having a responsive design can improve your search visibility. Additionally, a positive mobile experience can lead to higher engagement and conversion rates, ultimately boosting your business.",
          },
          {
            question: "How do I measure the success of my SEO efforts?",
            answer: `Measuring the success of your SEO efforts involves tracking key performance indicators (KPIs) such as organic traffic, keyword rankings, and conversion rates. Tools like <a href="https://developers.google.com/analytics">Google Analytics</a> can provide insights into user behaviour, including how visitors interact with your site. Monitoring enquiry and booking form submissions can also help gauge the effectiveness of your SEO strategy. Regular performance reviews will allow you to adjust your tactics and ensure you are meeting your business goals.`,
          },
        ]}
      />
    </Layout>
  );
};

export default paintersDecoratorsSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "photography-seo" }) {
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
