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

const travelSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Data-Led Travel SEO Services for Travel Companies in The UK"
        Content={[
          "Are you looking to drive more bookings, enquiries and brand awareness for your travel company? Seek Marketing Partners is a specialist travel SEO agency offering expert SEO services for tour operators, travel agents and UK hospitality brands.",
          "We combine sector insight, technical SEO and content strategy to make sure your key routes, experiences and destinations appear when travellers start planning their next trip, so more searches turn into direct enquiries and bookings."
        ]}
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why is SEO Important for Travel Companies?"}
        htmlContent={(
          <>
            <p className="text-left">
              <a href="https://www.perk.com/uk/blog/online-travel-booking-statistics/">Travel customers now</a> plan, compare and book almost everything online. They check itineraries, prices, reviews and FAQs long before they ever speak to your sales team or visit your office.
            </p>
            <p className="text-left">
              Without a strong search presence, your tours and offers are easily overshadowed by larger platforms and competitors. Effective SEO services help travel companies appear for the searches that matter most, supporting direct bookings, protecting margins and building a loyal audience that returns for future trips.
            </p>
          </>
        )}
        Image="travelSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"How Does SEO Services Work for the Travel Sector?"}
        htmlContent={(
          <>
            <p className="text-left">
              Travel SEO services start by understanding how different audiences search – from first-time holidaymakers and business travellers to frequent adventurers and corporate bookers. We map those journeys to your site structure, destination pages and content.
            </p>
            <p className="text-left">
              Then we improve technical performance, on-page optimisation, and content so search engines clearly understand your offers, locations and key selling points.
            </p>
            <p className="text-left">
              Working with a specialist travel SEO agency like Seek Marketing Partners means more consistent visibility, better-quality website traffic and a steadier flow of enquiries and bookings, instead of peaks and troughs driven only by paid ads or seasonal trends.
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
        Header={"Our Proven Approach to Travel SEO Services"}
        subHeader={[
          "Our approach to travel SEO services is built on doing the fundamentals properly: a solid technical base, content shaped by real search data and continuous optimisation guided by performance, so organic search reliably supports your wider marketing and sales activity.",
          "Here’s what that process looks like:"
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your site and data to uncover technical issues, thin content and missed opportunities on key pages.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We design a realistic SEO roadmap around products, destinations and seasons so every action supports bookings and revenue.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl, indexing, speed and mobile issues so search engines can easily access and trust your site.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We optimise and create content guided by search data, answering key questions and highlighting destinations, dates and trip types.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We monitor rankings, traffic and enquiries, then refine pages, links and content so performance improves each booking cycle.",
          },
        ]}
        CTACard={{
          content: "If you are a travel company that’s ready to improve its visibility online and generate more leads, speak to our expert team today. Schedule a short call to review your current position, goals and opportunities for growth.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Travel SEO Services We Offer"}
        subHeader={
          "At Seek Marketing Partners, once the strategy is set, we apply the right mix of SEO services to increase visibility, support sales teams and drive more direct bookings to your business. Our tourism SEO services include:"
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We optimise your Google Business Profile, map listings and local landing pages so nearby travellers can easily find you, confirm details and choose you over competitors.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We align titles, headings, copy and internal links so destination, tour and service pages reflect real search behaviour and guide visitors towards enquiry or booking.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We secure relevant backlinks and mentions from travel blogs, partners and directories to build authority, support rankings, and keep your brand visible in crowded markets.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Technical SEO",
            content:
              "We fix crawl errors, indexing problems, duplicate content and slow load times so search engines can reliably understand your structure and surface important travel pages.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO",
            content:
              "We design long-term organic campaigns around destinations, trip types and travel questions, attracting qualified visitors who are actively researching and ready to enquire or book.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We create optimised guides, blogs and landing pages that showcase your expertise, answer key questions and inspire travellers to choose your brand for their next trip.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "White Label SEO",
            content:
              "We deliver white-label travel SEO for agencies, handling research, implementation and reporting under your brand so you can expand services without adding extra headcount.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/white-label-digital-marketing/seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "We support in-house teams with audits, prioritised roadmaps, training and regular check-ins so travel SEO activity stays aligned with commercial targets and booking goals.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Travel SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners works with travel companies that want clear priorities, honest feedback and a direct link between marketing activity and bookings. Our team understands seasonality, complex product ranges and the pressure to keep pipelines healthy across multiple channels.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your travel SEO agency, we focus on practical recommendations, transparent reporting and long-term collaboration, giving you a specialist partner you can rely on rather than another supplier to manage.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              With us, you don’t just get a team that combines SEO strategy, content and analytics, but is also prepared to dig into the details, fix issues and report plainly on progress. 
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
        Header={"Ready to Grow Your Travel Bookings?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you want more of the right travellers discovering and choosing your brand, our travel SEO specialist is here to help.  
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation to review your current visibility, goals and next steps.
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
        faqTitle={"FAQs about Travel SEO Services"}
        faqData={[
          {
            question: "What is Travel SEO?",
            answer: "Travel SEO is the process of improving how your travel brand appears in search engines, so more people find your destinations, tours and services. It combines technical SEO, content, local optimisation and link building to drive qualified traffic, enquiries and bookings.",
          },
          {
            question: "Can SEO help with local travel searches?",
            answer: `Yes. Local SEO helps you appear when people search for nearby travel agencies, tours, hotels or attractions. By optimising your <a href="https://www.searchenginejournal.com/google-business-profile-overview/425984/">Google Business Profile</a>, map listings and location pages, we improve visibility for "near me" searches and support more visits, calls and bookings.`,
          },
          {
            question: "What type of travel businesses do we work with?",
            answer: "We typically work with mid-size and larger travel companies, including tour operators, travel agencies, hotel and resort groups, destination brands and other tourism businesses that want data-driven SEO support, clear priorities and measurable impact on enquiries and bookings.",
          },
          {
            question: "Do you provide regular updates on SEO progress?",
            answer: "Yes. We provide regular performance reports and check-ins, covering rankings, organic and local traffic, key page performance and conversion metrics such as enquiries and bookings. You will always know what we are doing, why it matters and how it is performing.",
          },
          {
            question: "How long does it take to see results from SEO?",
            answer: "SEO is a medium to long-term channel. Many travel brands see early movement within three to six months, with stronger, more consistent results typically building over six to twelve months, depending on competition, seasonality, and the work already done.",
          },
          {
            question: "How do I get started with your travel SEO services?",
            answer: `You can start by <Link to="/contact/" target="_self">booking a consultation</Link> with Seek Marketing Partners. We will review your current online presence, discuss your goals and challenges, and then outline a tailored travel SEO plan and next steps.`,
          },
        ]}
      />
    </Layout>
  );
};

export default travelSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "travel-seo" }) {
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
