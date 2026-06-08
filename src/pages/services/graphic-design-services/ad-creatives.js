import React from "react";

import HeroSection from "../../../components/Services/GraphicDesignServices/HeroSection";
import WhatIsGraphicDesign from "../../../components/Services/GraphicDesignServices/WhatIsGraphicDesign";
import ImportanceOfGraphicDesign from "../../../components/Services/GraphicDesignServices/ImportanceOfGraphicDesign";
import WhatWeOffer from "../../../components/Services/GraphicDesignServices/WhatWeOffer";
import DesignThatWorks from "../../../components/Services/GraphicDesignServices/DesignThatWorks";
import OurApproach from "../../../components/Services/GraphicDesignServices/OurApproach";

import LetsMakeSomething from "../../../components/Services/GraphicDesignServices/LetsMakeSomething";
import DesignWithMarketing from "../../../components/Services/GraphicDesignServices/DesignWithMarketing";

import Layout from "../../../components/Layout";
import SEO from "../../../components/SEO/SEO";
import Faqs from "../../../components/Faqs";
import InfinityList from "../../../components/InfinityList";
import { Breadcrumb } from "../../../components/Breadcrumb";

import { graphql } from "gatsby";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
)

const AdCreatives = ({ location, data }) => {
  const images = data.allFile.nodes;
  
  return(
    <Layout>
      <HeroSection 
        header={"Ad Creative Services That Drive Real Results"}
        subText={"Looking for high-performance ad creative services that actually deliver? At Seek Marketing Partners, we don’t just make ads look good - we make sure they work. Backed by data, designed with precision, and tested for results, our creative output fuels serious business growth. Whether you’re after bold visuals, thumb-stopping carousels, or scroll-worthy videos, our team builds creative that cuts through the noise and drives action."}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhatIsGraphicDesign 
        header={"Why Ad Creatives Matter in Advertising"}
        content={(
          <>
            <p>
              First impressions <a href="https://www.researchgate.net/publication/220208334_Attention_web_designers_You_have_50_milliseconds_to_make_a_good_first_impression_Behaviour_and_Information_Technology_252_115-126">happen in milliseconds</a>. And in digital marketing, that means your visuals need to hit fast. Great ad creative services can lift click-through rates, reduce cost-per-click, and elevate your brand above the competition.
            </p>
            <p>
              Platforms like Facebook, Instagram, and Google reward engaging, high-quality content - but most brands fall short. That’s where Seek Marketing Partners comes in. As a performance-led ad creative agency, we understand the balance between creativity and strategy.
            </p>
            <p>
              Still running outdated banners or mismatched branding? That’s not just an eyesore - it’s costing you conversions. Through smart advertising design, we help turn ad spend into real ROI.
            </p>
          </>
        )}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <ImportanceOfGraphicDesign 
        header={"Problems We Solve with Our Ad Creative Services"}
        content={(
          <>
            <p>
              Ad performance depends on creative, yet too many brands settle for visuals and messaging that miss the mark. Here’s what our ad creative services help you overcome:
            </p>
            <InfinityList 
              theme={"light"}
              list={[
                { title: "Lack of In-House Design Resources:", content: "We fill the gap with expert creative support that scales when your team can’t." },
                { title: "Underwhelming Visuals That Reduce CTR:", content: "Strong, performance-led design boosts engagement and gets more people clicking." },
                { title: "Off-Brand Creative That Weakens Trust:", content: "Consistent branding builds recognition and strengthens credibility across every campaign." },
                { title: "One-Size-Fits-All Ads That Don’t Convert:", content: "We tailor ads to audiences, platforms and goals, improving conversion efficiency." },
                { title: "Delayed Timelines and Disjointed Production:", content: "Our process delivers faster execution with clear communication and smooth handovers." },
              ]}
            />
            <p>
              Our advertising design services bring clarity, consistency, and results. Whether you're launching a new campaign or scaling existing ones, we make sure your creative matches your ambition.
            </p>
          </>
        )}
      />
      <WhatWeOffer 
        header={"What You Get with Our Ad Creative Services"}
        subText={"At Seek Marketing Partners, we’re more than an ad creative agency - we’re your creative growth partner. Our offerings include:"}
        cards={[
          {
            title: "Static Image Ads",
            content: "Designed for high-impact delivery on social and display. These are ideal for clear messaging and strong branding, helping your offer stand out instantly. Perfect for campaigns where simplicity and speed matter.",
            image: "whatweoffer1.png"
          },
          {
            title: "Video & Motion Graphics",
            content: "Boost engagement with dynamic creatives built for mobile-first platforms. Use animated visuals or short-form videos to tell stories, explain features, or showcase products in action.",
            image: "whatweoffer2.png"
          },
          {
            title: "Carousel & Multi-Frame Ads",
            content: "Perfect for storytelling and layered messaging. Each frame can highlight a unique benefit or walk users through a process to increase engagement and click-through.",
            image: "whatweoffer3.png"
          },
          {
            title: "Platform-Specific Formats",
            content: "Facebook, LinkedIn, Google Display, TikTok, YouTube. Our creatives are built to meet the visual specs, best practices, and audience behaviour unique to each platform.",
            image: "whatweoffer4.png"
          },
          {
            title: "Brand-Aligned Visuals",
            content: "Every asset reflects your tone, colours, and visual identity. We maintain consistency across all creatives to strengthen brand recognition and professionalism.",
            image: "whatweoffer5.png"
          },
        ]}
        ctaContent={`<p className="font-bold">Ready to elevate your ad performance? Let’s create campaigns that deliver results.</p>`}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
        images={images}
      />
      <DesignThatWorks 
        header={"Creative Advertising That Moves Audiences to Action"}
        subText={"Effective ad creative does more than deliver a message - it makes people care enough to click, learn and buy. Our ad design approach blends brand clarity with performance thinking to turn attention into revenue."}
        cards={[
          {
            title: "Attention That Cuts Through",
            content: "Your ads compete with endless content, so the first impression must work hard. We design visuals that stop the scroll and earn a split-second of attention when it matters most.",
            image: "design1.png"
          },
          {
            title: "Storytelling That Sells",
            content: "Great ads don’t just show a product - they communicate a value your audience connects to. We craft narratives that highlight benefits, solve pain points and drive curiosity.",
            image: "design2.png"
          },
          {
            title: "Creatives Built for Velocity",
            content: "Campaigns move fast, and ads need to keep pace. Our assets are designed for quick deployment, rapid A/B testing and easy scaling across multiple audiences.",
            image: "design3.png"
          },
          {
            title: "Frameworks for Every Platform",
            content: "Creative that performs on one channel may fail on another. We design using platform-specific behaviours, ensuring each asset fits how people swipe, search, scroll and tap.",
            image: "design4.png"
          },
          {
            title: "Data-Led Optimisation",
            content: "Performance doesn’t end at launch. We analyse results to refine visuals, messaging and formats, continuously improving your return on ad spend.",
            image: "design5.png"
          },
        ]}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
        images={images}
      />
      <OurApproach 
        header={"How Our Ad Creative Process Works"}
        subText={"Our process is built around performance, speed, and collaboration. Here’s what working with us looks like:"}
        columns={[
          { title: "Creative Brief & Discovery", content: "We start by aligning with your brand, audience and campaign goals. This ensures every creative decision serves clear commercial objectives." },
          { title: "Concept Ideation", content: "Our creative team develops initial concepts structured for performance. Each idea is benchmarked against industry standards and platform best practices." },
          { title: "Design Production", content: "Our designers and copywriters bring approved concepts to life with compelling visuals and clear messaging. Every asset is built to grab attention and drive action." },
          { title: "Review & Refinement", content: "We share drafts, gather feedback and refine the creative together. This collaborative approach ensures the final assets meet both brand and performance expectations." },
          { title: "Delivery & Formatting", content: "Final creatives are provided in all required formats and specifications. You walk away with ad assets ready to upload, launch and scale across any platform." },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <DesignWithMarketing 
        header={"Ad Creative with a Performance Mindset"}
        content={(
          <>
            <p>
              Choosing the right ad creative partner can make a measurable difference to how your campaigns perform — and how efficiently they scale. Here’s why Seek Marketing Partners is the smart choice:
            </p>
            <InfinityList 
              theme={"dark"}
              list={[
                { title: "Performance-First Thinking:", content: "We don’t design for aesthetics alone. Every creative we produce is tested, optimised, and built to meet campaign goals." },
                { title: "Cross-Disciplinary Team:", content: "Your ads benefit from designers, copywriters and strategists working together. This ensures your visuals, messaging, and positioning all support performance." },
                { title: "Speed & Scalability:", content: "We deliver fast without cutting corners. Our workflow supports rapid deployment and easy scaling across multiple platforms." },
                { title: "Data-Led Creativity:", content: "Decisions are backed by behavioural insight, platform benchmarks, and campaign data. Your creatives aren’t guesswork - they’re evidence-driven." },
                { title: "Trusted by Agencies & Brands:", content: "We support in-house teams and creative agencies behind the scenes. Growing brands rely on us when performance matters most." },
              ]}
            />
          </>
        )}
      />
      <Faqs 
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "What is ad creative?",
            answer: "Ad creative refers to the visual and messaging elements of an advertisement, such as images, videos, headlines, and copy. It’s what your audience sees and interacts with on digital platforms. Effective ad creative grabs attention, communicates your offer, and motivates action."
          },
          {
            question: "What does ad creative do?",
            answer: "Ad creative plays a critical role in campaign performance by attracting attention and encouraging clicks or conversions. It visually communicates the value of your product or service to your audience. Strong creative drives better engagement, lower ad costs, and higher returns."
          },
          {
            question: "What billing options do you offer?",
            answer: "We offer flexible billing options tailored to your needs - including project-based pricing, monthly retainers, or custom packages. For long-term clients, we also provide bundled service discounts. All quotes are transparent and agreed upfront."
          },
          {
            question: "What makes our ad design services different?",
            answer: "Our designs are built with performance in mind - every asset is backed by a marketing strategy and tested for results. We combine in-house design talent with data-driven insights to craft ads that not only look good but convert. Plus, we’re fast, responsive, and deeply collaborative."
          },
          {
            question: "Who’s the best fit for your ad design services?",
            answer: "We work best with mid-sized and enterprise businesses, agencies, or marketing teams running frequent campaigns. If you need high-quality, on-brand, fast-turnaround creatives that scale - we’re your people. We also offer white-label support for agency partners."
          },
          {
            question: "Do you do custom plans?",
            answer: "Yes. Every business is different, and so are its creative needs. We offer fully customised packages based on the volume, type, and frequency of deliverables. Just tell us what you're after, and we’ll build a plan that fits."
          },
          {
            question: "What are the benefits of ad creative services?",
            answer: `Great ad creative <a href="https://www.forbes.com/councils/forbesagencycouncil/2022/12/07/visual-marketing-the-power-of-images--videos-for-promoting-your-brand/">boosts brand visibility</a>, improves <a href="https://support.google.com/google-ads/answer/2615875">click-through rates</a>, and increases conversions. It ensures your advertising spend goes further by delivering a better return on investment. It also reinforces brand identity across multiple platforms.`
          },
          {
            question: "Why is ad creative important?",
            answer: "Ad creative is the first thing your audience sees - and often the reason they click (or don’t). It influences perception, drives engagement, and directly impacts campaign outcomes. Without compelling visuals and messaging, even the best offers can underperform."
          },
          {
            question: "What is advertising design?",
            answer: "Advertising design is the process of crafting visual content specifically for promotional purposes. It involves combining images, typography, colour, and layout to convey a brand’s message effectively. Our advertising design services focus on clarity, impact, and conversion."
          },
        ]}
      />
      {/* <LetsMakeSomething 
        header={""}
        content={(
          <>
          
          </>
        )}
        ctaText1={""}
        ctaLink1={""}
        ctaText2={""}
        ctaLink2={""}
        image={""}
        images={images}
      /> */}
    </Layout>
  )
}

export default AdCreatives;

export const data = graphql`
query{
  seo: wpService(slug: {eq: "ad-creatives"}) {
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
`