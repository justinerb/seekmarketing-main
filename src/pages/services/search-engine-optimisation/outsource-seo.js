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

const outsourceSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Outsource SEO Services from an Award-Winning SEO Agency"
        Content={[
          "Struggling to manage SEO in-house or not seeing clear results from your current setup? Outsourcing your SEO to Seek Marketing Partners gives you access to a full team of experts focused on growth, precision, and accountability.",
          "We turn SEO into a managed system that drives visibility, conversions, and measurable business performance.",
        ]}
        CTA={{ Text: "Get an SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"Why Businesses Choose to Outsource SEO"}
        htmlContent={(
          <>
            <p className="text-left">
              Outsourcing SEO isn’t about handing work to a vendor. It’s about extending your team with specialists who can deliver measurable outcomes at scale.
            </p>
            <p className="text-left">
              As a trusted SEO outsourcing company, we align SEO with your commercial goals, integrating seamlessly with your marketing, product, and content teams to enhance visibility and drive revenue performance.
            </p>
            <p className="text-left">
              Our value lies in two areas:
            </p>
            <InfinityList
              theme="dark"
              list={[
                { title: "Analytics that inform every move.", content: "Every strategy is grounded in performance data and business impact, not assumptions." },
                { title: "Specialised content that converts.", content: "We create frameworks that turn organic traffic into sales-ready leads, improving ROI across your funnel." },
              ]}
            />
            <p className="text-left">
              When you outsource your SEO services to us, we act as your embedded growth partner, running sprints, tracking performance, and keeping your teams aligned on what really drives value.
            </p>
          </>
        )}
        Image="globalSEO3.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Key Benefits of Outsourcing Your SEO Campaign"}
        htmlContent={(
          <>
            <p className="text-left">
              Businesses outsource their SEO campaigns to Seek Marketing Partners to gain a dedicated team focused on growth and measurable results. We handle the strategy, optimisation, and reporting while you focus on running your business.
            </p>
            <p className="text-left">
              Outsourcing to us means consistent delivery, expert execution, and clear visibility into performance. Every campaign is data-led and built to increase visibility, attract qualified traffic, and convert more leads.
            </p>
            <p className="text-left">
              You save time, reduce costs, and avoid the complexity of managing SEO in-house. With our support, your search performance becomes a reliable, scalable channel that drives lasting growth and real business impact.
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
        Image="fintech2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"How We Approach Outsource SEO"}
        subHeader={[
          "We treat outsourced SEO as a partnership built on trust, expertise, and results. Our focus is simple: to make your brand more visible, more competitive, and more profitable.",
          "Every decision is driven by data and shaped by experience, ensuring your campaigns work harder and deliver real growth without the fluff or confusion that holds most SEO efforts back.",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full Website Audit",
            content:
              "We review every technical, on-page, and content factor to uncover issues blocking visibility and performance.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "We design data-driven SEO plans tailored to your goals, competition, and target audience for maximum impact.",
          },
          {
            cardNumber: "3",
            cardTitle: "Keyword Research",
            content:
              "We identify profitable search terms your audience uses, guiding targeted content that drives traffic and conversions.",
          },
          {
            cardNumber: "4",
            cardTitle: "Content Creation",
            content:
              "We create high-quality, search-optimised content that attracts visitors, builds authority, and converts traffic into loyal customers",
          },
          {
            cardNumber: "5",
            cardTitle: "Scale & Continuous Optimisation",
            content:
              "We sustain long-term growth through testing, localisation, and strategic updates that keep your SEO performance improving.",
          },
        ]}
        CTACard={{
          content: "Ready to grow with expert SEO support? Let’s take your website to the next level with data-driven optimisation that delivers real, measurable results.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Our Outsource SEO Services"}
        subHeader={
          "Our solutions are built for scalability and performance. As an SEO reseller in the UK and global optimisation partner, we deliver structured, measurable growth through:"
        }
        Cards={[
          {
            title: "AI SEO Services",
            content:
              "Boost rankings with AI-powered SEO that analyses data, predicts trends, and automates optimisation for smarter, faster results. We use advanced algorithms to identify hidden growth opportunities and refine your strategy for maximum visibility and conversions.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Organic SEO Services",
            content:
              "Drive consistent traffic through proven, ethical SEO methods that grow your visibility naturally. Our team builds authority, optimises content, and targets the right audience to secure long-term rankings that convert visitors into leads.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../organic-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "National SEO Services",
            content:
              "Expand your reach across your country with data-backed SEO strategies designed to dominate national search results. We optimise your site, content, and authority signals to put your brand in front of customers across every region.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../national-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Global SEO Services",
            content:
              "Compete internationally with tailored SEO strategies that break language and location barriers. We optimise for multi-region search performance, helping your business gain visibility and trust on a global scale.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../global-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Local SEO Services",
            content:
              "Get found by nearby customers ready to buy. Our local SEO services boost your visibility on Google Maps, optimise your listings, and target location-based searches that drive real, in-store or local service leads.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../local-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "On Page SEO",
            content:
              "Optimise every page for search success. From meta tags and headings to internal linking and keyword placement, we fine-tune your site’s content and structure to improve rankings and user engagement.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../on-page-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Off Page SEO",
            content:
              "Build strong authority that search engines trust. Our off-page SEO strategies focus on quality backlinks, brand mentions, and content outreach to strengthen your online reputation and boost your rankings.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "Make your website fast, crawlable, and error-free. We handle indexing, site structure, and speed optimisation to ensure search engines can access and rank your content effectively, improving overall performance.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../technical-seo",
            imageSrc: "SEO-services-1.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Companies Partner with Seek Marketing Partners"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Global teams choose SMP because we focus on results.
            </p>
            <p className="text-_1626 text-white font-poppins">
              We reduce technical debt, build frameworks that scale, and link every optimisation to measurable growth. Our methods are transparent, our reporting is precise, and our strategy aligns SEO with business performance and not vanity rankings.
            </p>
            <p className="text-_1626 text-white font-poppins">
              When you outsource SEO services with us, you gain a data-driven partner that delivers clarity, scalability, and commercial impact.
            </p>
            <p className="text-_1626 text-white font-poppins">
              As a UK SEO reseller, we also support agencies managing enterprise portfolios, offering white-label delivery with the same technical rigour and reporting standards.
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Partner with SEO Experts Who Deliver Real Results"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Outsource your SEO to a team that delivers measurable growth. We combine data, strategy, and hands-on optimisation to boost rankings, traffic, and conversions. No gimmicks or guesswork, only proven methods that move your business forward.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              We’ll identify what’s holding your visibility back and build consistent, sustainable success. Get your free SEO consultation today.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get an SEO Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"nationalSEO2.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What are Outsource SEO Services?",
            answer: "Outsource SEO services involve partnering with an expert team to manage your search optimisation end-to-end — from technical SEO to content and analytics — without expanding your internal headcount.",
          },
          {
            question: "Why outsource instead of keeping SEO in-house?",
            answer: "Because scale demands expertise. Outsourcing gives your business access to advanced tools, analytics, and specialist knowledge that produce measurable outcomes faster.",
          },
          {
            question: "How long before results show?",
            answer: "Most clients see improvements within 8–12 weeks. Our focus is on sustainable, data-backed growth that compounds over time.",
          },
          {
            question: "What makes SMP different from other providers?",
            answer: "We’re not a generalist agency. Our advantage lies in analytics and specialised content — ensuring every SEO action contributes directly to business results.",
          },
          {
            question: "Can you manage multi-region SEO from the UK?",
            answer: "Yes. Our outsourced SEO services combine regional targeting with strategic oversight to support brands managing multiple markets across the UK.",
          },
        ]}
      />
    </Layout>
  );
};

export default outsourceSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "outsource-seo" }) {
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
