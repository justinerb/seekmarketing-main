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

const architectsSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Specialist SEO Agency for Architects Firms in The UK"
        Content="We are Seek Marketing Partners, an award-winning SEO agency offering expert SEO services tailored for architects, helping design-led practices turn search visibility into meaningful enquiries. We combine technical expertise, content strategy and local search know-how to bring your ideal projects and clients closer to your studio."
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why is SEO Important for Architects?"}
        htmlContent={(
          <>
            <p className="text-left">
              Most people now start their search for an architect online, whether they are planning a home extension, commercial development or public project. If your practice is not visible on Google, those opportunities go straight to a competitor. <a href="https://centerstreetdigital.com/97-of-consumers-are-searching-online-for-local-businesses/">Recent studies report</a> that around 97% of consumers use search engines to find local businesses, so your online presence is often their first real interaction with your practice.
            </p>
            <p className="text-left">
              SEO helps architects appear when prospects search in your area, for your services and specialisms. With the right strategy, you are not just found more often—you attract better-matched enquiries, build credibility, and give your website a clear job: turning visitors into future clients.
            </p>
          </>
        )}
        Image="architectsSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"The Benefits You Can Get in Partnering with Us"}
        htmlContent={(
          <>
            <p className="text-left">
              Partnering with the right architect SEO agency means you are no longer guessing why one month is busy, and the next feels quiet. Instead, you have a clear plan, agreed priorities, and transparent reporting.
            </p>
            <p className="text-left">
              We help you target the locations, sectors and project types that matter most to your practice. That means more of the work you actually want, not just more noise.
            </p>
            <p className="text-left">
              With Seek Marketing Partners, you get specialist support that respects your time, your brand, and the realities of running a busy studio.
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
        Header={"Our Proven Approach to SEO for Architects"}
        subHeader={[
          "We focus on the parts of SEO that genuinely move the needle for architects: a technically sound site, targeted content, and measurement that links performance directly to real enquiries.",
          "Here’s what that process looks like:"
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your current site, analytics and search presence to spot issues, quick wins and longer-term opportunities.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We build a practical SEO roadmap around your locations, services and sectors, in a language your partners and stakeholders can understand.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix underlying technical problems, from site speed to indexing, so search engines can properly crawl and trust your website.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We plan and create content that answers the questions your ideal clients actually ask, showcasing your expertise and portfolio.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing optimisation",
            content:
              "We monitor rankings, leads and user behaviour, then refine pages, internal links and content so performance improves month after month.",
          },
        ]}
        CTACard={{
          content: "If your architect practice is ready to level up, talk to our SEO consultant today. Use the button below to arrange a consultation and start turning more searches into project enquiries.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Architects SEO Services We Offer"}
        subHeader={
          "Once the foundations are in place, we apply the right mix of SEO services to support your architect firm's growth – locally, nationally, or even internationally as your practice expands."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              `We optimise your <a href="https://www.semrush.com/blog/google-my-business/">Google Business Profile</a>, citations and local landing pages so nearby prospects find and trust your practice when they search for architects locally.`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We tune page titles, headings, copy and internal links so each core page clearly answers a specific search intent and drives relevant architectural enquiries.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We build relevant, trustworthy backlinks and citations from industry websites, local press and directories to strengthen your domain authority and support higher rankings across key services.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Organic SEO",
            content:
              "We develop a sustainable, content-led strategy that increases your visibility for non-branded, high-intent searches and keeps a steady flow of suitable projects coming to your studio.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "We resolve crawl, indexation, schema and site-speed issues so search engines can efficiently access, understand and surface your most important architectural pages.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We create optimised service, sector and location pages, plus supporting blogs, that showcase your expertise, portfolio and approach in language prospective clients actually use.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "National SEO",
            content:
              "We help you compete across the UK with a clear site structure, targeted pages and authority-building work that position your practice for briefs beyond your immediate region.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/national-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Global SEO",
            content:
              "We support internationally focused studios with multi-region SEO strategies, including hreflang, market-specific content and domains, so overseas clients can easily discover and evaluate your work.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/global-seo",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Architect SEO Agency"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners works best with organisations that are serious about growth and accountability. We bring the same level of focus to architect SEO as we do to complex, multi-site and multi-brand campaigns.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              Our team blends strategic thinking with hands-on delivery, from technical fixes and content planning to analytics and reporting. You’ll always know what we are doing, why it matters, and how it is performing.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your architect SEO agency, we are honest about what will and will not work, we avoid jargon, and we build long-term partnerships backed by clear contracts, shared targets and regular performance reviews. 
            </p>
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-fit">
                <button className="text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get Your SEO Consultation Today
                </button>
              </Link>
            </div>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Improve Your Practice’s Visibility?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you’re ready to bring more of the right projects into your pipeline, our architect SEO consultant is here to help. 
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation below and let’s review your current visibility, goals and next steps.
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
        faqTitle={"FAQs about Architect SEO"}
        faqData={[
          {
            question: "How important is local SEO for architects?",
            answer: "Local SEO is crucial for most practices. Strong local listings and location pages make it easier for nearby clients to find you when they search for architects in their town or region.",
          },
          {
            question: "What are the most effective strategies in SEO for architecture firms?",
            answer: "For architects, the most effective SEO strategies usually combine local optimisation, well-structured service and project pages, helpful blog content, and high-quality backlinks from relevant industry and local sites.",
          },
          {
            question: "How long does it take to see results from SEO for architects?",
            answer: "SEO is a long-term channel. Many architects start to see early movement within three months, with more consistent rankings and enquiries typically building over six to twelve months.",
          },
          {
            question: "How can I track the success of my SEO strategy?",
            answer: "You can track SEO performance through tools like Google Analytics and Search Console, plus regular reports on rankings, organic traffic, enquiries and the quality of leads coming through your website.",
          },
        ]}
      />
    </Layout>
  );
};

export default architectsSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "architects-seo" }) {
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
