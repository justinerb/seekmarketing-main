import React from "react";
import { Link, useStaticQuery, graphql } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";

const HubHeroSection = () => {
  const data = useStaticQuery(graphql`
    query videoBG {
      wpMediaItem(filename: { eq: "locations-hero-large-colour.webm" }) {
        id
        publicUrl
      }
      file(relativePath: { eq: "SMPIconWhite.png" }) {
        id
        childImageSharp {
          gatsbyImageData(formats: WEBP, quality: 100, width: 95)
        }
      }
    }
  `);
  return (
    <section>
      <div className="w-full flex flex-col items-center px-5 1440:px-[53px] py-[50px] 426:pt-[55px] 426:pb-[105px] relative">
        {/* Background Image Absolute positioning */}
        <div className="absolute inset-0 z-[1]">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            {/* <source src={data?.wpMediaItem?.publicUrl} type="video/webm" /> */}
            <source
              src="https://seeksocial.uk/wp-content/uploads/2026/02/locations-hero-large-colour.webm"
              type="video/webm"
            />
          </video>
        </div>
        <div className="w-full max-w-[1175px] flex flex-col items-center gap-y-[35px] 1025:gap-y-[60px] relative z-10">
          <GatsbyImage
            image={data?.file?.childImageSharp?.gatsbyImageData}
            alt="Seek Marketing Partners Icon"
            className=" hidden 426:block 391:w-[70px] 769:w-[90px] 1025:w-[62px] 1440:w-auto"
          />
          <div className="p-5 bg-black opacity-85 rounded-[20px] flex flex-col items-center gap-y-[35px]">
            <h1 className="text-center tracking-[-1px]">
              <span className="text-_4000 md:text-_4600 1025:text-_5656 text-white text-center font-farnham-text">
                Digital Marketing Locations:
              </span>{" "}
              <span className="text-_4000 md:text-_4600 1025:text-_5656 text-white text-center font-farnham-text whitespace-nowrap">
                Where We Operate
              </span>
            </h1>
            <p className="hidden 426:block text-_1826 769:text-_2134 lg:text-_2838 text-white text-center font-poppins">
              Seek Marketing Partners delivers enterprise-ready programmes
              across digital marketing locations in the UK, the US, Canada, and
              many more.
            </p>
            <p className="hidden 426:block text-_1826 769:text-_2134 lg:text-_2838 text-white text-center font-poppins">
              We plan, build, and optimise where your customers search, focusing
              on the places where digital marketing matters most to you. With
              clear goals, clean data, and accountable delivery, attention turns
              into pipeline and revenue.
            </p>
          </div>
          <div className="hidden 426:flex flex-col lg:flex-row justify-between gap-x-12 1281:gap-x-16 gap-y-5">
            <Link to="/contact/">
              <button className="bg-seekblue border-seekblue border-[3px] text-_2030 769:text-_2535 1441:text-_3000 text-white font-farnham-text py-[10px] 1281:py-[17px] px-[clamp(30px,55px,80px)] rounded-[20px] w-full shadow-button">
                Book a Free Consultation
              </button>
            </Link>
            <Link to="/contact/">
              <button className="bg-seekoffwhite border-seekblue border-[3px] text-_2030 769:text-_2535 1441:text-_3000 text-seekblue font-farnham-text py-[10px] 1281:py-[17px] px-[clamp(30px,55px,80px)] rounded-[20px] w-full shadow-button">
                Get a Free Website Audit
              </button>
            </Link>
          </div>
        </div>
      </div>
      {/* MOBILE LAYOUT */}
      <div className="w-full max-w-[1135px] flex 426:hidden bg-white p-5 flex-col items-center gap-y-[35px] 1025:gap-y-[60px] relative z-10 mt-2.5">
        <p className="text-_1826 769:text-_2134 lg:text-_2800 text-seekblack text-center font-poppins">
          Seek Marketing Partners delivers enterprise-ready programmes across
          digital marketing locations in the UK, the US, Canada, and many more.
        </p>
        <p className="text-_1826 769:text-_2134 lg:text-_2800 text-seekblack text-center font-poppins">
          We plan, build, and optimise where your customers search, focusing on
          the places where digital marketing matters most to you. With clear
          goals, clean data, and accountable delivery, attention turns into
          pipeline and revenue.
        </p>
        <div className="w-full flex flex-col gap-x-16 gap-y-5 mb-10">
          <Link to="#">
            <button className="bg-seekblue border-seekblue border-[3px] text-_2030 text-white font-farnham-text py-[7px] px-[clamp(30px,55px,80px)] rounded-[20px] w-full shadow-button">
              Book a Free Consultation
            </button>
          </Link>
          <Link to="#">
            <button className="bg-seekoffwhite border-seekblue border-[3px] text-_2030 text-seekblue font-farnham-text py-[7px] px-[clamp(30px,55px,80px)] rounded-[20px] w-full shadow-button">
              Get a Free Website Audit
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HubHeroSection;
