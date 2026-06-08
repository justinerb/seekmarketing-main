import React from "react";
import { Link } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";

const LocationsCard = ({ data, CardType = 1 }) => {
  // console.log("Card Data:", data);
  return (
    <div>
      {CardType === 1 && (
        <article
          className="
          flex flex-col bg-black p-2.5 gap-[19px] w-[165px] h-[150px] 
          md:gap-[16.93px] md:p-[13.54px] md:h-[175px] md:w-[220px] 
          1024:h-[150px] 1024:w-[280px] 
          xl:gap-[17.385px] 
          1440:gap-[24px] 1440:p-[16px] 1440:h-[469px] 1440:w-[330px] 
          3xl:h-[504px] 3xl:w-[359px]
        "
        >
          {/* max-w-[clamp(165px,28.646vw,280px)] 1281:max-w-[clamp(279px,21vw,359px)] 1440:max-w-[clamp(279px,22.917vw,359px)] */}
          {data.locationImage ? (
            <div className="hidden 1440:flex justify-center items-center w-full h-[251.583px] aspect-[1.3] bg-seekgrey">
              <GatsbyImage
                image={data.locationImage}
                className="w-full h-full"
                objectFit="cover"
              />
            </div>
          ) : (
            <div className="hidden 1440:flex justify-center items-center w-full h-[251.583px] aspect-[1.3] bg-seekgrey">
              [Image]
            </div>
          )}
          <div className="flex flex-col gap-2 px-1">
            <Link to={`/locations/${data.locationSlug}`}>
              <h3 className="text-_1826 426:text-_2030 1441:text-_2838 text-white font-poppins font-bold 426:font-medium underline tracking-[-0.54px] 426:tracking-[-0.6px] 1441:tracking-[-0.84px]">
                {data.locationName ? data.locationName : "Unknown Location"}
              </h3>
            </Link>
            {data.subLocations && data.subLocations.length > 0 && (
              <div className="flex flex-col gap-1">
                {data.subLocations.map((subLocation) => (
                  <Link
                    to={`/locations/${data.locationSlug}/${subLocation.locationSlug}`}
                    key={subLocation.locationSlug}
                    className="flex gap-1.5 items-center"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="mb-[5px] w-5 1281:w-[24px] h-5 1281:h-[24px]"
                    >
                      <path
                        d="M12 12.75C13.6569 12.75 15 11.4069 15 9.75C15 8.09315 13.6569 6.75 12 6.75C10.3431 6.75 9 8.09315 9 9.75C9 11.4069 10.3431 12.75 12 12.75Z"
                        stroke="#F64068"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M19.5 9.75C19.5 16.5 12 21.75 12 21.75C12 21.75 4.5 16.5 4.5 9.75C4.5 7.76088 5.29018 5.85322 6.6967 4.4467C8.10322 3.04018 10.0109 2.25 12 2.25C13.9891 2.25 15.8968 3.04018 17.3033 4.4467C18.7098 5.85322 19.5 7.76088 19.5 9.75V9.75Z"
                        stroke="#F64068"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-_1626 426:text-_1826 1281:text-_2024 1441:text-_2100 text-white font-poppins underline">
                      {subLocation.locationName}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </article>
      )}
      {/* ALTERNATIVE CARD TYPE */}
      {CardType === 2 && (
        <article
          className="
          flex flex-col bg-seekgrey p-[16px] gap-[20px] gap-y-[24px] w-[165px] h-[60px] 
          md:w-[224px] 1024:w-[280px] 1440:h-[350px] 1440:w-[330px] 3xl:w-[357px]
        "
        >
          {/* max-w-[clamp(165px,28.646vw,280px)] 1281:max-w-[clamp(279px,21vw,359px)] 1440:max-w-[clamp(279px,22.917vw,359px)] */}
          {data.locationImage ? (
            <div className="hidden 1440:flex justify-center items-center w-full h-[251.583px] aspect-[1.3] bg-seekgrey">
              <GatsbyImage
                image={data.locationImage}
                className="w-full h-full"
                objectFit="cover"
              />
            </div>
          ) : (
            <div className="hidden 1440:flex justify-center items-center w-full h-[251.583px] aspect-[1.3] bg-seekgrey">
              [Image]
            </div>
          )}
          <div className="flex flex-col gap-2 px-1 justify-center 1440:justify-end">
            <Link to={`/locations/${data.locationSlug}`}>
              <h3 className="text-[120%] overflow-hidden text-ellipsis text-nowrap md:text-_2030 text-white font-poppins font-semibold md:font-medium underline tracking-[-0.54px] 426:tracking-[-0.6px] 1441:tracking-[-0.84px]">
                {data.locationName ? data.locationName : "Unknown Location"}
              </h3>
            </Link>
          </div>
        </article>
      )}
    </div>
  );
};

export default LocationsCard;
