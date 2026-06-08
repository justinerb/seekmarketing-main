import React from "react";
import ApproachBg from "../../../images/approachbg.png";
import { Link } from "gatsby";
import { isArray } from "lodash";

const OurApproach = ({ header, subText, columns, ctaText, ctaLink }) => {
  return (
    <section className="py-10 px-12" style={{
      backgroundImage: `url(${ApproachBg})`,
      backgroundSize: "cover",
    }}>
      <div className="grid">
        <h2 className="text-seekblack font-farnham-text text-_3646 text-center mb-8">{header}</h2>
        {subText && (
          isArray(subText) ? (
            subText.map((item, index) => (
              <p key={index} className={`text-1626 font-poppins text-center [&>a]:text-seekred [&>a]:hover:!underline ${index !== subText.length && "pb-4"}`} dangerouslySetInnerHTML={{ __html: item }}></p>
            ))
          ) : (
            <p className="text-1626 font-poppins text-center [&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: subText }}></p>
          )
        )}
      </div>
      {columns && (
        <div className="overflow-x-auto snap-x snap-mandatory border mx-10 1366:mx-0 border-black my-10 shadow-[10px_10px_0px_0px_rgba(0,_0,_0,_0.3)] xl:shadow-none xl:border-0 xl:overflow-x-[inherit]">
          <table className="w-[400%] md:w-[200%] 1440:w-full border-0 table table-fixed xl:border border-collapse">
            <tr className="bg-seekblack text-_2131 text-center text-white">
              {columns.map((col, index) => (
                <td className="font-farnham-text py-4 px-4 border border-seekred" dangerouslySetInnerHTML={{ __html: col?.title }}></td>
              ))}
            </tr>
            <tr className="text-_1626 align-top">
              {columns.map((col, index) => (
                <td className="p-5 border border-seekblack [&_a]:text-seekred [&_a]:underline" dangerouslySetInnerHTML={{ __html: col?.content }}></td>
              ))}
            </tr>
          </table>
        </div>
      )}
      {(ctaText || ctaLink) && (
        <div className="flex justify-center pb-4">
          <Link to={ctaLink || "/about"} target="_self">
            <button className="font-farnham-text bg-seekblack text-_1626 lg:text-_1826 text-white py-3 px-24 mt-14 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
              {ctaText || "Learn More About Us"}
            </button>
          </Link>
        </div>
      )}
    </section>
  )
}

export default OurApproach