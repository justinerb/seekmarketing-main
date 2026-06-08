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

const hotelSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Hotel SEO Agency: Improve Your Visibility & Direct Bookings"
        Content="Seek Marketing Partners, a trusted hotel SEO agency helps independent hotels, boutique properties, multi-property chains, and resorts win more organic visibility, convert more website visitors, and reduce dependence on OTAs – all with clear reporting that ties work to bookings and RevPAR."
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Hotels and Hospitality Businesses Need SEO"}
        htmlContent={(
          <>
            <p className="text-left">
              Hotels need SEO because most guests start their journey online. They compare locations, read guides, check availability, and judge reputation before ever visiting a booking page. If your hotel does not appear in those searches, competitors take the bookings and you lose direct revenue.
            </p>
            <p className="text-left">
              Strong SEO improves visibility in high-intent searches, supports local discovery, and reduces reliance on OTAs. Clear content and fast pages help guests feel confident choosing you. Good SEO also strengthens trust by showing accurate information, strong signals, and consistent branding. The result is simple. More visibility, more direct bookings, and better control over your demand.
            </p>
          </>
        )}
        Image="hotelSEO1.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"The Results You Can Expect From Our Services"}
        htmlContent={(
          <>
            <p className="text-left">
              SEO gives you results that affect bookings, revenue, and long-term stability. You can expect stronger visibility in the searches guests make when comparing locations, checking availability, or choosing where to stay.
            </p>
            <p className="text-left">
              This brings more qualified traffic to your website instead of losing it to competitors or OTAs. Clear content, strong trust signals, and fast pages increase confidence, so more visitors complete their booking directly with you. Better local visibility supports last-minute and high-intent searches
            </p>
            <p className="text-left">
              Over time, these gains reduce OTA dependency, protect margins, and create a more predictable flow of direct bookings. The outcome is simple. More visibility, more direct revenue, and better control over demand.
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get Your SEO Consultation Today
                </button>
              </Link>
            </div>
          </>
        )}
        Image="hotelSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach Hospitality SEO"}
        subHeader={[
          "Hospitality SEO works when it is shaped by data, real guest behaviour, and a clear plan that fixes the issues holding your visibility back. Many hotels struggle because their content is outdated, their local signals are weak, or their website is slower than competitors. Our approach removes these problems and builds steady, measurable growth.",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website and Local Audit",
            content:
              "We review your site, listings, speed, and booking paths to identify issues limiting visibility and direct bookings.",
          },
          {
            cardNumber: "2",
            cardTitle: "Strategy Based on How Guests Search",
            content:
              "We analyse guest search behaviour to build a plan targeting high-intent terms that lead to stronger visibility and bookings.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical and On-Page Improvements",
            content:
              "We fix technical issues, improve speed, and strengthen key pages so search engines and guests understand your offering clearly.",
          },
          {
            cardNumber: "4",
            cardTitle: "Content That Supports Real Search Behaviour",
            content:
              "We create or refine content that answers guest questions, builds trust, and helps users choose your hotel confidently.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation and Tracking",
            content:
              "We track rankings, bookings, and behaviour, making data-led updates that steadily improve visibility and direct booking performance.",
          },
        ]}
        CTACard={{
          content: "Ready to increase direct bookings through stronger search visibility? Tell us your goals and we will build a simple hospitality SEO plan that delivers consistent, measurable growth.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Hotel SEO Services We Deliver"}
        subHeader={
          "Our hotel SEO services cover the full stack - so you don’t juggle from multiple suppliers. Each stream is owned by a senior specialist and tied to clear KPIs."
        }
        Cards={[
          {
            title: "Technical SEO",
            content:
              "Technical SEO fixes the issues that block visibility and frustrate users. Faster pages, clean structure, and correct indexing help search engines understand your site. This improves rankings, reduces drop-offs, and supports smooth booking journeys so more visitors complete their stay with confidence.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Local SEO",
            content:
              "Local SEO helps businesses appear in searches made by nearby customers. Strong profiles, accurate listings, and location-focused content improve visibility in your area. This drives more calls, walk-ins, and direct enquiries, especially from users with immediate intent to book or buy.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "Off-page SEO builds trust and authority through strong links, consistent citations, and positive external signals. These improvements help search engines view your brand as reliable, which boosts visibility and drives more qualified visitors to your website. Better authority leads to stronger rankings and higher direct booking potential.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "AI SEO",
            content:
              "AI SEO prepares your website for AI-driven search experiences. We optimise for clear answers, structured content, and strong authority signals. This helps you appear in AI summaries, improves visibility, and keeps your site competitive as search behaviour continues to evolve.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "On-Page SEO",
            content:
              "On-page SEO improves how your pages communicate with users and search engines. Clear structure, relevant content, and targeted optimisation help you rank for the terms guests actually use. This increases visibility, boosts engagement, and moves more users toward booking with your business.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Global SEO",
            content:
              "Global SEO improves visibility across regions and languages. We optimise content for international markets, ensure accurate localisation, and strengthen technical elements that support global reach. This helps you attract customers worldwide and grow consistently across multiple territories.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/global-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Ecommerce SEO",
            content:
              "Ecommerce SEO improves product visibility, category performance, and user experience. Clean structure, accurate content, and fast pages help search engines understand your inventory and support stronger conversions. This brings more qualified traffic, improves sales, and reduces reliance on paid channels.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/ecommerce-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "National SEO",
            content:
              "National SEO improves your visibility across the entire country, not just in local areas. We optimise your site for broader search demand, strengthen authority signals, and build content that appeals to users nationwide. This increases qualified traffic, improves lead quality, and helps your business compete at a national scale.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/national-seo",
            imageSrc: "SEO-services-1.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"What Makes Seek Marketing Partners Different"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners is different because we focus on what actually improves your results. We are a data-driven team that looks at how people search, how your website performs, and where revenue is leaking. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              Many clients come to us after working with agencies that deliver reports but no progress. We fix the issues they missed. We explain everything in simple language and show clear evidence for every decision. You see what is limiting your visibility and how the work links to stronger enquiries and revenue. 
            </p>
            <p className="text-_1626 text-white font-poppins">
              We act like troubleshooters who find the problems, fix them properly, and build a plan that keeps your growth moving. You get honest support, transparent reporting, and work that delivers measurable outcomes. 
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Talk to a Hotel SEO Expert Today"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If travellers cannot find your hotel, they will book elsewhere. Speak with a specialist hotel SEO agency and uncover the quick wins that improve visibility, increase direct bookings, and strengthen RevPAR.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              We analyse your website, fix the issues blocking growth, and create a clear plan built for revenue, not vanity metrics.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"globalSEO3.webp"}
      />
      <Faqs
        faqTitle={"FAQs"}
        faqData={[
          {
            question: "What does a hotel SEO agency actually do?",
            answer: "We increase direct bookings by improving organic visibility for brand and destination queries, strengthening Maps presence, and optimising conversion paths on site.",
          },
          {
            question: "How can hotel SEO services reduce our reliance on OTAs?",
            answer: "By winning brand-SERPs, ranking for high-intent destination and experience terms, and making your direct path clearer and faster than third-party options.",
          },
          {
            question: "How long before I see the impact on occupancy and RevPAR?",
            answer: "You can see quick wins in a few weeks. Competitive destination terms and seasonal markets usually show stronger, compounding gains within three to six months as visibility and demand build.",
          },
          {
            question: "Can you optimise Google Business Profiles for multiple properties?",
            answer: "Yes. We manage consistent NAP, correct attributes, high-quality photos, posting cadence, and Q&A for every location. This strengthens local signals and improves direct discovery across all properties.",
          },
          {
            question: "How do you avoid duplicate content with OTA listings?",
            answer: "We write unique on-site content, use proper canonicals, and limit reuse of feed descriptions. This prevents duplication, protects rankings, and keeps your website as the authoritative source.",
          },
          {
            question: "Do you integrate tracking with our booking engine and CRM?",
            answer: "Yes. Consent-aware tagging, booking event tracking, call and WhatsApp tracking, and CRM integration are all standard. This gives you clear visibility into what drives bookings and revenue.",
          },
          {
            question: "What makes a hospitality SEO agency different from a generalist?",
            answer: "A hospitality SEO agency understands the realities of hotels. We know seasonality patterns, OTA pressure, metasearch behaviour, guest intent, and room or offer schema. We optimise for direct bookings, track revenue impact, and build strategies that match how travellers search and choose where to stay.",
          },
          {
            question: "Do you coordinate SEO with PPC and metasearch?",
            answer: "Yes. These channels work best when they support each other. We coordinate SEO with PPC and metasearch to protect your brand terms, improve remarketing performance, and capture demand more efficiently. This creates a stronger, more consistent flow of direct bookings.",
          },
        ]}
      />
    </Layout>
  );
};

export default hotelSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "hotel-seo" }) {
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
