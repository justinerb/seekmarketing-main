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

const saasSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="SaaS SEO Services That Drive Sustainable Growth"
        Content="Struggling to scale your SaaS platform through organic search? You’re not alone. The SaaS sector is competitive, customer acquisition costs keep rising, and paid channels only get you so far. That’s why more software companies are investing in SaaS SEO services, because organic visibility delivers consistent trial sign-ups, lower churn, and predictable growth."
        CTA={{ Text: "Get an SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What is SEO?"}
        htmlContent={(
          <>
            <p className="text-left">
              Search Engine Optimisation (SEO) is the process of improving your website so it appears higher in search engine results, where your customers are already looking.
            </p>
            <p className="text-left">
              For SaaS companies, SEO goes beyond keywords. It’s about understanding user intent, optimising every page for conversions, and creating content that positions your software as the go-to solution. The right SaaS SEO service can turn your website into a lead-generating asset that drives sustainable growth.
            </p>
          </>
        )}
        Image="saasSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"The Core Benefits of a SaaS SEO Service"}
        htmlContent={(
          <>
            <p className="text-left">
              When executed correctly, a SaaS-specific SEO strategy transforms your business outcomes by delivering the following:
            </p>
            <InfinityList 
              theme="dark"
              list={[
                { title: "Higher Organic Visibility:", content: "Your product and feature pages rank for high-value terms." },
                { title: "Better Leads:", content: "Traffic comes from prospects who are already aware of their problems and seeking solutions." },
                { title: "Lower Acquisition Costs:", content: "Organic growth reduces reliance on expensive paid ads." },
                { title: "Improved Retention:", content: "SEO fuels self-service onboarding and customer education." },
                { title: "Stronger Authority:", content: "High rankings build credibility with decision-makers." },
              ]}
            />
            <p className="text-left">
              Seek Marketing Partners’ SaaS SEO focuses on developing predictable pipelines of qualified users. That’s the growth mindset we apply to every client.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get an SEO Consultation
                </button>
              </Link>
            </div>
          </>
        )}
        Image="saasSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach SEO"}
        subHeader={[
          "At Seek Marketing Partners, we take a strategic, data-driven approach to SEO that aligns with your product’s lifecycle and customer journey.",
          "Here’s how we do it:",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Research & Analysis",
            content:
              "We start with in-depth keyword and competitor research to uncover high-intent opportunities that align with your SaaS goals.",
          },
          {
            cardNumber: "2",
            cardTitle: "Technical Optimisation",
            content:
              "Our team audits and enhances your site’s technical foundation to ensure it’s fast, crawlable, and structured for SEO success.",
          },
          {
            cardNumber: "3",
            cardTitle: "On-Page Refinement",
            content:
              "We optimise elements like content, headings, metadata, and content layout so your most important pages perform at their peak.",
          },
          {
            cardNumber: "4",
            cardTitle: "Content Strategy",
            content:
              "Our SaaS SEO consultants create and optimise content that speaks to user pain points, drives engagement, and converts.",
          },
          {
            cardNumber: "5",
            cardTitle: "Performance Tracking",
            content:
              "Finally, we measure everything. From rankings to conversions, we use analytics to fine-tune your SaaS SEO and maximise ROI.",
          },
        ]}
        CTACard={{
          content: "The result? Scalable organic traffic that fuels consistent demos, trials, and subscriptions — exactly what your SaaS product needs.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Our SEO Services"}
        subHeader={
          "SEO isn’t a single task or goal. It covers many areas that work together to improve your rankings. Our approach is shaped by your business objectives, combining key strategies that strengthen visibility, authority, and long-term performance across search results"
        }
        Cards={[
          {
            title: "Organic SEO",
            content:
              "Our Organic SEO campaigns are built for long-term growth. We optimise your website to attract and convert users naturally, without relying on paid ads. Through high-intent keywords, technical precision, and conversion-focused content, our SAAS SEO service will help you reach decision-makers right when they’re searching for solutions like yours.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Local SEO",
            content:
              `Local SEO helps SaaS companies with physical offices or regional presence capture visibility in their key markets. We optimise your Google Business Profile, <a href="https://www.searchenginejournal.com/citations-local-seo-guide/347380/" className="text-seekred hover:underline">local citations</a>, and regional content so prospects can easily find and trust your brand. As your SAAS SEO agency, we ensure you stand out wherever your customers are searching.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "National SEO",
            content:
              "National SEO expands your visibility across the entire country, helping your SaaS attract clients in every major market. We target competitive, high-volume keywords and refine your site architecture to strengthen authority and reach. With our SaaS SEO services, your platform becomes the top choice nationwide — not just locally.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/national-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Global SEO",
            content:
              "If you’re scaling internationally, our Global SEO strategy helps you reach new territories with the right language, targeting, and technical setup. From hreflang optimisation to cultural keyword research, our SaaS SEO consultants ensure your brand resonates across borders and ranks wherever your users are.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/global-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              `On-Page SEO focuses on optimising the elements your users and Google see — titles, headings, copy, and <a href="https://www.semrush.com/blog/meta-tag/" className="text-seekred hover:underline">metadata</a>. We fine-tune every page for readability, speed, and conversions, ensuring your SAAS SEO services deliver a website that both ranks well and drives sign-ups.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "Authority and trust are built beyond your site. Our Off-Page SEO strategy leverages quality backlinks, digital PR, and brand mentions to strengthen your domain’s credibility. As a results-driven SAAS SEO agency, we build sustainable visibility that withstands algorithm changes.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Ecommerce SEO",
            content:
              "For SaaS platforms offering digital products or subscriptions online, Ecommerce SEO ensures your sales funnel performs flawlessly. We optimise category structures, product pages, and schema to drive qualified traffic that converts. Our SaaS SEO consultants combine user experience and technical SEO to maximise ROI.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/ecommerce-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "SEO Content Writing",
            content:
              "Our expert content team crafts keyword-rich, audience-focused copy that builds authority and drives conversions. From blog posts to product guides, our SaaS SEO service produces content that speaks to user pain points, nurtures leads, and supports your overall marketing goals.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Seek Marketing Partners for SaaS SEO Services?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Many SaaS SEO agencies can run campaigns. Few can integrate SEO strategy with the complexities of SaaS growth cycles. At Seek Marketing Partners, we combine data-led insights, technical expertise, and product-led content to deliver outcomes, and not just traffic.
            </p>
            <p className="text-_1626 text-white font-poppins">
              When you work with us, you’re not buying tactics. You’re partnering with a team that acts as your SaaS SEO consultant, a troubleshooter, and growth partner. We’ve built strategies for enterprise-level organisations with multiple products and brands under one roof.
            </p>
            <p className="text-_1626 text-white font-poppins">
              You know you need SEO. The only question left is: who do you trust to execute it properly?
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Get More Trials and Subscriptions with Expert SaaS SEO"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Turn your website into a reliable source of demos, trials, and subscriptions. Our SaaS SEO team focuses on strategies that create consistent visibility, attract qualified users, and convert interest into revenue.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Stop guessing what works and start growing with confidence. Book your SaaS SEO consultation today to unlock sustainable, measurable growth.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get an SEO Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"saasSEO3.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "How long does it take to see results from a SaaS SEO service?",
            answer: "The timeline for seeing results from SaaS SEO service can vary significantly based on several factors, including the competitiveness of your industry, the current state of your website, and the specific strategies implemented. Generally, you may start to see improvements in organic traffic and rankings within three to six months. However, achieving substantial growth in trials and subscriptions often takes longer, as it requires ongoing optimisation and content development to build authority and trust.",
          },
          {
            question: "Can SaaS SEO help with customer retention?",
            answer: "Yes, SaaS SEO can significantly enhance customer retention. By optimising content that educates users and supports self-service onboarding, you can improve the overall user experience. This includes creating resources that address common pain points and questions, which helps users get the most out of your software. When customers feel supported and informed, they are more likely to remain engaged and continue their subscriptions, reducing churn rates",
          },
          {
            question: "What role does content play in SaaS SEO?",
            answer: "Content is a cornerstone of SaaS SEO, as it not only drives organic traffic but also engages and converts potential customers. High-quality, keyword-rich content that addresses user pain points and provides valuable insights can position your software as a trusted solution. This includes blog posts, product guides, and educational resources that enhance user understanding and experience, ultimately leading to higher conversion rates and customer loyalty.",
          },
          {
            question: "How can I measure the success of my SaaS SEO efforts?",
            answer: [
              "Honestly, the most convenient way to do this is to let us do it - we’ll be doing it anyway if you partner with us, and reporting back to you regularly as regards performance, and next steps based on that performance. However, you’ll have access to all the dashboards and readouts too, so if you want to take a more proactive role, you can.",
              "Measuring the success of your SaaS SEO efforts involves defining and tracking various key performance indicators (KPIs) - for example, organic traffic growth, keyword rankings, conversion rates, and the number of trials or demos generated. Additionally, using analytics tools to monitor user behaviour on your site can provide insights into how well your content and optimisation strategies are performing. Lastly, regularly reviewing these metrics (as we’ll be doing) allows for data-driven adjustments to your SEO strategy.",
            ],
          },
          {
            question: "Is local SEO important for SaaS companies?",
            answer: "Local SEO can be crucial for SaaS companies with a physical presence or those targeting specific regional markets. By optimising your Google Business Profile and local citations, you can enhance visibility among potential customers in your area. This is particularly beneficial for SaaS businesses that offer services or support locally, as it helps build trust and credibility within the community, ultimately driving more qualified leads to your platform.",
          },
        ]}
      />
    </Layout>
  );
};

export default saasSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "saas-seo" }) {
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
