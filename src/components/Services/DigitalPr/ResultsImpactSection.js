import React from "react";
import Accordion from "../../Accordion";

const ResultsImpactSection = () => {
  const faq = [
    {
      question: "Sustained Traffic Growth",
      answer:
        "Our campaigns typically drive a 30–50% lift in organic traffic within the first six months without relying on paid channels.",
    },
    {
      question: "Improved Search Authority",
      answer:
        "Through strategic media placements and high-authority backlinks, our clients consistently see a 15–25% improvement in domain authority and organic ranking positions.",
    },
    {
      question: "Elevated Brand Positioning",
      answer:
        "Thought leadership content and media visibility help position your business as the go-to voice in your industry, building trust before the first conversation even starts.",
    },
    {
      question: "More Meaningful Coverage",
      answer:
        "We help brands earn 40–60% more high-quality media mentions in their first year, getting your name into the right conversations with the right audiences.",
    },
    {
      question: "Higher-Intent Leads",
      answer:
        "Stronger brand equity leads to a 20–30% improvement in lead quality. More decision-makers, less wasted time.",
    },
  ];

  return (
    <section className="py-20 px-10 lg:px-24">
      <div className="flex flex-col items-center mb-[56px]">
        <span className="text-seekblack font-farnham-text text-_3646 text-center">
          Results & Business Impact
        </span>
        <span className="lg:text-center font-poppins text-_1626 mt-8 max-w-[790px]">
          Our digital PR services are built to drive measurable business
          outcomes. From visibility to credibility to pipeline growth, we
          deliver performance that earns its place in your marketing stack.
          Here’s what you can expect:
        </span>
      </div>
      <Accordion data={faq} />

      <p className="mt-[56px] mx-auto lg:text-center font-poppins text-_1626 mt-8 max-w-[790px]">
        We don’t just promise outcomes—we measure them. Explore{" "}
        <a href="/digital-marketing-case-studies" className="text-seekred">
          our case studies
        </a>{" "}
        to see how our digital PR services have helped businesses like yours
        grow smarter and faster.
      </p>
    </section>
  );
};

export default ResultsImpactSection;
