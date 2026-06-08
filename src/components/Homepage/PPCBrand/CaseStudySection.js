import React, { useEffect } from "react";

/* Partner -- Images where normalized with 500x181 */
import AustinWerner from "../../../images/AustinWerner.png";
import ExpHand from "../../../images/ExpHand.png";
import DorotGardens from "../../../images/Dorot_Logo_White_RGB.webp";
import BoatingDC from "../../../images/boating-dc-logo-w.webp";
import AdventuresUnbound from "../../../images/AdventuresUnbound.png";
import Recontainers from "../../../images/recontainers.webp";

import DynamicImage from "../../DynamicImage";

const ArrowSvg = ({ ...props }) => {
  return (
    <svg
      width="69"
      height="39"
      viewBox="0 0 69 39"
      fill="inherit"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M54.0607 21.0607C54.6464 20.4749 54.6464 19.5251 54.0607 18.9393L44.5147 9.3934C43.9289 8.80761 42.9792 8.80761 42.3934 9.3934C41.8076 9.97918 41.8076 10.9289 42.3934 11.5147L50.8787 20L42.3934 28.4853C41.8076 29.0711 41.8076 30.0208 42.3934 30.6066C42.9792 31.1924 43.9289 31.1924 44.5147 30.6066L54.0607 21.0607ZM2 19.5H3.5C3.5 10.6634 10.6634 3.5 19.5 3.5V2V0.5C9.00659 0.5 0.5 9.00659 0.5 19.5H2ZM19.5 2V3.5H49.5V2V0.5H19.5V2ZM49.5 2V3.5C58.3366 3.5 65.5 10.6634 65.5 19.5H67H68.5C68.5 9.00659 59.9934 0.5 49.5 0.5V2ZM67 19.5H65.5C65.5 28.3366 58.3366 35.5 49.5 35.5V37V38.5C59.9934 38.5 68.5 29.9934 68.5 19.5H67ZM49.5 37V35.5H19.5V37V38.5H49.5V37ZM19.5 37V35.5C10.6634 35.5 3.5 28.3366 3.5 19.5H2H0.5C0.5 29.9934 9.00659 38.5 19.5 38.5V37ZM17 20V21.5H53V20V18.5H17V20Z" />
    </svg>
  );
};

let partnerCount = 1;
const partnerItemIdx = "home-partner-item-";

const Partner = ({
  title,
  subtitle,
  image,
  imageContainerStyle,
  inverted = false,
  url = null,
  children,
  imageBank,
}) => {
  const index = partnerCount++;
  return (
    <div
      id={`${partnerItemIdx}${index}`}
      data-index={index}
      className={`transition-colors ease-in-out duration-500 partner-item snap-start min-w-fit sm:min-w-[499px] md:min-w-[567px] xl:min-h-[567px] xl:min-w-fit py-8 overflow-hidden
         1024:min-w-[768px] 1024:p-12 xl:px-0
         flex flex-col items-center text-white ${
           inverted
             ? "bg-seekblack md:hover:bg-seekgrey fill-white md:hover:fill-seekblack"
             : "bg-seekgrey md:hover:bg-seekblack fill-seekblack md:hover:fill-white"
         }`}
    >
      <div className={`${imageContainerStyle}`}>
        {imageBank ? (
          <DynamicImage
            src={image}
            images={imageBank}
            className="w-full h-full"
            objectFit="contain"
          />
        ) : (
          <img
            alt={title}
            src={image}
            className="w-full h-full object-contain"
          />
        )}
      </div>
      <div className="px-10 flex flex-col flex-grow">
        <div className="flex-grow text-white md:min-h-[127px] my-5 text-_1626">
          {children}
        </div>
        <div className="text-left w-full py-8 mt-10">
          <p className="text-_2125">{title}</p>
          <p className="text-_1626">{subtitle}</p>
          <a href={url === null ? "/contact" : url}>
            <ArrowSvg className="mt-6" />
          </a>
        </div>
      </div>
    </div>
  );
};

const LinkItems = ({ onClickHandler }) => {
  const links = [];

  for (let i = 1; i <= 6; i++) {
    links.push(
      <a
        key={`item-${i}`}
        href="/contact"
        data-index={i}
        className="rounded-full size-4 border-2 border-seekgrey bg-seekgrey"
        onClick={onClickHandler}
      ></a>
    );
  }

  return <>{links}</>;
};

