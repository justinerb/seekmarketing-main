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

const AISEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Boost Search Visibility with a Trusted AI SEO Agency"
        Content={[
          "Seek Marketing Partners is a results-focused AI SEO agency in the UK, built to help brands grow with clarity and confidence. Through our AI SEO services, we refine your search presence, scale visibility across AI surfaces, and drive measurable results that align with your commercial goals.",
        ]}
        CTA={{ Text: "Get an AI SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What Is AI SEO?"}
        htmlContent={(
          <>
            <p className="text-left">
              AI SEO is the next evolution of search engine optimisation – built to help your brand earn visibility not just on search results, but also on AI-powered experiences like summaries, overviews, and assistant responses.
            </p>
            <p className="text-left">
              Unlike traditional SEO, which focuses on keywords and backlinks, AI SEO aligns your content, structure, and entity signals so search engines and AI models trust your site enough to quote, summarise, and rank it.
            </p>
            <p className="text-left font-bold">
              The core elements of AI SEO include:
            </p>
            <InfinityList
              theme="dark"
              list={[
                { title: "Entity optimisation –", content: "Building authority around topics AI models understand and trust." },
                { title: "Technical refinement –", content: "Fast, structured, crawlable sites built for both humans and machines." },
                { title: "Content intelligence –", content: "Clear, intent-matched content that answers real user questions." },
                { title: "AI surface visibility –", content: "Positioning your brand where AI summarisation happens." },
                { title: "Measurement & iteration –", content: "Tracking impact across both organic search and AI experiences." },
              ]}
            />
            <p className="text-left">
              In short: traditional SEO gets you seen and AI SEO gets you chosen.
            </p>
          </>
        )}
        Image="globalSEO3.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Why You Need an AI SEO Agency"}
        htmlContent={(
          <>
            <p className="text-left">
              Search isn’t standing still. AI summaries, featured answers, and evolving SERP experiences are rewriting the rules of visibility. Thin, generic content gets ignored. Weak site structure and poor entity signals make it harder for AI models to trust your brand, and harder for buyers to find it.
            </p>
            <p className="text-left">
              Partner with an experienced AI SEO agency like Seek Marketing Partners to get ahead, not play catch-up.
            </p>
            <p className="text-left">
              Our AI SEO services connect strategy, technical excellence, and specialised content to create real, measurable impact. We don’t just optimise pages – we strengthen your entire digital footprint.
            </p>
            <p className="text-left">
              What that means for your brand:
            </p>
            <InfinityList
              theme="dark"
              list={[
                { content: "Stronger entity coverage that builds trust with AI models." },
                { content: "Faster, cleaner crawlability and site speed to maximise visibility." },
                { content: "Strategic content that answers intent – not just fills space." },
                { content: "A technical foundation that supports long-term organic growth." },
                { content: "Higher-quality placements in AI-powered experiences and search results." },
              ]}
            />
            <div className="w-full flex justify-center">
              <Link to={"/contact/"} target="_self" className="w-full 420:w-fit">
                <button className="w-full text-white font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-3 420:px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  Get an AI SEO Consultation
                </button>
              </Link>
            </div>
          </>
        )}
        Image="fintech2.webp"
        ImageBank={images}
      />
      <ApproachSection
        Header={"Our Proven Approach to AI Search Engine Optimisation"}
        subHeader={[
          "We keep the process simple and measurable. We focus on clear priorities, quick learning cycles, and plain English reporting.",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: "Full SEO Audit",
            content:
              "We benchmark analytics, crawl the site, review architecture, content, links, and speed to prioritise the highest impact fixes.",
          },
          {
            cardNumber: "2",
            cardTitle: "Keyword and Market Strategy",
            content:
              "We map demand, competitors, and entities, then group topics into programmes that align with commercial priorities and sales language.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Improvements",
            content:
              "We fix crawl issues, improve internal linking, enhance schema, refine templates, and speed up pages so models and users trust you.",
          },
          {
            cardNumber: "4",
            cardTitle: "Content Creation and Optimisation",
            content:
              "We produce specialised resources and refresh key pages to cover intent, support expertise, and improve conversion pathways across journeys.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation and Reporting",
            content:
              "We monitor rankings, traffic quality, and conversions, test hypotheses, and report actions, results, and next steps with clear owners.",
          },
        ]}
        CTACard={{
          content: "We make your site fast, clear, and ready to convert because visibility only matters when it drives real results.",
          ctaText: "Got questions? Let’s talk.",
        }}
      />
      <ExploreMoreSection
        Header={"Explore Our SEO Services for AI-Powered Search"}
        subHeader={
          "Choose the coverage you need today, then scale confidently. Each service is scoped to measurable outcomes, fully documented, and backed by clean, transparent reporting."
        }
        Cards={[
          {
            title: "Local SEO",
            content:
              "We optimise location pages, Google profiles, and citations to boost local visibility. Our team strengthens entity signals, improves NAP consistency, and builds trust through authentic reviews. This makes it easier for nearby customers to discover your business and choose you over competitors in local AI and search experiences.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../local-seo",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "National SEO",
            content:
              "We help brands capture nationwide demand with scalable site structures, topic clusters, and authoritative content. By aligning search strategy with your product positioning and sales language, we build a strong digital footprint that ranks across regions, supports commercial goals, and drives qualified traffic that actually converts.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../national-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Technical SEO",
            content:
              "We eliminate crawl depth issues, index bloat, and rendering problems that hold back performance. Our team enhances schema markup, Core Web Vitals, and overall site health. This ensures fast, stable, and structured experiences – giving AI models and search engines clear signals to trust, rank, and surface your content.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../technical-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Content Writing",
            content:
              "We create specialised, expert-led content that answers real questions and aligns with search intent. By blending human expertise with AI optimisation, we produce assets that support sales journeys, rank for competitive queries, and stand up to AI summarisation – ensuring your brand gets cited, clicked, and trusted.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "#",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Enterprise SEO",
            content:
              "We streamline complex SEO programmes for large organisations through structured governance, coordinated workflows, and clear reporting. By removing execution bottlenecks, we make enterprise SEO scalable and predictable – building brand visibility across multiple teams, domains, and AI surfaces without sacrificing speed or quality.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../enterprise-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Ecommerce SEO",
            content:
              "We optimise product data, navigation, and category architecture to make online stores faster, clearer, and more discoverable. Our ecommerce SEO strategies enhance site speed, fix structural issues, and improve conversion pathways. That means better rankings, stronger visibility in AI search, and smoother buying journeys for your customers.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../ecommerce-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Off-Page SEO",
            content:
              "We strengthen your domain authority through relevant mentions, earned links, and publisher-friendly narratives. No spammy tactics – just credible coverage that search engines and AI models trust. This builds lasting authority, improves rankings, and increases your brand’s chances of being referenced in AI-generated responses.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../off-page-seo",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "SEO Consulting",
            content:
              "We guide your team with actionable audits, roadmaps, and strategic QA. Our consulting approach aligns leadership goals with execution, enabling faster implementation and reduced waste. Whether in-house or hybrid, we help you scale AI SEO strategies effectively while maintaining brand standards and measurable business outcomes.",
            classStyle: "sticky top-0 1024:static",
            buttonLink: "../seo-consulting",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        CTA={{
          ctaText1: "Learn More About Our SEO Service",
          ctaText2: "Get an AI SEO Consultation",
        }}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"Why Choose Seek Marketing Partners?"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              Choose an AI SEO agency that treats outcomes as the brief. At Seek Marketing Partners, we build programmes leadership can measure – with clear milestones, accountable owners, and reporting that connects actions directly to pipeline, retention, and ROI.
            </p>
            <p className="text-_1626 text-white font-poppins">
              Our AI SEO services combine entity-focused strategy, disciplined technical execution, and specialised content operations. Every initiative is transparent, procurement-friendly, and built for commercial clarity.
            </p>
            <p className="text-_1626 text-white font-poppins">
              We prioritise simple narratives, clean data, and measurable wins your stakeholders can trust. By testing, learning, and iterating quickly, we help brands achieve durable visibility across both AI and search, reduce acquisition costs, and increase the quality of conversions over time – not just short-term traffic spikes.
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Ready to Improve Your AI Visibility? Let’s Talk"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Tell us your goals and constraints. Our expert team at Seek Marketing Partners will design a focused AI SEO strategy that delivers quick, high-impact wins first.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Then, we’ll build a clear, measurable roadmap to compound results, strengthen visibility across AI and search, and drive meaningful, sustained growth for your brand.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-3 420:px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get an AI SEO Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"nationalSEO2.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions about AI SEO"}
        faqData={[
          {
            question: "What is AI SEO?",
            answer: "AI SEO is the process of optimising your site’s content, structure, and entity signals so that search engines and AI systems can accurately understand, summarise, and recommend your brand in relevant contexts.",
          },
          {
            question: "How does AI SEO work?",
            answer: "It aligns technical foundations, entity coverage, and expert content with user intent. When your site sends strong, consistent signals, AI models are more likely to select, summarise, and feature your pages for relevant queries.",
          },
          {
            question: "Why does AI visibility matter?",
            answer: "AI summaries, overviews, and assistants now influence how users discover brands. Earning placement there increases qualified attention, safeguards your search demand, and ensures your brand remains visible even as organic click patterns shift.",
          },
          {
            question: "What are Google AI Overviews, and how do I appear there?",
            answer: "Google’s AI Overviews are generated summaries that appear at the top of some search results. You can appear by providing comprehensive entity coverage, answering intent clearly, maintaining strong technical health, and earning credible references and backlinks.",
          },
          {
            question: "How does AI choose what content to show?",
            answer: "AI systems evaluate intent match, authority, freshness, structure, and clarity. Pages that demonstrate genuine expertise, are easy to parse, and clearly resolve the query are more likely to be summarised or cited in AI responses.",
          },
          {
            question: "What kind of content works best for AI platforms?",
            answer: "Structured, expert-led resources that resolve questions efficiently, include credible evidence, and connect to related entities tend to perform best. This helps AI models understand context and increases your chances of being referenced.",
          },
          {
            question: "Is AI SEO only for large companies?",
            answer: "Not at all. Smaller brands can compete effectively by focusing on technical quality, topical depth, and user-first content. With consistent optimisation, your results and authority can scale alongside your resources.",
          },
          {
            question: "Why are we the best AI SEO agency for your business?",
            answer: "At Seek Marketing Partners, we combine specialist expertise with accountable delivery. Every AI SEO programme includes clear plans, open documentation, and measurable outcomes – so you always know what’s happening, why it matters, and how it drives results.",
          },
        ]}
      />
    </Layout>
  );
};

export default AISEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "ai-seo" }) {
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
