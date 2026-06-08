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

const managedSEO = ({ location, data }) => {
  const images = data.allFile.nodes;
  return (
    <Layout>
      <HeroSection
        Header="Fully Managed SEO Services That Bring You More Sales"
        Content="Focus on your customers while we drive growth. Our Managed SEO Services deliver a dedicated team to plan, optimise, and scale your organic traffic. From technical SEO to content and authority building, we provide consistent, data-driven results for lean teams seeking sustainable, measurable, and reliable SEO performance."
        CTA={{ Text: "Get an SEO Consultation", Link: "/contact/" }}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <ChallengesSection
        Header={"What are Managed SEO Services?"}
        htmlContent={(
          <>
            <p className="text-left">
              Managed SEO Services are an all-in-one solution for businesses that need consistent, scalable search growth without stretching internal teams. Many small businesses don’t fail because of ambition—they fail because of limited bandwidth and scattered execution.
            </p>
            <p className="text-left">
              SEO demands coordinated effort across technical fixes, content optimisation, and authority building, but without a clear system, progress stalls. Managed SEO eliminates that friction by giving you one accountable team handling audits, briefs, internal linking, on-page optimisation, digital PR outreach, and performance reporting.
            </p>
            <p className="text-left">
              Instead of juggling multiple vendors or guessing priorities, you get a structured, revenue-focused approach that targets the 20% of tasks driving 80% of results. With a reliable cadence and continuous monitoring, rankings stay stable even when your team is focused elsewhere. That’s what makes fully managed SEO Services a smarter, results-driven option for lean, fast-growing UK or US teams.
            </p>
          </>
        )}
        Image="nationalSEO2.webp"
        ImageBank={images}
      />
      <BenefitsSection
        Header={"Why risk planning matters to your growth"}
        htmlContent={(
          <>
            <p className="text-left">
              Organic growth stalls when unseen risks pile up. That’s why we plan for the obstacles that slow teams down—and build systems to keep momentum visible
            </p>
            <p className="text-left">
              When content approvals drag, we shift focus to refreshing high-potential pages, repurposing webinars and decks, and tightening internal links so progress never pauses. When a developer queues block fixes, we batch issues, document reproduction steps, and quantify impact so engineering can prioritise fast.
            </p>
            <p className="text-left">
              Seasonality is no surprise—we analyse three years of trend data to set achievable targets and publish pre-season content that matures before peak demand. And because stakeholders change, we restate the plan and the “why” monthly, ensuring new decision-makers step in without losing clarity or rhythm. Sustainable results start with anticipating what could slow them.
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
        Header={"Our Managed SEO Services Approach"}
        subHeader={[
          "We don’t sell magic bullets. Our SEO service follows a strategic, phased approach that builds sustainable momentum over time. Each stage strengthens the last, from repairing fundamentals to scaling authority and reach.",
          "Our method ensures measurable progress and accountability on a monthly basis. We handle the execution so your team can focus on strategy, confident that performance and growth will compound continuously.",
        ]}
        Cards={[
          {
            cardNumber: "1",
            cardTitle: " Full Website Audit",
            content:
              "We analyse your website’s structure, speed, content, and technical setup to uncover the issues preventing stronger search performance and conversions.",
          },
          {
            cardNumber: "2",
            cardTitle: "Custom Strategy",
            content:
              "Every business is different. We create a tailored, data-backed SEO plan shaped around your goals, audience behaviour, and market opportunities.",
          },
          {
            cardNumber: "3",
            cardTitle: "Technical SEO Upgrades",
            content:
              "We resolve crawl inefficiencies, speed problems, and mobile usability issues that impact rankings, visibility, and overall user experience.",
          },
          {
            cardNumber: "4",
            cardTitle: "Search-Focused Content",
            content:
              "We create targeted, keyword-led content that answers user intent, improves relevance, and strengthens your authority in competitive search spaces.",
          },
          {
            cardNumber: "5",
            cardTitle: "Ongoing Optimisation",
            content:
              "SEO requires consistency. We track performance, test updates, and make continuous improvements to maintain steady growth and reliable results.",
          },
        ]}
        CTACard={{
          content: "Boost your SEO performance with a managed solution that delivers consistent growth. Book your consultation today and let our team handle optimisation, strategy, and measurable results.",
          ctaText: "We Know You Have Questions - Ask Us Here",
        }}
      />
      <ExploreMoreSection
        Header={"Results & benefits you can measure"}
        subHeader={
          "Leadership needs clarity, not vanity metrics. Managed SEO only creates real business impact when every action maps directly to a KPI and measurable outcome. Our reporting framework ensures transparency, accountability, and momentum—so your team can see progress, act fast, and allocate resources with confidence"
        }
        Cards={[
          {
            title: "Leading Indicators (Health)",
            content:
              "We monitor technical health through crawl status, index coverage, Core Web Vitals, structured data validity, sitemap integrity, and internal link efficiency. These early signals reveal crawlability issues before they escalate—ensuring your website remains search-friendly, fast, and technically sound at all times.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Conversion Impact",
            content:
              "We tie SEO directly to measurable business results. By tracking assisted conversions, form fills, lead quality, and conversion rates on priority pages, we connect visibility to actual revenue outcomes. Full pipeline attribution (first- and last-touch) reveals which efforts truly drive sales opportunities.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Content Performance",
            content:
              "We assess how efficiently your team executes and optimises. Metrics include coverage of key topics, brief-to-publish velocity, internal link adoption, and uplift from refreshed content versus new pages. This ensures your editorial resources drive compounding results, not just content output.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Authority Growth",
            content:
              "We measure growth through the lens of relevance and quality, not volume. Tracking new referring domains by topical authority, link velocity, and placement quality ensures a clean, natural link profile—building domain trust without junk links or manipulative footprints.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Visibility & Ranking Movement",
            content:
              "We track ranking distribution across position buckets to highlight true upward movement. Growth in non-brand impressions and rich-result eligibility signals increased authority and SERP visibility—helping you understand not just if you’re ranking, but where momentum is accelerating.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Commercial View",
            content:
              "We align SEO outcomes with financial performance and quarterly forecast accuracy. This view helps leadership validate ROI, model future investment, and make informed budgeting decisions based on real growth data—not assumptions.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-1.png",
          },
          {
            title: "Traffic Quality",
            content:
              "Our focus isn’t on inflated traffic numbers—it’s on qualified, intent-matched visitors. We evaluate non-brand clicks, landing-page engagement, and search intent accuracy, filtering out noisy branded spikes. This gives a genuine view of audience quality and helps teams act on meaningful performance trends.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
          {
            title: "Decision Log",
            content:
              "Every report closes with a clear decision log: what changed, why it changed, and what actions we’ll take next—including what we’re intentionally pausing. This ensures alignment, keeps focus on high-return activities, and drives continuous, evidence-based improvement.",
            classStyle: "sticky top-0 1024:static",
            imageSrc: "SEO-services-2.png",
          },
        ]}
        ImageBank={images}
      />
      <WhyChooseSection
        Header={"What Makes Seek Marketing Partners Different"}
        Content={(
          <div className="flex flex-col gap-[30px] max-w-[844px]">
            <p className="text-_1626 text-white font-poppins">
              At Seek Marketing Partners, we don’t believe in one-size-fits-all marketing strategies — we believe in building partnerships that drive measurable growth.
            </p>
            <p className="text-_1626 text-white font-poppins">
              What makes us different is our ability to bridge strategy, creativity, and data into one cohesive system designed around your business goals. We dive deep into your brand’s ecosystem to understand what drives revenue, not just clicks or impressions. Our team combines technical expertise, cross-industry insights, and a hands-on approach to deliver solutions that create real business impact. From developing data-driven campaigns to optimising digital performance and strengthening brand identity, every strategy is built with precision and accountability.
            </p>
            <p className="text-_1626 text-white font-poppins">
              At Seek Marketing Partners, we don’t just execute marketing tasks — we become an extension of your team, ensuring every initiative moves your business forward with clarity, confidence, and long-term scalability.
            </p>
          </div>
        )}
      />
      <ReadyToBoost
        Header={"Get Results with Managed SEO That Delivers"}
        Content={(
          <>
            <p className="text-_1626 text-white font-poppins font-medium">
              Stop guessing and start growing. Book a consultation with Seek Marketing Partners to uncover your biggest SEO opportunities, fix performance gaps, and build a strategy that compounds results month after month.
            </p>
            <p className="text-_1626 text-white font-poppins font-medium">
              Our managed SEO service drives measurable growth, freeing your team to focus on what matters most—winning new business.
            </p>
            <Link to="/contact" className="flex justify-center">
              <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                Get an SEO Consultation
              </button>
            </Link>
          </>
        )}
        ImageBank={images}
        Image={"whiteLabelPPC2.webp"}
      />
      <Faqs
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What are Managed SEO Services?",
            answer: "Managed SEO services provide complete end-to-end optimisation. A dedicated team manages technical audits, on-page improvements, and content growth—handling planning, execution, and reporting to deliver measurable, consistent results without the complexity of managing multiple vendors or in-house specialists.",
          },
          {
            question: "How do Managed SEO Services differ from DIY or partial SEO?",
            answer: "Managed SEO Services replaces fragmented efforts with a unified growth system. Our UK-based team handles audits, optimisation, outreach, and reporting—offering small businesses enterprise-level SEO capabilities without overhead or coordination hassle, ensuring long-term visibility and steady organic performance improvement.",
          },
          {
            question: "What types of businesses benefit most from a Fully Managed SEO Service?",
            answer: "Fully managed SEO service is ideal for small and mid-sized businesses lacking time or in-house expertise. If you rely on consistent organic growth, our service ensures predictable progress through structured execution, freeing your team to focus on core operations.",
          },
          {
            question: "What’s included in your Managed SEO Campaigns?",
            answer: "Our managed SEO campaigns combine technical fixes, content creation, link-building, and authority growth. We prioritise high-impact actions that drive measurable gains. You approve strategy; we manage execution, quality assurance, and transparent performance tracking aligned with your business goals.",
          },
          {
            question: "How soon can I expect results from Managed SEO?",
            answer: `While SEO takes time to mature, most clients notice ranking, indexation, and engagement improvements within 60–90 days. Over <a href="https://www.seo.com/blog/how-long-does-seo-take/" className="text-seekred hover:underline">6–12 months</a>, managed SEO produces sustained growth in visibility, organic traffic, and conversions through consistent optimisation and iterative refinement.`,
          },
          {
            question: "How do you measure success in a Managed SEO Service?",
            answer: "We focus on KPIs linked to revenue, not vanity metrics. Reports highlight conversion rate, cost-per-lead, and topic coverage—explaining changes, impact, and next steps—keeping your SEO strategy transparent, accountable, and directly connected to business performance outcomes.",
          },
          {
            question: "How do Managed SEO Services handle technical issues?",
            answer: "Our technical team conducts continuous audits, Core Web Vitals checks, and schema validation. When dev queues are full, we prioritise fixes by ROI impact—providing clear documentation and steps to help engineers resolve critical SEO blockers efficiently.",
          },
        ]}
      />
    </Layout>
  );
};

export default managedSEO;

export const data = graphql`
  query {
    seo: wpService(slug: { eq: "managed-seo" }) {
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