const CaseStudySection = ({ header, content, casestudies = [], imageBank }) => {
  useEffect(() => {
    const partnerC = document.getElementById("partner-container");
    partnerC.onscrollsnapchange = (ev) => {
      resetLinkHighLight();
      const sEl = ev.snapTargetInline;
      const sIndex = sEl.getAttribute("data-index");
      highLightLink(sIndex);
    };
    //highLightLink(1);
  }, []);

  const highLightLink = (itemIndex) => {
    const linkItemC = document.getElementById("link-item-container");
    linkItemC?.childNodes.forEach((node) => {
      const index = parseInt(node.getAttribute("data-index"));
      if (index === parseInt(itemIndex)) {
        node.classList.replace("bg-seekgrey", "bg-seekyellow");
      }
    });
  };

  const resetLinkHighLight = () => {
    const linkItemC = document.getElementById("link-item-container");
    linkItemC?.childNodes.forEach((node) => {
      node.classList.replace("bg-seekyellow", "bg-seekgrey");
    });
  };
  const onClickHandler = (e) => {
    e.preventDefault();
    const el = e.target;
    const itemIdx = parseInt(el.getAttribute("data-index"));
    const itemDiv = document.getElementById(`${partnerItemIdx}${itemIdx}`);
    resetLinkHighLight();
    el.classList.replace("bg-seekgrey", "bg-seekyellow");
    itemDiv.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  };

  return (
    <section className="lg:mr-0">
      <div className="w-full bg-gray-100 xl:bg-white xl:py-0 xl:pb-10 px-0 py-20 pb-28 ">
        <div className="xl:max-w-screen-3xl m-auto mb-14 px-6 md:px-12 lg:px-16 text-center">
          <h2 className="text-_3646 font-farnham-text text-seekblue">
            {header ? header : "Case Study Snapshots"}
            <span className="mt-2 mb-10 h-[2px] w-[60px] mx-auto block bg-seekblue"></span>
          </h2>
          <p className="text-_1626">
            {content
              ? content
              : "Now that you know more about the support we can provide, what about the results? Well, here are some of our 'greatest hits', taken from amongst the many different companies who have worked with us as their digital marketing partner over the years."}
          </p>
        </div>

        {/*<div className="flex flex-row overflow-x-auto snap-x snap-mandatory 2xl:overflow-hidden 2xl:grid 2xl:grid-cols-3">*/}
        <div className="sm:pl-12 xl:p-0">
          {casestudies.length > 0 ? (
            <div
              id="partner-container"
              className="xl:grid xl:grid-cols-3 flex flex-row gap-x-10 xl:gap-0 overflow-x-auto snap-x snap-mandatory"
            >
              {casestudies.map((cStudy) => {
                return (
                  <Partner
                    inverted={cStudy.inverted}
                    title={cStudy.title}
                    subtitle={cStudy.subtitle}
                    image={cStudy.image}
                    url={cStudy.url}
                    imageBank={imageBank}
                    imageContainerStyle={cStudy.imageContainerStyle}
                  >
                    {cStudy.content}
                  </Partner>
                );
              })}
            </div>
          ) : (
            <div
              id="partner-container"
              className="xl:grid xl:grid-cols-3 flex flex-row gap-x-10 xl:gap-0 overflow-x-auto snap-x snap-mandatory"
            >
              <Partner
                title="Austin Werner"
                subtitle="Tech Recruitment Agency"
                image={AustinWerner}
                url={"/digital-marketing-case-studies/austin-werner/"}
              >
                <div className="pl-5">
                  <p className="list-item pl-2">
                    Double the number of keywords ranking worldwide
                  </p>
                  <p className="list-item pl-2">
                    400% increase in Google searh impressions
                  </p>
                  <p className="list-item pl-2">All in just three months</p>
                </div>
              </Partner>
              <Partner
                inverted={true}
                title="ExpHand"
                subtitle="Prosthetic Arm Manufacturer"
                image={ExpHand}
                url={"/digital-marketing-case-studies/exphand-prosthetics/"}
              >
                <div className="pl-5">
                  <p className="list-item pl-2">
                    More than 300% increase in total keyword rankings
                  </p>
                  <p className="list-item pl-2">
                    12x the number of page-1 rankings
                  </p>
                  <p className="list-item pl-2">
                    More than 567% increase in site traffic
                  </p>
                </div>
              </Partner>
              <Partner
                title="Dorot Gardens"
                subtitle="Food & Beverage"
                image={DorotGardens}
                imageContainerStyle={"max-h-[181px] max-w-[500px]"}
                url={"/digital-marketing-case-studies/dorot-gardens/"}
              >
                <div className="pl-5">
                  <p className="list-item pl-2">
                    More than 90% increase in total and new users
                  </p>
                  <p className="list-item pl-2">
                    More than 120% increase in returning users
                  </p>
                  <p className="list-item pl-2">
                    More than 75% increase in conversions
                  </p>
                </div>
              </Partner>
              <Partner
                inverted={true}
                title="Boating in DC (PPC)"
                subtitle="Hospitality"
                image={BoatingDC}
                imageContainerStyle={"max-h-[181px] max-w-[500px]"}
                url={"/digital-marketing-case-studies/boating-in-dc-ppc/"}
              >
                <div className="pl-5">
                  <p className="list-item pl-2">
                    Purchases up by more than 14%
                  </p>
                  <p className="list-item pl-2">
                    Phone call leads more than 157%
                  </p>
                  <p className="list-item pl-2">
                    Overall performance improvement
                  </p>
                </div>
              </Partner>
              <Partner
                title="Guest Services Inc."
                subtitle="Hospitality Management"
                image={AdventuresUnbound}
                url={"/digital-marketing-case-studies/adventures-unbound/"}
              >
                <div className="pl-5">
                  <p className="list-item pl-2">
                    780% increase in conversions / key events
                  </p>
                  <p className="list-item pl-2">
                    More than 4300% increase in Google search impressions
                  </p>
                  <p className="list-item pl-2">
                    More than 31,000% increase in total number of keywords
                    ranking worldwide
                  </p>
                </div>
              </Partner>
              <Partner
                inverted={true}
                title="Recontainers Direct"
                subtitle="eCommerce"
                image={Recontainers}
                imageContainerStyle={"max-h-[181px] max-w-[500px] p-8"}
                url={"/digital-marketing-case-studies/recontainers-direct/"}
              >
                <div className="pl-5">
                  <p className="list-item pl-2">
                    More than 1000% increase in total and new users
                  </p>
                  <p className="list-item pl-2">
                    More than 750% increase in returning users
                  </p>
                  <p className="list-item pl-2">
                    More than 900% increase in overall event count
                  </p>
                </div>
              </Partner>
            </div>
          )}
        </div>
        <div
          id="link-item-container"
          className="xl:hidden flex flex-row gap-5 pt-10 mx-auto items-center justify-center"
        >
          <LinkItems onClickHandler={onClickHandler} />
        </div>
      </div>
    </section>
  );
};

export default CaseStudySection;
