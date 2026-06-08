import React from "react";
import { Link } from "gatsby";
import SmpBg from "../../../images/smp-bg-transparent.webp";

const WebDevPresenceSection = ({ header, content, ctaText1, ctaLink1, ctaText2, ctaLink2 }) => {
  return (
    <section style={{ backgroundImage: `url(${SmpBg})` }}>
      <div className="max-w-screen-3xl mx-auto">
        <div className="px-[30px] 420:px-10 py-14 1024:pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:py-20 4xl:px-0">
          <div className="space-y-8 [&>a]:text-seekred [&>a]:hover:underline">
            <h2 className="text-_3646 text-seekblue font-farnham-text text-center" dangerouslySetInnerHTML={{ __html: header }}></h2>
            <div className="space-y-8 [&_a]:text-seekred [&_a]:hover:underline">
              {content && (content)}
            </div>
            <div className="flex flex-col sm:flex-row justify-center items-stretch gap-6 py-10">
              {(ctaText1 || ctaLink1) && (
                <Link to={ctaLink1 || "/contact"}>
                  <button className="w-full sm:w-auto font-farnham-text text-white bg-seekgreen py-4 px-8 block rounded-2xl shadow-[5px_5px_3px_0px_rgba(0,0,0,0.3)] text-center max-w-[442px] transition-transform duration-200 ease-in-out hover:scale-95">
                    {ctaText1 || "Get a Web Development Consultation"}
                  </button>
                </Link>
              )}
              {(ctaText2 || ctaLink2) && (
                <Link to={ctaLink2 || "#webServices"}>
                  <button className="w-full sm:w-auto font-farnham-text text-white bg-seekred py-4 px-8 block rounded-2xl shadow-[5px_5px_3px_0px_rgba(0,0,0,0.3)] text-center max-w-[442px] transition-transform duration-200 ease-in-out hover:scale-95">
                    {ctaText2 || "Explore Our Web Development Services"}
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebDevPresenceSection;
