import React from "react";
import CaseStudyCard from "./CaseStudyCard";

const CaseStudyFeatured = ({ data }) => {
  return (
    // hide the overflow rows so everything is in 1 row
    <div
      className="w-full hidden lg:grid gap-4 lg:gap-0 lg:justify-items-stretch grid-rows-1 3xl:grid-cols-4 2xl:grid-cols-3 lg:grid-cols-2 grid-cols-1
        lg:[&>:nth-child(n+3)]:hidden
        2xl:[&>:nth-child(n+3)]:flex
        2xl:[&>:nth-child(n+4)]:hidden
        3xl:[&>:nth-child(n+4)]:flex
        3xl:[&>:nth-child(n+5)]:hidden"
    >
      {data.map((caseStudy, index) => (
        <CaseStudyCard key={index} data={caseStudy} />
      ))}
    </div>
  );
};

export default CaseStudyFeatured;