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

const startupsSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Professional SEO Services for Startups in the UK"
        Content={[
          "We are Seek Marketing Partners, an award-winning SEO agency delivering tailored SEO services for startups across the UK. We help young and scaling businesses improve local and national search visibility, attract the right traffic, and turn it into trials, demos, and revenue.",
          "Working as an extension of your team, we connect SEO with your wider growth strategy, giving you a clear, data-led path from search visibility to sustainable, repeatable customer acquisition."
        ]}
        CTA={{ Text: "Get Your SEO Consultation Today", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why is SEO Important for Startups?"}
        htmlContent={(
          <>
            <p className="text-left">
              For most startups, search is where potential customers quietly research problems, compare options, and check credibility before they ever speak to your team. If you do not appear, you are simply left out of the shortlist.
            </p>
            <p className="text-left">
              Expert startup SEO services help you punch above your weight. With smart targeting, you can reach buyers earlier, prove traction to investors, and reduce over-reliance on paid channels. If it’s done well, SEO also compounds over time, giving you an owned channel that continues working long after individual campaigns have ended.
            </p>
          </>
        )}
        Image="startupsSEO01.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"How Does Startup SEO Work?"}
        htmlContent={(
          <>
            <p className="text-left">
              Startup SEO begins with understanding your market, positioning, and growth goals. At Seek Marketing Partners, we help you identify the problems your ideal customers search for, the language they use, and the competitors already winning that attention.
            </p>
            <p className="text-left">
              From there, we fix technical issues, structure your site around key themes, and optimise core pages so search engines can clearly understand what you do and who you help.
            </p>
            <p className="text-left">
              Over time, targeted startup SEO builds authority, increases qualified traffic and creates a clearer link between your content, pipeline and revenue, supporting both fundraising conversations and long-term growth.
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
        Header={"Our Approach on Doing SEO for Startups"}
        subHeader={[
          "Our startup SEO approach focuses on the essentials to be done properly: clear positioning, technically sound foundations, search-led content, and ongoing optimisation, so organic performance becomes a reliable lever rather than a hopeful side-effect of other marketing activity.",
          "Here’s what that process looks like:"
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review your site and analytics to spot technical issues, weak messaging, and missed opportunities on key pages.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We design a focused SEO roadmap around growth targets, sales model, and funding stage, so every step supports the pipeline and revenue.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We fix crawl, indexing, speed, and mobile issues so search engines can easily access, understand,d and trust your startup site.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We plan and optimise content using real search data, covering use cases, comparisons, and pain points your ideal customers actually care about.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "We track rankings, traffic, and conversions, then refine pages and internal links so performance improves against better-funded competitors.",
          },
        ]}
        CTACard={{
          content: "If you are a startup business who are ready to grow its online visibility, talk to our SEO consultant today. Arrange a short call to discuss priorities and where SEO can have the biggest impact.",
          ctaText: "Book A Consultation Today",
        }}
      />
      <ExploreMoreSection
        Header={"SEO Services We Offer for Startups"}
        subHeader={
          "At Seek Marketing Partners, as a specialist SEO agency for startups, we mix strategic support and hands-on delivery to help founders build sustainable, search-led demand generation. Our core startup SEO services include:"
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We optimise your Google Business Profile and local listings so nearby customers, investors, and talent can quickly find you, confirm details,s and feel confident reaching out.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Organic SEO",
            content:
              "We plan long-term campaigns around the problems you solve, capturing high-intent, non‑branded searches and turning consistent organic traffic into trials, demos, and sales conversations.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On-Page SEO",
            content:
              "We optimise titles, headings, copy, and internal links so core product, solutio,n and resource pages match search intent and move visitors towards sign-ups, demos, or enquiries.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off-Page SEO",
            content:
              `We secure relevant backlinks and mentions from trusted publications, partners, and communities to <a href="https://backlinko.com/increase-domain-authority">build domain authority</a>, support rankings, and strengthen your startup’s reputation in search.
`,
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/off-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "White Label SEO",
            content:
              "We deliver white-label SEO for agencies working with startups, handling research, implementation, and reporting under your brand so you can expand services without extra headcount.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/white-label-digital-marketing/seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "We fix crawl errors, indexing issues, duplicate content, and slow pages so search engines clearly understand your structure and reliably surface important startup pages.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing SEO",
            content:
              "We craft optimised landing pages, blogs, and resources that explain your product clearly, address objections, and support every stage of the startup buyer journey.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/content-marketing-services",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "SEO Consulting Services",
            content:
              "We guide founders and in-house teams with audits, prioritised roadmaps, training, and regular check-ins so SEO efforts stay aligned with commercial goals and investor expectations.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "/services/search-engine-optimisation/seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Us as Your Startup SEO Agency?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Seek Marketing Partners was built to help growth-focused organisations use digital marketing to hit real commercial targets, not just vanity metrics. For startups, that means clear pipelines, realistic expectations, and a team that will tell you what you need to hear.
            </p>
            <p className="text-_1626 text-white font-poppins">
              As one of the best SEO agencies for startups, we combine strategy, content, and analytics with straight-talking advice and a focus on measurable progress. We know how to balance quick wins with foundations that support future scale.
            </p>
            <p className="text-_1626 text-white font-poppins">
              When you partner with us, you get an SEO partner who understands funding rounds, stakeholder pressure, and limited resources, and who can help you prioritise the work that actually moves the needle.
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
        Header={"Ready to Grow Your Startup with SEO?"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              If you want more of the right people discovering, trusting, and choosing your startup, our specialist SEO consultant can help. 
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Book a consultation to review your current visibility, priority markets, and the SEO work that should come next.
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
        faqTitle={"FAQs about Startups SEO"}
        faqData={[
          {
            question: "How important is local SEO for startups?",
            answer: `<a href="https://www.highervisibility.com/seo/learn/what-is-local-seo/">Local SEO matters</a> whenever your startup serves a specific geography or needs nearby customers, partners, or talent. Optimising your Google Business Profile and local signals helps people find you quickly, check key details, and feel confident that you are a real, credible business.`,
          },
          {
            question: "Will SEO help my startup's brand awareness?",
            answer: "Yes. Startup SEO improves how often and where your brand appears when people research problems you solve. Over time, this repeated visibility builds familiarity, trust and stronger recall, even among visitors who are not ready to buy yet.",
          },
          {
            question: "What are the most effective strategies in SEO for startups?",
            answer: "The most effective startup SEO strategies usually combine clear positioning, technical hygiene, focused keyword targeting, high-quality content around customer problems, and consistent link building. Together, these elements raise your visibility for the searches most likely to turn into revenue.",
          },
          {
            question: "How long does it take to see results?",
            answer: "SEO is a medium to long-term channel. Many startups see early movement in three to six months, with stronger, more stable results typically building over six to twelve months, depending on competition and starting point.",
          },
          {
            question: "How can I track the success of my SEO campaign strategy?",
            answer: "You can track startup SEO success through rankings, organic traffic, sign-ups, demo requests, and other key actions, alongside data from tools like Google Analytics and Search Console that show how people find and use your site.",
          },
        ]}
      />
    </Layout>
  );
};

export default startupsSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "startups-seo" }) {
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
