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

const retailSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Professional Retail SEO Services to Grow Online and In-Store"
        Content="We are Seek Marketing Partners, an award-winning SEO agency offering tailored services for retail sector businesses. We help multi-site and independent retailers grow search visibility, increase footfall, boost online sales and turn casual browsers into loyal customers."
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Do Retailers Need SEO Services?"}
        htmlContent={(
          <>
            <p className="text-left">
              Retail customers now research, compare and review products online long before they visit a store or check out on your website. If your brand does not appear in those key moments, competitors win the click, the visit and ultimately the sale.
            </p>
            <p className="text-left">
              SEO helps retailers show up when people search for products, categories, brands and local shops. With the right strategy, you can <a href="https://www.semrush.com/blog/organic-traffic/">increase organic traffic</a>, strengthen brand awareness and support both eCommerce revenue and in‑store sales with the same investment.
            </p>
          </>
        )}
        Image="retailSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"How Seek Can Improve Your Retail Business Online Visibility?"}
        htmlContent={(
          <>
            <p className="text-left">
              Working with a specialist retail SEO agency means you are not guessing why traffic and sales spike one month and stall the next. Instead, you have a clear plan grounded in how your customers actually search and shop.
            </p>
            <p className="text-left">
              At Seek Marketing Partners, we identify the product lines, categories and locations that matter the most, then structure your site and content to match those priorities. That way, search engines can understand your offerings and customers can find what they need faster.
            </p>
            <p className="text-left">
              Over time, this joined-up approach increases qualified traffic, improves conversion rates and helps you get more value from every marketing pound you spend.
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
        Header={"Our Proven Approach to Retail SEO"}
        subHeader={[
          "Our approach to retail SEO is straightforward: fix technical issues first, then align your content with real search behaviour, and keep refining those based on performance data so you steadily grow visibility, revenue, and return on investment.",
          "Here’s what it looks like:"
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your current website, analytics and search performance to uncover technical issues, content gaps and missed opportunities across product, category and store pages.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We build a practical SEO roadmap around your trading calendar, key categories and locations, making it clear what will be done, when and why.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We resolve crawl, indexing, speed and mobile issues so search engines can efficiently access and trust your site, from homepage to deep product listings.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We optimise existing content and create new pages that reflect how customers search, covering product ranges, buying guides, store information and FAQs.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We track rankings, traffic and revenue, then continually refine pages, internal links and content so performance improves month after month.",
          },
        ]}
        CTACard={{
          content: "If you are ready to bring your retail business to the next level, talk to our specialist SEO consultant today to book a consultation and plan your next steps.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"Retail SEO Services We Offer"}
        subHeader={
          "At Seek Marketing Partners, once the strategy is agreed, we apply the right mix of SEO services to support your retail business goals, whether that is more online orders, higher footfall or stronger brand visibility in search."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We optimise store profiles, map listings and local landing pages so nearby customers can quickly find branches, check key details and choose you instead of a competitor.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO",
            content:
              "We design a long-term organic strategy targeting non‑branded, high-intent searches across your product range, bringing in shoppers who are actively researching the items you sell.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We shape titles, headings, copy and internal links so each priority page is tightly aligned with specific retail search terms and supports both product discovery and conversion.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We earn relevant links and mentions from publishers, partners and directories, building domain authority that helps your product and category pages compete in crowded search results.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Technical SEO",
            content:
              "We resolve crawl, indexing, duplication and site-speed issues so search engines can efficiently understand your structure and surface the pages most likely to generate revenue.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We produce optimised buying guides, category introductions and editorial content that answers customer questions, supports merchandising and moves people naturally towards purchase online or in‑store.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "White Label SEO",
            content:
              "We deliver white-label retail SEO for agencies, handling research, implementation and reporting under your brand so you can deepen services without expanding in‑house teams.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/white-label-digital-marketing/seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "We advise in‑house teams on retail SEO best practice, providing audits, prioritised roadmaps and ongoing support so activity stays focused on opportunities that drive measurable revenue.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Retail SEO Agency"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners works best with retailers that take growth and accountability seriously. We bring the same level of focus to retail SEO as we do to complex, multi-site and multi-brand campaigns.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              Our team blends strategic thinking with hands-on delivery, from technical fixes and content planning to analytics and performance reporting. With that, you’ll always know what we are doing, why it matters and how it is performing.  
            </p>
            <p className="text-_1626 text-white font-poppins">
              As your retail SEO agency, we are honest about what will and will not work, we avoid jargon, and we build long-term partnerships backed by clear contracts, shared targets and regular reviews. 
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
        Header={"Get Started with Our Retail SEO Services Today"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you are ready to grow online sales and in‑store footfall, our retail SEO consultant is here to help. 
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation to review your current visibility, goals and opportunities.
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
        faqTitle={"FAQs about Retail SEO"}
        faqData={[
          {
            question: "What is retail SEO?",
            answer: "Retail SEO is the process of improving your website and online presence so customers can find your products, categories and stores in search results, driving more relevant traffic and sales.",
          },
          {
            question: "How important is local SEO for retailers?",
            answer: "Local SEO is critical for brick-and-mortar retailers. Strong local listings, store pages and reviews help nearby customers discover branches, check details quickly and choose you when they search for shops or products close by.",
          },
          {
            question: "What are the most effective strategies in retail SEO campaigns?",
            answer: `Effective retail SEO usually combines technical fixes, well-structured category and product pages, useful content like buying guides, <a href="https://mailchimp.com/resources/what-is-local-seo/">local optimisation</a> for stores and high-quality backlinks from relevant partners, publishers and directories.`,
          },
          {
            question: "How long does it take to see the results?",
            answer: "SEO is a medium to long-term channel. Many retailers see early movement within three to six months, with stronger, more consistent traffic and revenue typically building over six to twelve months.",
          },
          {
            question: "How can I track the success of my SEO campaign strategy?",
            answer: "You can track SEO performance using tools like Google Analytics and Google Search Console, plus regular reporting on rankings, organic traffic, revenue, in‑store footfall and key actions such as add‑to‑basket and enquiry forms.",
          },
        ]}
      />
    </Layout>
  );
};

export default retailSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "retail-seo" }) {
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
