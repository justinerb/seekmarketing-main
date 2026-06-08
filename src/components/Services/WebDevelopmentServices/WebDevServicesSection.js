import React from "react";
import SmpBg from "../../../images/smp-bg.webp";
import { Link } from "gatsby";
import { isArray } from "lodash";

const WebDevServicesSection = ({ header, subText, columns, ctaText, ctaLink }) => {
  return (
    <section
      style={{
        backgroundImage: `url(${SmpBg})`,
      }}
    >
      <div id="webServices" className="max-w-screen-3xl mx-auto">
        <div className="px-[30px] 420:px-10 py-14 1024:pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:py-20 4xl:px-0">
          <div className="flex flex-col gap-8 text-center mb-8">
            <h2 className="text-_3646 text-seekblack font-farnham-text">
              {header}
            </h2>
            {subText && (
              isArray(subText) ? (
                subText.map((item, index) => (
                  <p key={index} className="[&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: item }}></p>
                ))
              ) : (
                <p className="[&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: subText }}></p>
              )
            )}
          </div>
          {columns && (
            <div className="overflow-x-auto snap-x snap-mandatory mb-5 border border-black shadow-[10px_10px_0px_0px_rgba(0,_0,_0,_0.3)] xl:shadow-none xl:border-0 xl:overflow-x-[inherit]">
              <table className="w-[400%] md:w-[200%] xl:w-[300%] 1440:w-[150%] 3xl:w-full border-0 table table-fixed xl:border border-collapse">
                <tbody>
                  <tr className="bg-seekblack text-_2131 text-center text-white">
                    {columns.map((col, index) => (
                      <td key={index} className="font-farnham-text py-5 px-10 border border-seekred">{col?.title}</td>
                    ))}
                  </tr>
                  <tr className="text-_1626">
                    {columns.map((col, index) => (
                      <td
                        key={index}
                        className="p-5 border border-seekblack align-top bg-white [&>a]:text-seekred [&>a]:hover:!underline"
                      >
                        {col.content && (
                          isArray(col.content) ? (
                            col.content.map((item, index) => (
                              <p key={index} className={`[&>a]:text-seekred [&>a]:hover:!underline ${index !== col?.content?.length && "mb-4"}`} dangerouslySetInnerHTML={{ __html: item }}></p>
                            ))
                          ) : (
                            <p className="[&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: col.content }}></p>
                          )
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
          {(ctaText || ctaLink) && (
            <div className="flex justify-center text-center mt-14">
              <Link to={ctaLink || "/services/web-development-services"}>
                <button className="font-farnham-text text-white bg-seekred py-4 px-3 420:px-4 810:px-10 lg:px-20 rounded-2xl shadow-[5px_5px_3px_0px_rgba(0,0,0,0.3)] transition-transform duration-200 ease-in-out hover:scale-95">
                  {ctaText || "Explore Our Other Services"}
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default WebDevServicesSection;
