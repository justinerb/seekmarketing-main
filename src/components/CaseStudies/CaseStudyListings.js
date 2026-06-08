import React from "react";
import CaseStudyCard from "./CaseStudyCard";
import { useState } from "react";

const CaseStudyListings = ({ ItemPerPage = 8, data, services, industries }) => {
  console.log("🚀 ~ CaseStudyListings ~ validatedData:", data);
  
  const [filteredByService, setFilteredByService] = useState("");
  const filteredByServiceList =
    filteredByService === ""
      ? data
      : filteredByService === "all"
        ? data
        : data.filter((caseStudy) => caseStudy?.services?.map((service) => service?.name).includes(filteredByService));

  function handleServiceChange(event) {
    setFilteredByService(event.target.value);
  }

  console.log("🚀 ~ CaseStudyListings ~ filteredByServiceList: ", filteredByService);

  const [filteredByIndustry, setFilteredByIndustry] = useState("");
  const filteredByIndustryList =
    filteredByIndustry === ""
      ? filteredByServiceList
      : filteredByIndustry === "all"
        ? filteredByServiceList
        : filteredByServiceList.filter((caseStudy) => caseStudy?.industries?.map((industry) => industry?.name).includes(filteredByIndustry));

  console.log("🚀 ~ CaseStudyListings ~ filteredByIndustryList: ", filteredByIndustryList);

  function handleIndustryChange(event) {
    setFilteredByIndustry(event.target.value);
  }

  const [currentLimit, setCurrentLimit] = useState(ItemPerPage);
  const lastIndex = 1 * currentLimit;
  const firstIndex = lastIndex - currentLimit;

  // Sorts the filtered list so that those with featuredImage are prioritized
  const list = [...filteredByIndustryList]
    .sort((a, b) => Number(!!b.featuredImage) - Number(!!a.featuredImage))
    .slice(firstIndex, lastIndex);

  return (
    <div className="px-5 lg:px-0 mb-16 flex flex-col items-center">
      <div className="w-full flex flex-wrap sm:flex-row flex-col justify-center gap-[30px] mb-8 lg:mb-14">
        <div className="sm:w-fit w-full h-fit relative">
          <select
            name="category"
            id="category"
            className="pl-[30px] pr-[50px] py-[10px] bg-seekred lg:bg-transparent border border-seekred text-white lg:text-seekblack appearance-none sm:w-fit w-full"
            value={filteredByService}
            onChange={handleServiceChange}
          >
            <option className="text-white lg:text-seekgrey" value="" disabled selected>
              Filter By Service
            </option>
            <option value="all">All</option>
            {services?.map((service, index) => {
              return (
                <option key={index} value={service.title}>
                  {service.title}
                </option>
              );
            })}
          </select>
          <span className="absolute h-full top-0 right-[25px] flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="11"
              viewBox="0 0 15 11"
              className="fill-white lg:fill-[#6f7b8a]"
            >
              <path
                id="Polygon_3"
                data-name="Polygon 3"
                d="M7.5,0,15,11H0Z"
                transform="translate(15 11) rotate(180)"
              />
            </svg>
          </span>
        </div>
        <div className="sm:w-fit w-full h-fit relative">
          <select
            name="sort"
            id="sort"
            className="pl-[30px] pr-[50px] py-[10px] bg-seekred lg:bg-transparent border border-seekred text-white lg:text-seekblack appearance-none sm:w-fit w-full"
            value={filteredByIndustry}
            onChange={handleIndustryChange}
          >
            <option className="text-white lg:text-seekgrey" value="" disabled selected>
              Filter By Industry
            </option>
            <option value="all">All</option>
            {industries?.map((industry, index) => {
              return (
                <option key={index} value={industry.title}>
                 {industry.title}
                </option>
              );
            })}
          </select>
          <span className="absolute h-full top-0 right-[25px] flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="11"
              viewBox="0 0 15 11"
              className="fill-white lg:fill-[#6f7b8a]"
            >
              <path
                id="Polygon_3"
                data-name="Polygon 3"
                d="M7.5,0,15,11H0Z"
                transform="translate(15 11) rotate(180)"
              />
            </svg>
          </span>
        </div>
      </div>
      <div className="w-full grid gap-4 lg:gap-0 lg:justify-items-stretch 3xl:grid-cols-4 2xl:grid-cols-3 md:grid-cols-2 grid-cols-1 pb-16 lg:grid-rows-[auto_1fr]">
        {list.map((caseStudy, index) => {
          return <CaseStudyCard key={index} data={caseStudy}></CaseStudyCard>;
        })}
      </div>

      <button
        className={`bg-seekblack text-_1626 text-white px-[50px] py-[17px] rounded-[20px] w-fit ${list.length < currentLimit ? `hidden` : ``
          }`}
        onClick={() => {
          setCurrentLimit((limit) => limit + ItemPerPage);
        }}
      >
        More Case Studies
      </button>
    </div>
  );
};

export default CaseStudyListings;
