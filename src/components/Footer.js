import React, { useEffect, useState } from "react";
import { StaticImage } from "gatsby-plugin-image";
import LinkedinIcon from "../images/Linkedin.svg";
import { Link } from "gatsby";
import { useForm } from "react-hook-form";
import axios from "axios";
import { GoCheckCircleFill } from "react-icons/go";
import { BsFacebook } from "react-icons/bs";
import { FaTiktok } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import AskSeek from "../components/AskSeek";
import ReCAPTCHA from "react-google-recaptcha";

const Footer = () => {
  return (
    <footer className="bg-seekblack text-white py-20 px-12">
      <AskSeek></AskSeek>
      <div className="text-center lg:hidden">
        <Link to="/">
          <StaticImage
            alt="Logo"
            className="mb-8 -mt-8 mx-auto"
            src="../images/SMPLogoWhiteFull.png"
            width={146}
            height={55}
          />
        </Link>
      </div>
      <div className="mx-auto flex flex-col md:grid md:grid-cols-2 1024:grid-cols-2 1366:grid-cols-3 2xl:grid-cols-[480px_repeat(2,auto)_minmax(0,250px)] gap-16 md:gap-10 justify-between">
        {/* SMP DETAILS COLUMN */}
        <div className="flex-1 lg:min-w-[250px] md:col-span-2 1024:col-span-1">
          <Link to="/">
            <StaticImage
              alt="Logo"
              className="mb-4 -mt-8 !hidden lg:!inline-block"
              src="../images/SMPLogoWhiteFull.png"
              width={225}
              height={84}
            ></StaticImage>
          </Link>
          <p className="mb-8 text-_1420 text-white font-normal font-poppins">
            Seek Marketing Partners are the leading digital marketing agency in
            the UK, delivering successful, data-driven digital marketing to
            businesses worldwide.
          </p>
          <div className="text-gray-300 text-_1420 space-y-2 text-nowrap font-poppins">
            <div>
              <Link
                to="https://maps.app.goo.gl/HVCE8mdzdFVgD59YA"
                className="text-wrap"
              >
                <span className="font-semibold text-white text-_1420">
                  Address
                </span>{" "}
                : 10 St. Marys Place, Bury, England, BL9 0DZ
              </Link>
            </div>
            <div>
              <Link to="tel:+44(0)1617687372">
                <span className="font-semibold text-white text-_1420">
                  Phone
                </span>{" "}
                : +44 (0) 161 768 7372
              </Link>
            </div>
            <div>
              <Link
                to="mailto:hello@seekmarketingpartners.com"
                className="tracking-tight sm:tracking-normal 1440:tracking-normal"
              >
                <span className="font-semibold text-white text-_1420">
                  Email
                </span>{" "}
                : hello@seekmarketing
                <br className="block md:hidden" />
                partners.com
              </Link>
            </div>
          </div>
          <div className="flex space-x-4 mt-8 mb-2">
            <a
              href="https://www.linkedin.com/company/seekmarketingpartners/"
              className=""
            >
              <img src={LinkedinIcon} alt="LinkedIn" className="w-10 h-10" />
            </a>
            <a href="https://www.facebook.com/share/1CpFLyDVsj/?mibextid=wwXIfr">
              <BsFacebook size={40} color="#6f7b8a" fill="#6f7b8a" />
            </a>
            <a href="https://www.tiktok.com/@seekmarketingpartners?_t=ZN-8yDIC2YyAze&_r=1">
              <FaTiktok size={40} color="#6f7b8a" fill="#6f7b8a"></FaTiktok>
            </a>
            <a href="https://www.instagram.com/seekmarketingpartners/">
              <FaInstagram
                size={40}
                color="#6f7b8a"
                fill="#6f7b8a"
              ></FaInstagram>
            </a>
          </div>
        </div>

        {/* SERVICES COLUMN */}
        <div className="flex flex-col 1440:flex-1">
          <h3 className="text-_2125 font-semibold mb-2">Services</h3>
          <div className="w-12 h-1 bg-gray-600 mb-6" />
          <ul className="text-gray-400 space-y-2 text-_1420 text-wrap whitespace-break-spaces font-poppins">
            <li>
              <a href="/services/content-marketing-services">
                Content Marketing Services
              </a>
            </li>
            <li>
              <a href="/services/conversion-rate-optimisation-services">
                Conversion Rate Optimisation
              </a>
            </li>
            <li>
              <a href="/services/data-science-marketing-agency">
                Data Science & Analytics
              </a>
            </li>
            <li>
              <a href="/services/digital-pr-services">Digital PR</a>
            </li>
            <li>
              <a href="/services/graphic-design-services">Graphic Design</a>
            </li>
            <li>
              <a href="/services/lead-generation-services">Lead Generation</a>
            </li>
            <li>
              <a href="/services/search-engine-optimisation">
                Search Engine Optimisation
              </a>
            </li>
            <li>
              <a href="/services/web-development-services">Web Development</a>
            </li>
            <li>
              <a href="/services/pay-per-click">PPC Advertising</a>
            </li>
            <li>
              <a href="/services/white-label-digital-marketing">
                White Label Digital Marketing
              </a>
            </li>
          </ul>
        </div>

        {/* INDUSTRY COLUMN */}
        <div className="flex flex-col 1440:flex-1">
          <Link to="/locations">
            <h3 className="text-_2125 font-semibold mb-2">Locations</h3>
          </Link>
          <div className="w-12 h-1 bg-gray-600 mb-6" />
          <ul className="text-gray-400 space-y-2 text-_1420 text-wrap whitespace-break-spaces font-poppins">
            {/* <li>Coming Soon...</li> */}
            <li>
              <a href="/locations/uk/manchester/">Manchester</a>
            </li>
            <li>
              <a href="/locations/uk/greater-london/london/">London</a>
            </li>
            <li>
              <a href="/locations/uk/lancashire/">Lancashire</a>
            </li>
            <li>
              <a href="/locations/uk/bristol/">Bristol</a>
            </li>
            <li>
              <a href="/locations/usa/florida/">Florida</a>
            </li>
            <li>
              <a href="/locations/usa/new-jersey/">New Jersey</a>
            </li>
            <li>
              <a href="/locations/usa/new-york/">New York</a>
            </li>
            <li>
              <a href="/locations/usa/north-carolina/">North Carolina</a>
            </li>
            <li>
              <a href="/locations/usa/washington/">Washington</a>
            </li>
            <li>
              <a href="/locations/canada/">Canada</a>
            </li>
          </ul>
        </div>

        {/* COMPANY COLUMN */}
        <div className="flex flex-col 1440:flex-1">
          <h3 className="text-_2125 font-semibold mb-2">Company</h3>
          <div className="w-12 h-1 bg-gray-600 mb-6" />
          <ul className="text-gray-400 space-y-2 text-_1420 text-wrap whitespace-break-spaces font-poppins">
            <li>
              <a href="/about/">About</a>
            </li>
            <li>
              <a href="/digital-marketing-blog/">Articles</a>
            </li>
            {/* <li>Newsroom</li> */}
            {/* <li>Question and Answers</li> */}
            <li>
              <a href="/digital-marketing-case-studies/">Case Studies</a>
            </li>
            {/* <li>Locations</li> */}
            <li>
              <a href="/privacy-policy/">Privacy Policy</a>
            </li>
            <li>
              <a href="/contact/">Contact</a>
            </li>
            <li>
              <a href="/sitemap/">Sitemap</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
