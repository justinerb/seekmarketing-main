import React from "react";
import { Link } from "gatsby";
import ContactFormSection from "./Forms/ContactFormSection";

const CallToAction = ({
  to = "#",
  target,
  btnLabel,
  btnColor = "bg-seekgreen",
  btnClass = "",
  btnUpper = true,
  containerClass = "",
  formID,
  formContent,
  className = "bg-seekblack text-white text-center items-center",
  children,
  uniqueFormClass = "success-contact",
  formPlaceholders = {},
}) => {
  return (
    <section className={className}>
      <div
        id={to === "FORM" && formID && formContent ? 'sign-up-now' : ''}
        className={`xl:max-w-screen-3xl xl:m-auto grid grid-cols-1 xl:grid-cols-2
        px-12 py-14 xl:px-10 lg:pt-10 lg:pb-10 gap-6 lg:py-10 lg:px-24 lg:gap-16 justify-evenly items-center ${containerClass}`}
      >
        <div className="flex flex-col justify-center">
          {typeof children !== "undefined" ? (
            children
          ) : (
            <div className="text-_1626">
              <p className="text-_2434 lg:text-_3545 font-farnham-text pb-1">
                Request A Call From Us
              </p>
              <p>
                We know you're busy so we'll save you time.{" "}
                <br className="hidden lg:block" />
                Fill out this contact form and our team will reach out.
              </p>
            </div>
          )}
        </div>
        <div className={`py-5 flex w-full items-center justify-center ${btnClass}`}>
          {to === "SUBMIT" ? (
            <button
              type="submit"
              className={`${btnColor} rounded-3xl px-4 py-4 shadow-lg shadow-seekgrey
              text-center block w-full text-_1826 ${btnUpper ? "uppercase" : ""
                } font-farnham-text`}
            >
              {btnLabel || "REQUEST A DISCOVERY CALL"}
            </button>
          ) : (to === "FORM" && formID && formContent) ? (
            <ContactFormSection formID={formID} formContent={formContent} placeholders={formPlaceholders} uniqueFormClass={uniqueFormClass} />
          ) : (
            <Link to={to} target={target || "_self"}>
              <button
                className={`${btnColor} rounded-3xl px-4 py-4 shadow-lg xl:px-10 shadow-seekgrey text-center w-fit text-_1826 text-white ${btnUpper ? "uppercase" : ""
                  } font-farnham-text transition-transform duration-200 ease-in-out hover:scale-95`}
              >
                {btnLabel || "REQUEST A DISCOVERY CALL"}
              </button>
            </Link>
          )}
        </div>
      </div>
    </section >
  );
};

export default CallToAction;
