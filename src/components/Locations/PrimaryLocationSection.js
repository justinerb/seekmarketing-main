import React, { useState } from "react";
import { useStaticQuery, graphql } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import LocationsCard from "./LocationsCard";
import locations from "../../pages/locations";

const PrimaryLocationSection = ({
  PrimaryImage,
  Header,
  Locations = [],
  Type = "default",
  CardType = 1,
  ItemPerPage = 8,
}) => {
  const dataImage = useStaticQuery(graphql`
    query dataImage {
      file(relativePath: { eq: "manchester.png" }) {
        id
        childImageSharp {
          gatsbyImageData(formats: WEBP, quality: 100)
        }
      }
    }
  `);

  // *********************
  //  PAGINATION VARIABLES
  // *********************
  const sortedList = Locations.sort((a, b) =>
    String(b.title)
      .toLocaleLowerCase()
      .localeCompare(String(a.title).toLocaleLowerCase()),
  );

  const [currentLimit, setCurrentLimit] = useState(ItemPerPage);
  const lastIndex = 1 * currentLimit;
  const firstIndex = lastIndex - currentLimit;
  const list = sortedList.slice(firstIndex, lastIndex);
  // *********************
  // console.log("Locations:", Locations);
  return (
    <section className="w-full bg-white flex flex-col gap-10 items-center 426:py-9 426:px-5">
      <div
        className={`w-full flex flex-col items-center gap-5 py-4 426:py-0 ${
          Type === "default" ? "bg-black" : "bg-seekgrey"
        } 426:bg-transparent`}
      >
        <GatsbyImage
          image={
            PrimaryImage
              ? PrimaryImage
              : dataImage?.file?.childImageSharp?.gatsbyImageData
          }
          alt={Header ? Header : "Digital Marketing Service Locations"}
          className="!w-full max-w-[1240px] px-[clamp(10px,5vw,80px)]"
          objectFit="contain"
        />
        <h2 className="text-_3040 md:text-_4050 1440:text-_4858 text-white 426:text-seekblack text-center font-farnham-text px-4 426:px-0">
          {Header ? Header : "Digital Marketing Service Locations in the UK"}
        </h2>
      </div>
      {/* LOCATION GRID LAYOUT */}
      {/* <div className="w-full grid grid-cols-2 md:grid-cols-3 1281:grid-cols-[repeat(auto-fit,clamp(279px,21vw,359px))] 1440:grid-cols-[repeat(auto-fit,clamp(279px,22.917vw,359px))] auto-rows-[1fr] gap-4 1281:gap-5 justify-evenly px-4 426:px-0 md:px-4 1024:px-8">
        {list.map((location, index) => {
          return (
            <LocationsCard
              key={index}
              data={location}
              CardType={CardType}
            ></LocationsCard>
          );
        })}
      </div> */}
      {list.length > 0 ? (
        <div className="w-full flex flex-row flex-wrap self-stretch items-center justify-center gap-[20px]">
          {list.map((location, index) => {
            return (
              <LocationsCard
                key={index}
                data={location}
                CardType={CardType}
              ></LocationsCard>
            );
          })}
        </div>
      ) : (
        <div className="w-full text-center block p-20">
          <p className="">No locations to show right now.</p>
        </div>
      )}

      <div className="w-full 540:w-[clamp(349px,70vw,700px)]  flex justify-center px-5 mb-10">
        <button
          className={`bg-seekred border-seekred border-[3px] text-_2030 769:text-_2535 1441:text-_3000 text-white font-farnham-text py-[10px] 1281:py-[17px] px-[clamp(30px,55px,80px)] rounded-[20px] w-full shadow-button ${
            list.length < sortedList.length ? `` : `hidden`
          }`}
          onClick={() => {
            setCurrentLimit((limit) => limit + ItemPerPage);
          }}
        >
          View More UK Locations
        </button>
      </div>
    </section>
  );
};

export default PrimaryLocationSection;
