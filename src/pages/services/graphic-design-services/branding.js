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

const Branding = ({ location, data }) => {
  const images = data.allFile.nodes;
  
  return(
    <Layout>
      <HeroSection 
        header={"Elevate Your Brand With Strategic Branding Services"}
        subText={"Every business is fighting for attention, so your brand needs more than just a logo. It needs a clear, compelling presence that sets you apart. That’s where Seek Marketing Partners’ branding services come in. We turn complex market challenges into powerful brand strategies and unforgettable visual identities that speak directly to your audience."}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
      />
      <Breadcrumb location={location} className="bg-gray-100" />
      <WhatIsGraphicDesign 
        header={"Branding Services Built for Competitive Advantage"}
        content={(
          <>
            <p>
              Branding services are more than just design. They’re essential business tools that drive recognition, build trust, and open doors to lasting customer relationships. As seasoned brand design experts, we help organisations cut through the market noise by creating coherent and compelling <a href="https://www.investopedia.com/terms/b/brand-identity.asp">brand identities</a> that speak directly to their target audiences. 
            </p>
            <p>
              Our approach uses deep market insights and strategic planning to craft bespoke brand strategies that align with your business goals, ensuring your brand stands out and delivers measurable growth. With our proven brand development solutions, we maintain and evolve your brand’s relevance, keeping you competitive as markets and customer expectations shift.
            </p>
            <p>
              Effective branding also supports every part of your marketing ecosystem, from digital campaigns to sales enablement. We build identities that strengthen performance across channels, improving message clarity, boosting conversion rates, and making your brand easier to buy from at every stage of the customer journey.
            </p>
          </>
        )}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
        image={null}
        images={images}
      />
      <ImportanceOfGraphicDesign 
        header={"How Strategic Branding Drives Business Performance"}
        content={(
          <>
            <p>
              Strong branding doesn’t just help your business get noticed - it makes your entire marketing ecosystem work harder. When your visual identity and messaging align with your goals, every interaction becomes clearer, more confident, and more persuasive.
            </p>
            <p>
              Here’s how strong branding delivers measurable results:
            </p>
            <InfinityList 
              theme={"light"}
              list={[
                { title: "Stronger Market Positioning:", content: "Clear, confident branding helps customers understand what makes you different, making it easier to win against competitors." },
                { title: "Higher Marketing ROI:", content: "When campaigns are built on a focused brand foundation, you spend less time fixing inconsistencies and more time driving performance." },
                { title: "Faster Customer Decisions:", content: "A recognisable, trustworthy identity reduces hesitation and speeds up buying behaviour." },
                { title: "Scalable Growth:", content: "A strategic brand scales smoothly as you expand into new markets, launch new products, or add business units." },
                { title: "Employee Alignment:", content: "Strong branding inspires internal teams, creating unity around purpose, values, and messaging." },
              ]}
            />
            <p>
              When branding is treated as a strategic tool, it strengthens every part of your business - from marketing performance to customer loyalty and long-term growth.
            </p>
          </>
        )}
      />
      <WhatWeOffer 
        header={"The Brand Design Services We Offer"}
        subText={"At Seek Marketing Partners, our branding services offer a comprehensive range of strategic and creative solutions tailored to the unique needs of mid-size and enterprise clients. We specialise in:"}
        cards={[
          {
            title: "Brand Strategy Services",
            content: "We define your market position, messaging and value proposition using data-led insight. This gives your brand a clear competitive edge and a focused narrative that drives performance across every channel.",
            image: "whatweoffer1.png"
          },
          {
            title: "Brand Identity Design Services",
            content: "We create distinctive logos, visual systems, colour palettes and typography built for recognition and scalability. Every visual decision is crafted to remain consistent across campaigns, platforms and future brand growth.",
            image: "whatweoffer2.png"
          },
          {
            title: "Brand Development Services",
            content: "We support governance, internal adoption and ongoing refinement to keep your brand relevant as markets evolve. This ensures your identity continues to serve real business goals and customer expectations.",
            image: "whatweoffer3.png"
          },
        ]}
        ctaContent={`<p className="font-bold">Ready to build a brand that performs? Let’s create one built for growth.</p>`}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
        images={images}
      />
      <DesignThatWorks 
        header={"Branding That Works Across Channels & Customer Touchpoints"}
        subText={"Branding isn’t just about how you look - it’s about how you’re recognised, remembered, and chosen. Strong brand architecture supports marketing, sales, and customer experience across every channel. Here’s how strategic branding delivers:"}
        cards={[
          {
            title: "Brand Positioning",
            content: "A clear position defines what makes you different and why customers should choose you. Strong positioning makes your brand memorable, competitive, and easier to market.",
            image: "design1.png"
          },
          {
            title: "Messaging & Voice",
            content: "Consistent messaging builds trust by speaking with clarity and purpose. We develop voice systems that support campaigns, sales enablement, and customer communication with confidence and impact.",
            image: "design2.png"
          },
          {
            title: "Visual Identity Systems",
            content: "Effective branding goes beyond a logo. We build full identity systems - colours, typography, layouts and usage rules - that stay consistent everywhere your brand appears.",
            image: "design3.png"
          },
          {
            title: "Guidelines & Governance",
            content: "Governance ensures your brand is used correctly by internal teams, agencies, and partners. With structured guidelines, every asset reinforces your brand instead of weakening it.",
            image: "design4.png"
          },
          {
            title: "Multi-Channel Integration",
            content: "Strong branding supports paid ads, websites, content, and offline collateral with the same voice and look. When everything aligns, your campaigns perform better, customers convert faster, and recognition grows over time.",
            image: "design5.png"
          },
        ]}
        ctaText={"Get a Design Consultation Today"}
        ctaLink={"/contact"}
        images={images}
      />
      <OurApproach 
        header={"Our Branding Process: Strategic, Collaborative & Built to Perform"}
        subText={"At Seek Marketing Partners, we combine market insight with creative expertise to build brands that don’t just look strong - they deliver measurable commercial results. Here’s how our branding process works:"}
        columns={[
          { title: "Discovery & Research", content: "Before developing any brand assets, we take a deep dive into your market, competitors, and audience. This helps us uncover your unique value and provides the strategic foundation every decision will be built." },
          { title: "Strategic Planning", content: "Our brand strategy services define your unique positioning, messaging frameworks, and value propositions, setting a clear direction for everything that follows." },
          { title: "Creative Development", content: "Our experienced brand design experts translate strategy into impactful visual systems, from logos to full identity kits. Every element is built to work consistently across print, digital, and campaign activity." },
          { title: "Implementation & Governance", content: `We provide detailed guidelines, training, and brand management frameworks to ensure consistent application and long-term <a href="https://www.adobe.com/uk/express/learn/blog/maintaining-brand-integrity">brand integrity</a>.` },
          { title: "Continuous Evolution", content: "Brands must adapt as markets shift. We provide ongoing brand development to maintain relevance, protect equity, and support your organisation as it grows and enters new markets." },
        ]}
        ctaText={"Learn More About Us"}
        ctaLink={"/about"}
        images={images}
      />
      <DesignWithMarketing 
        header={"Branding Services with a Commercial Mindset"}
        content={(
          <>
            <p>
              Choosing the right branding partner makes a measurable difference to how your organisation is seen and how it performs. That’s why medium and large businesses choose Seek Marketing Partners to define and elevate their brand.
            </p>
            <InfinityList 
              theme={"dark"}
              list={[
                { title: "Strategic Expertise:", content: "We build brands using research, market analysis and competitor insight, ensuring your identity is grounded in commercial reality - not creative guesswork." },
                { title: "Business Alignment:", content: "Our branding supports your wider goals, from revenue growth to market expansion, so every decision strengthens performance." },
                { title: "Enterprise-Level Experience:", content: "We understand the complexity of larger organisations, including multi-brand structures, diverse audiences and stakeholder alignment." },
                { title: "Scalable Identity Systems:", content: "We design brand assets that stay consistent across campaigns, regions, departments and partner channels, removing confusion and protecting brand value." },
                { title: "Measurable Brand Results:", content: "We link branding to performance indicators such as recognition, engagement and conversion, ensuring your investment delivers real business impact." },
              ]}
            />
            <p>
              When you choose Seek Marketing Partners, you gain a brand built for clarity, credibility and long-term competitive advantage.
            </p>
          </>
        )}
      />
      <Faqs 
        faqTitle={"Frequently Asked Questions"}
        faqData={[
          {
            question: "How long does the branding process typically take?",
            answer: "The timeline varies depending on your organisation’s needs and project complexity. Usually, our branding services, from initial research through strategy, design, and implementation, may take between 6 to 12 weeks. We provide a detailed schedule during the discovery phase to keep everything transparent and on track."
          },
          {
            question: "Can you help if we don’t have all the data or insights for our brand strategy?",
            answer: "Absolutely. Our branding experts begin with thorough market and audience research as part of our brand strategy services. If you don’t have complete data, we can gather and analyse the necessary information to build a solid, evidence-based brand foundation tailored to your market."
          },
          {
            question: "What is included in your brand identity design services?",
            answer: "Our brand identity design solutions cover everything from logo creation, colour palettes, typography, and brand patterns to comprehensive visual identity systems. We ensure your brand looks coherent and performs consistently across digital platforms, print materials, and physical spaces."
          },
          {
            question: "How do you ensure consistent brand application across complex organisations?",
            answer: "That’s where our brand development services come in. We provide brand governance frameworks, detailed guidelines, and internal workshops designed to empower your teams. This ensures a scalable, consistent application of your brand across departments, offices, and product lines."
          },
          {
            question: "How do you measure the success of your branding services?",
            answer: "We establish clear, measurable metrics aligned with your business goals at the outset. Using ongoing performance measurement tools, we track brand recognition, customer engagement, and market impact. Our data-driven approach ensures your brand delivers tangible returns and continuous improvement."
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

export default Branding;

export const data = graphql`
query{
  seo: wpService(slug: {eq: "branding"}) {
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