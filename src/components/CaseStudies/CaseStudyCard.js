import React, { useState, useRef, useEffect } from "react";
import { GatsbyImage, StaticImage, getImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

// test image background
import TestImageBG from "../../images/Digital_PR.png"

const remapServiceSlugLink = (slug) => {
  // just to make sure yeah
  slug = String(slug).replace(/\//g, '').toLowerCase();

  if (slug === 'seo') return '/services/search-engine-optimisation/';
  if (slug === 'ppc') return '/services/pay-per-click/'; 
  if (slug === 'google-ads-management') return '/services/pay-per-click/google-ads-management/'; 
  if (slug === 'paid-search') return '/services/search-engine-optimisation/'; 
  if (slug === 'web-development') return '/services/web-development-services/'; 
  if (slug === 'paid-social') return '/services/white-label-digital-marketing/'; 
  if (slug === 'paid-media') return '/services/social-media-marketing-services/'; 
  if (slug === 'creative-strategy') return '/services/digital-pr-services/'; 
  if (slug === 'strategy') return '/services/content-marketing-services/'; 

  return '/digital-marketing-services/';
};

const CaseStudyCard = ({ data }) => {
  const image = getImage(data.featuredImage);
  const logo = getImage(data.logo);

  const [servicesOverflow, setServicesOverflow] = useState(false);
  const servicesContainerRef = useRef(null);
  const servicesContentRef = useRef(null);

  const [industriesOverflow, setIndustriesOverflow] = useState(false);
  const industriesContainerRef = useRef(null);
  const industriesContentRef = useRef(null);

  useEffect(() => {
    const checkOverflow = () => {
      if (servicesContentRef.current && servicesContainerRef.current) {
        setServicesOverflow(servicesContentRef.current.scrollWidth > servicesContainerRef.current.clientWidth);
      }
      if (industriesContentRef.current && industriesContainerRef.current) {
        setIndustriesOverflow(industriesContentRef.current.scrollWidth > industriesContainerRef.current.clientWidth);
      }
    };

    // A small delay ensures that images and fonts have loaded, which can affect width.
    const timeoutId = setTimeout(checkOverflow, 100);
    window.addEventListener('resize', checkOverflow);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', checkOverflow);
    };
  }, [data.services, data.industries]);

  const serviceLinks = data?.services
    ?.sort((a, b) => a.name.length - b.name.length)
    .map((service, index) => (
      <>
        <Link key={`${index}-s`} to={remapServiceSlugLink(service.slug)} className="flex items-center space-x-2">
          <p className="font-poppins text-_1424 text-center text-white lg:text-seekblack underline">{service.name}</p>
        </Link>
        {index !== data.services.length - 1 && <span className="font-poppins text-_1424 text-white lg:text-seekblack">,&nbsp;</span>}
      </>
    ));

  const industryTags = data?.industries
    ?.sort((a, b) => a.name.length - b.name.length)
    .map((industry, index) => (
      <span
        key={`${index}-i`}
        style={{ backgroundColor: industry.color, color: industry.textColor }}
        className="font-poppins text-_1424 text-center px-2 pt-1 bg-green-950 text-white rounded-md mr-2"
      >
        {industry.name}
      </span>
    ));
  return (
    <Link
      to={data.slug}
      className="group flex flex-col w-full overflow-hidden lg:min-w-[400px] lg:h-[900px] lg:justify-between lg:py-6 transform transition-transform duration-200 ease-in-out bg-seekblack lg:bg-none"
    >
      {/* For the background image in desktop view */}
      {image && (
        <GatsbyImage
          alt={data.name}
          image={image}
          className="w-full h-full object-cover object-center transition duration-1000 hover:scale-150 -z-10 hidden lg:block !absolute top-0 left-0"
        />
      )}

      {/* For the logo on the top left in desktop view */}
      {logo ? (
        <div className="hidden lg:block w-1/3 h-[100px] lg:pl-6">
          <GatsbyImage
            alt={data.name}
            image={logo}
            className="h-full hidden lg:block lg:pl-6"
            objectFit="contain"
            objectPosition="center"
          />
        </div>
      ) : (
        <div className="hidden lg:block w-full h-1"></div>
      )}

      {/* For the featured image in mobile view */}
      {image ? (
        <GatsbyImage
          alt={data.name}
          image={image}
          class="w-full h-[300px] object-cover lg:hidden"
        />
      ) : (
        // Temporary placeholder for case studies with no featured image
        <div className="w-full h-[300px] bg-seekgrey lg:hidden"></div>
      )}

      <div className="flex flex-col justify-between p-8 lg:p-6 lg:mr-6 bg-seekblack lg:bg-white">
        <div className="flex w-full justify-between lg:justify-start items-start mb-6">
          <h3 className="font-farnham-text text-_2125 text-white lg:text-seekblack font-semibold">{data.name}</h3>
          {logo && (
            <div className="lg:hidden w-1/4 h-[45px]">
              <GatsbyImage
                alt={data.name}
                image={logo}
                className="h-full lg:hidden lg:pl-6"
                objectFit="contain"
              />
            </div>
          )}
        </div>
        <div className="flex w-full flex-col justify-center gap-2">
          <div className="flex w-full gap-2">
            <p className="font-poppins text-_1424 text-seekred text-nowrap">Service Provided: </p>
            <div ref={servicesContainerRef} className="relative flex w-full overflow-x-hidden">
              <div ref={servicesContentRef} className={`flex whitespace-nowrap ${servicesOverflow ? 'group-hover:animate-marquee' : ''}`}>
                {serviceLinks}
              </div>
              {servicesOverflow && (
                <div className="absolute top-0 flex whitespace-nowrap group-hover:animate-marquee2">
                  {serviceLinks}
                </div>
              )}
            </div>
          </div>
          <div className="flex w-full gap-2 items-center">
            <p className="font-poppins text-_1424 text-seekred">Industry: </p>
            <div ref={industriesContainerRef} className="relative flex w-full overflow-x-hidden">
              <div ref={industriesContentRef} className={`flex whitespace-nowrap ${industriesOverflow ? 'group-hover:animate-marquee' : ''}`}>
                {industryTags}
              </div>
              {industriesOverflow && (
                <div className="absolute top-0 flex whitespace-nowrap group-hover:animate-marquee2">
                  {industryTags}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CaseStudyCard;
