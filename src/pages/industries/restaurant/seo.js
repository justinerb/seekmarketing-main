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

const restaurantSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Professional SEO Agency for Restaurants in The UK"
        Content="Seek Marketing Partners is a full-service restaurant SEO agency and digital marketing partner for UK hospitality brands. We audit your entire online presence – from website to Google Business Profile and review platforms, then build a tailored strategy to increase visibility, reservations, orders and private bookings."
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What is Restaurant SEO and Why is it Important?"}
        htmlContent={(
          <>
            <p className="text-left">
              Restaurant SEO is about making your venue easy to find when people search for places to eat, drink or order from nearby. It brings together your website, local listings, menus, reviews and content.
            </p>
            <p className="text-left">
              Most diners now browse online before choosing where to go. If your restaurant does not appear, looks inconsistent, or feels out of date, you lose bookings to competitors who show up clearly in search.
            </p>
          </>
        )}
        Image="restaurantSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"How Can Partnering with an SEO Agency Help?"}
        htmlContent={(
          <>
            <p className="text-left">
              Partnering with an experienced restaurant SEO agency means you do not have to guess why bookings rise one month and drop the next. Instead, you get a clear, data-led plan.
            </p>
            <p className="text-left">
              At Seek Marketing Partners, we identify the dishes, services and locations that matter most to your business, then align your website, listings and content with those priorities.
            </p>
            <p className="text-left">
              Over time, this approach improves visibility on Google, strengthens your reputation through consistent information and reviews, and turns more online searches into reservations, calls and walk-ins.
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
        Image="nationalSEO2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Proven Approach to Restaurant SEO"}
        subHeader={[
          "Our approach to restaurant SEO focuses on the areas that reliably move the needle: fixing technical issues, building search-led content and continuously refining pages based on real performance data, not hunches.",
          "Here’s what that process looks like:"
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your site and analytics to spot technical issues, weak content and lost local search opportunities.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We design a practical SEO roadmap around concepts, locations and goals so effort converts into more bookings.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl, indexing, speed and mobile issues so search engines can easily access important pages.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We optimise and create content based on how guests search, highlighting cuisine, occasions, offers and key information.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We monitor rankings, traffic and enquiries, then refine pages and links so performance improves month after month.",
          },
        ]}
        CTACard={{
          content: "If you are ready to improve your restaurant’s visibility online, talk to our expert SEO consultant today. Schedule a quick call to review your current position, goals and opportunities.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Restaurant SEO Services We Offer"}
        subHeader={
          "At Seek Marketing Partners, once we understand your goals and locations, we apply the right mix of SEO services to help your restaurant attract new guests and keep regulars coming back."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We optimise your Google Business Profile, map listings and local landing pages so nearby diners can quickly find you, check key details and choose your restaurant.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO",
            content:
              "We plan long-term SEO campaigns around cuisine, occasions and neighbourhood searches, bringing more ready-to-book visitors from non‑branded, high‑intent local and organic queries.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "We fix crawl errors, indexing issues, duplication and slow load times so search engines can reliably understand your site structure and surface the right pages.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We align page titles, headings, copy and internal links so your menus and location pages match real guest searches and encourage bookings or enquiries.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We secure relevant links and mentions from local guides, partners, bloggers and press to build authority, support rankings and reinforce your brand reputation.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We write optimised blog posts, landing pages and guides that showcase your food, atmosphere and stories, turning casual interest into visits, calls and online reservations.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "White Label SEO",
            content:
              "We deliver white-label restaurant SEO for agencies, handling research, implementation and reporting under your brand so you can expand services without extra headcount.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/white-label-digital-marketing/seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "We support in‑house teams with audits, prioritised roadmaps, training and regular check‑ins so your restaurant SEO activity stays focused on measurable results.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Restaurant SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners works best with hospitality brands that want clarity, accountability and straight-talking advice. We understand how competitive the restaurant sector is and how quickly guest expectations can change.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              Partnering with us means you get a team that combines SEO strategy, content and analytics, but will also roll up their sleeves to fix issues and improve important guest journeys.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your restaurant SEO agency, we focus on practical recommendations, transparent reporting and long-term collaboration, so you always know what is happening, why it matters and how it supports bookings and revenue. 
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Let’s Improve Your Restaurant’s Online Visibility"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you want more of the right guests finding, choosing and returning to your restaurant, our specialist SEO consultant is here to help.  
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation to review your current visibility, goals and opportunities for growth.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get Your SEO Consultation Today
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"fintech2.webp"}
      />
      <Faqs
        faqTitle={"Restaurant SEO FAQs"}
        faqData={[
          {
            question: "Is local SEO important for restaurants?",
            answer: "Yes. Local SEO helps nearby diners discover your restaurant when they search for places to eat, check reviews and view practical details such as opening hours, address and contact information.",
          },
          {
            question: "How can a professional SEO agency help my restaurant?",
            answer: "A specialist restaurant SEO agency can improve how you appear in local and organic search, align your website and listings with guest behaviour and ultimately drive more bookings, calls and walk-ins.",
          },
          {
            question: "How long does it take to see results from SEO efforts?",
            answer: "SEO is a medium to long-term channel. Many restaurants see early improvements within three to six months, with stronger, more consistent results typically building over six to twelve months.",
          },
          {
            question: "What metrics should I track to evaluate SEO success?",
            answer: "Useful metrics include local and organic rankings, website traffic, clicks from Google Business Profile, online reservations, phone calls, direction requests and enquiry form submissions.",
          },
          {
            question: "How do I get started with your restaurant SEO services?",
            answer: "You can start by booking a consultation with Seek Marketing Partners. We will review your current online presence, discuss your goals and outline a tailored restaurant SEO plan.",
          },
        ]}
      />
    </Layout>
  );
};

export default restaurantSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "restaurant-seo" }) {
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
