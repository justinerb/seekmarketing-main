import React from "react";
import Accordion from "../../Accordion";

const LeadGenFaqSection = () => {
  const faq = [
    {
      question: "Higher-Quality Leads",
      answer:
        "Our targeted approach ensures that the leads generated are not just numerous but also highly qualified. Clients have experienced up to a 50% increase in engagement and a significant boost in high-quality leads through our tailored campaigns.",
    },
    {
      question: "Lower Cost per Acquisition",
      answer:
        "By optimising ad spend and focusing on high-performing channels, we've helped clients achieve a 90% decrease in cost per lead (CPL), making their marketing budgets more efficient.",
    },
    {
      question: "Increased Lead Volume",
      answer:
        "Our strategies have led to over a 300% increase in leads from ads for our clients, demonstrating our ability to scale lead generation effectively.",
    },
    {
      question: "Shorter Sales Cycles",
      answer:
        "Through precise targeting and compelling messaging, we've enabled clients to reduce their sales cycles, allowing for quicker conversions and faster revenue generation.",
    },
    {
      question: "Scalable Demand Engines",
      answer:
        "We build lead generation systems that are not only effective but also scalable, ensuring sustained growth as your business expands.",
    },
  ];
  return (
    <section className="xl:max-w-screen-3xl xl:mx-auto py-12 px-8 md:py-0 md:pb-10 md:px-28 2xl:px-32">
      <div className="max-w-[1150px] mx-auto mb-8">
        <p className="font-farnham-text text-_3646 pb-8 text-center">
          Real Results From Our Lead Generation Services
        </p>
        <p className="lg:text-center text-_1626">
          At Seek Marketing Partners, our lead generation services are
          engineered to deliver tangible, measurable outcomes. We focus on
          strategies that not only attract leads but also convert them into
          loyal customers, ensuring your marketing efforts translate into real
          business growth.
        </p>
      </div>
      <Accordion data={faq} />
      {/* <p className="lg:text-center text-_1626 mt-8">
        We don't just promise results—we deliver them. Our data-driven strategies and continuous 
        optimisation ensure that your lead generation efforts yield the highest return on investment. 
        Explore our case studies to see how Seek Marketing Partners has transformed businesses like 
        yours through effective lead generation strategies.
      </p> */}
    </section>
  );
};

export default LeadGenFaqSection;
