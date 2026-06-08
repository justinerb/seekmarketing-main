import React, { useEffect, useState } from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import LinkedinIcon from "../images/Linkedin.svg";
import { BsFacebook } from "react-icons/bs";
import { FaTiktok } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { spaceCaps } from "../../util";

const navItems = [
  { label: "Home", href: "/" },
  // { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/digital-marketing-services",
    children: [
      {
        label: "Search Engine Optimisation",
        href: "/services/search-engine-optimisation",
      },
      { label: "PPC Advertising", href: "/services/pay-per-click" },
      {
        label: "Web Design & Development",
        href: "/services/web-development-services",
      },
      {
        label: "Content Marketing",
        href: "/services/content-marketing-services",
      },
      {
        label: "Email Marketing",
        href: "/services/email-marketing-services",
      },
      {
        label: "Social Media Marketing",
        href: "/services/social-media-marketing-services",
      },
      { label: "Graphic Design", href: "/services/graphic-design-services" },
      {
        label: "Data Science & Analytics",
        href: "/services/data-science-marketing-agency",
      },
      {
        label: "Conversion Rate Optimisation",
        href: "/services/conversion-rate-optimisation-services",
      },
      { label: "Digital PR", href: "/services/digital-pr-services" },
      { label: "Lead Generation", href: "/services/lead-generation-services" },
      {
        label: "White Label",
        href: "/services/white-label-digital-marketing",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries/",
    children: [
      {
        label: "Small Businesses",
        href: "/industries/small-businesses/",
      },
      {
        label: "Manufacturers",
        href: "/industries/manufacturers/",
      },
      {
        label: "Technology",
        href: "/industries/technology/",
      },
      {
        label: "Travel and Tourism",
        href: "/industries/travel-and-tourism/",
      },
      {
        label: "Construction",
        href: "/industries/construction/",
      },
      {
        label: "Ecommerce",
        href: "/industries/ecommerce/",
      },
      {
        label: "Fashion",
        href: "/industries/fashion/",
      },
      {
        label: "Startups",
        href: "/industries/startups/",
      },
      {
        label: "Hotels",
        href: "/industries/hotels/",
      },
      {
        label: "Accountants",
        href: "/industries/accountants/",
      },
    ],
  },
  { label: "Articles", href: "/digital-marketing-blog" },
  { label: "Case Studies", href: "/digital-marketing-case-studies" },
  { label: "FAQ Centre", href: "/q-and-a" },
  { label: "Contact", href: "/contact" },
  //{ label: "Privacy Policy", href: "/privacy-policy" },
];

const Header = ({ exclude = [] }) => {
  const [currentPath, setCurrentPath] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null); // NEW

  useEffect(() => {
    console.log(exclude);
    // Set the initial path only on client side
    if (typeof window !== "undefined") {
      setCurrentPath(window.location.pathname);
    }
  }, []);

  // Listen for navigation changes using Gatsby's router
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleRouteChange = () => {
      setCurrentPath(window.location.pathname);
    };

    // Listen to history changes
    window.addEventListener("popstate", handleRouteChange);

    // Also check for route changes periodically (fallback)
    const interval = setInterval(() => {
      if (window.location.pathname !== currentPath) {
        handleRouteChange();
      }
    }, 100);

    return () => {
      window.removeEventListener("popstate", handleRouteChange);
      clearInterval(interval);
    };
  }, [currentPath]);

  const getActiveIndex = () => {
    const activeIndex = navItems
      .filter((item) => !exclude?.includes(item.label))
      .findIndex((item) => {
        if (item.href === "/" && currentPath === "/") {
          return true;
        }
        return item.href !== "/" && currentPath.startsWith(item.href);
      });
    return activeIndex >= 0 ? activeIndex : 0;
  };

  const activeIdx = getActiveIndex();

  return (
    <>
      <section className="smp-header lg:hidden sticky top-0 z-[501] bg-black flex items-center justify-between px-4 place-content-center h-[82px] shadow-none">
        <button
          className="flex flex-col justify-center items-center w-10 h-10"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-6 h-0.5 bg-white mb-1"></span>
          <span className="block w-6 h-0.5 bg-white mb-1"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
        </button>
        <h3 className="font-farnham-text text-white hidden 1024:inline-block 1024:text-_2800">
          {spaceCaps(process.env.GATSBY_SITE_TITLE) ||
            "Seek Marketing Partners"}
        </h3>
        <Link to="/" target="_self">
          <StaticImage
            alt="Icon"
            src="../images/SMPIconWhite.png"
            width={47}
            height={58}
          />
        </Link>
      </section>

      <section
        className={`w-[25%] min-w-[300px] max-w-[300px] hidden lg:flex justify-center bg-[#6F7B8A2E] transition-transform duration-300 relative z-10`}
      >
        <div className="min-w-[300px] max-w-[300px] flex flex-col items-center pt-28 fixed">
          <div className="">
            <Link to="/" target="_self">
              <StaticImage alt="Logo" src="../images/Logo.png" height={74} />
            </Link>
          </div>
          <nav className="grid mt-[57px]">
            <ul className="text-left w-40">
              {navItems
                .filter((item) => !exclude?.includes(item.label))
                .map((item, idx) => {
                  const hasChildren = !!item.children;
                  const isChildActive =
                    hasChildren &&
                    item.children.some((child) => currentPath === child.href);
                  const isParentExactActive = currentPath === item.href;
                  // Show border on parent only if parent is exactly active AND no child is active
                  // OR if parent path matches but no exact match (for pages like /services when on /services)
                  const isParentPathActive =
                    currentPath.startsWith(item.href) && item.href !== "/";
                  const isHomeActive = item.href === "/" && currentPath === "/";
                  const shouldShowParentBorder =
                    (isParentPathActive || isHomeActive) && !isChildActive;
                  // const shouldShowParentBorder = (isParentExactActive || isHomeActive || (isParentPathActive && !hasChildren)) && !isChildActive;
                  const showSubmenu = isChildActive;
                  return (
                    <li
                      key={item.label}
                      className={`py-2 pl-4 text-_1826 font-poppins font-medium text-black cursor-pointer ${
                        shouldShowParentBorder
                          ? "border-l-2 border-seekgrey pl-1 font-bold text-seekblue"
                          : ""
                      } ${
                        hasChildren ? "hover:bg-seekgrey hover:text-white" : ""
                      } relative group`}
                      style={{ position: "relative" }}
                    >
                      <Link
                        to={item.href}
                        className="uppercase text-_1826 font-poppins"
                        onClick={() => {
                          setTimeout(() => setCurrentPath(item.href), 0);
                        }}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <ul
                          className={`transition-all duration-200 bg-seekgrey absolute top-[0] left-[100%] z-10 w-max max-h-screen px-5 py-3 rounded-tr-xl rounded-b-xl ${
                            showSubmenu ? "block" : "hidden group-hover:block"
                          } max-h-64 overflow-y-auto`}
                        >
                          {item.children.map((child) => {
                            const isChildPathActive =
                              currentPath.startsWith(child.href) &&
                              item.href !== "/";
                            return (
                              <li
                                key={child.href}
                                className={`nav-sub-items mb-2 text-_1626 last:mb-0 ${
                                  isChildPathActive
                                    ? "border-l-2 border-seekred pl-2 font-bold text-white"
                                    : "pl-2 text-white"
                                }`}
                              >
                                <Link
                                  to={child.href}
                                  className="block"
                                  onClick={() => {
                                    setTimeout(
                                      () => setCurrentPath(child.href),
                                      0,
                                    );
                                  }}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
            </ul>
          </nav>

          <button
            className="w-11/12 bg-seekblue rounded-xl p-5 mt-5"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("askseek:open"));
              }
            }}
          >
            <div class="banner flex flex-col">
              <span class="static-text text-white text-center text-_1626">
                Not sure where to start?
              </span>
              <span class="bounce-text text-white text-center text-_1626">
                Our Chatbot can guide you.
              </span>
            </div>
          </button>

          <div className="flex space-x-4 mt-[100px] mb-2 ">
            <a
              href="https://www.linkedin.com/company/seekmarketingpartners/"
              className=""
            >
              <img src={LinkedinIcon} alt="LinkedIn" className="w-10 h-10" />
            </a>
            <a href="https://www.facebook.com/share/1CpFLyDVsj/?mibextid=wwXIfr">
              <BsFacebook size={40} color="#6f7b8a" />
            </a>
            <a href="https://www.tiktok.com/@seekmarketingpartners?_t=ZN-8yDIC2YyAze&_r=1">
              <FaTiktok size={40} color="#6f7b8a"></FaTiktok>
            </a>
            <a href="https://www.instagram.com/seekmarketingpartners/">
              <FaInstagram size={40} color="#6f7b8a"></FaInstagram>
            </a>
          </div>
        </div>
      </section>

      {/* --------------------------------------- MOBILE START ------------------------------------------ */}

      {/* Should show just before the nav menu slides in */}

      {mobileOpen ? (
        <div
          className={`bg-black z-10 opacity-40 fixed top-0 bottom-0 right-0 left-0`}
        ></div>
      ) : (
        ""
      )}

      <section
        className={`fixed z-[501] inset-0 lg:hidden transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ pointerEvents: mobileOpen ? "auto" : "none" }}
        onClick={() => setMobileOpen(false)}
      >
        <div className="max-w-[300px] flex flex-col items-center pt-28">
          <nav
            className={`fixed top-0 left-0 h-full w-[300px] bg-gray-200 shadow-lg p-6 flex flex-col items-center transition-transform duration-300 overflow-auto ${
              mobileOpen ? "translate-x-0" : "-translate-x-full"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="self-end mb-8"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="mt-10 text-center">
              <StaticImage
                alt="Logo"
                src="../images/Logo.png"
                width={197}
                height={74}
              ></StaticImage>
            </div>
            <ul className="text-left w-40 mt-[57px] min-w-[230px]">
              {navItems
                .filter((item) => !exclude?.includes(item.label))
                .map((item, idx) => {
                  const hasChildren = !!item.children;
                  const isChildActive =
                    hasChildren &&
                    item.children.some((child) => currentPath === child.href);
                  const isParentExactActive = currentPath === item.href;
                  // Show border on parent only if parent is exactly active AND no child is active
                  // OR if parent path matches but no exact match (for pages like /services when on /services)
                  const isParentPathActive =
                    currentPath.startsWith(item.href) && item.href !== "/";
                  const isHomeActive = item.href === "/" && currentPath === "/";
                  const shouldShowParentBorder =
                    (isParentPathActive || isHomeActive) && !isChildActive;
                  // const shouldShowParentBorder = (isParentExactActive || isHomeActive || (isParentPathActive && !hasChildren)) && !isChildActive;
                  const showSubmenu = openMobileDropdown === idx; // CHANGED
                  return (
                    <li
                      key={item.label}
                      className={`py-2 px-4 text-xs tracking-widest font-medium text-gray-800 cursor-pointer ${
                        shouldShowParentBorder
                          ? "border-l-2 border-gray-700 pl-1 font-bold"
                          : ""
                      } ${
                        hasChildren ? "hover:bg-seekgrey hover:text-white" : ""
                      } relative`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <Link
                          to={item.href}
                          className="uppercase text-_1826 flex-1"
                          onClick={() => {
                            setTimeout(() => setCurrentPath(item.href), 0);
                            setMobileOpen(false);
                          }}
                        >
                          {item.label}
                        </Link>
                        {hasChildren && (
                          <button
                            type="button"
                            aria-label={
                              showSubmenu
                                ? `Collapse ${item.label}`
                                : `Expand ${item.label}`
                            }
                            className="ml-2 focus:outline-none"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMobileDropdown(showSubmenu ? null : idx);
                            }}
                          >
                            <svg
                              className={`w-4 h-4 transition-transform duration-200 ${
                                showSubmenu ? "rotate-90" : "rotate-0"
                              }`}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        )}
                      </div>
                      {hasChildren && (
                        <ul
                          className={`w-full transition-all duration-200 ${
                            showSubmenu ? "block" : "hidden"
                          } overflow-y-auto bg-seekgrey rounded mt-2`}
                        >
                          {item.children.map((child) => {
                            const isChildPathActive =
                              currentPath.startsWith(child.href) &&
                              item.href !== "/";
                            return (
                              <li
                                key={child.href}
                                className={`mb-2 text-_1626 last:mb-0 ${
                                  isChildPathActive
                                    ? "border-l-2 border-seekred pl-2 font-bold text-white"
                                    : "pl-2"
                                }`}
                              >
                                <Link
                                  to={child.href}
                                  className="block text-_1424 text-white hover:text-seekblue py-1 px-2 rounded"
                                  onClick={() => {
                                    setTimeout(
                                      () => setCurrentPath(child.href),
                                      0,
                                    );
                                    setMobileOpen(false);
                                    setOpenMobileDropdown(null);
                                  }}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
            </ul>
            <div className="flex space-x-4 mt-12">
              {/* flex -> hidden */}
              <a
                href="https://www.linkedin.com/company/seekmarketingpartners/"
                className=""
              >
                <img src={LinkedinIcon} alt="LinkedIn" className="w-8 h-8" />
              </a>
              <a href="https://www.facebook.com/share/1CpFLyDVsj/?mibextid=wwXIfr">
                <BsFacebook size={32} color="#6f7b8a" />
              </a>
              <a href="https://www.tiktok.com/@seekmarketingpartners?_t=ZN-8yDIC2YyAze&_r=1">
                <FaTiktok size={32} color="#6f7b8a"></FaTiktok>
              </a>
              <a href="https://www.instagram.com/seekmarketingpartners/">
                <FaInstagram size={32} color="#6f7b8a"></FaInstagram>
              </a>
            </div>
          </nav>
        </div>
      </section>
    </>
  );
};

export default Header;
