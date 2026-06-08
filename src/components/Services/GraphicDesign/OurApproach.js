import React from "react";
import ApproachBg from "../../../images/approachbg.png";
import { Link } from "gatsby";

const OurApproach = () => {
  return (
    <section
      className="py-10 px-12"
      style={{
        backgroundImage: `url(${ApproachBg})`,
        backgroundSize: "cover",
      }}
    >
      <div className="grid">
        <span className="text-seekblack font-farnham-text text-_3646 text-center">
          Our Approach: Strategic, Collaborative, and Built to Convert
        </span>
        <span className="text-center font-poppins text-_1626 mt-8">
          At Seek Marketing Partners, we combine creative skill with data-led
          thinking to produce graphic design that doesn’t just look good—it
          delivers real results. Here’s how we work:
        </span>
      </div>
      <div className="overflow-x-auto snap-x snap-mandatory border mx-10 1366:mx-0 border-black my-10 shadow-[10px_10px_0px_0px_rgba(0,_0,_0,_0.3)] xl:shadow-none xl:border-0 xl:overflow-x-[inherit]">
        <table className="w-[400%] md:w-[200%] 1440:w-full border-0 table table-fixed xl:border border-collapse">
          <tr className="bg-seekblack text-_2131 text-center text-white">
            <td className="font-farnham-text py-4 px-4 border border-seekred">
              Research & Analysis
            </td>
            <td className="font-farnham-text py-4 px-4 border border-seekred">
              Strategic Planning
            </td>
            <td className="font-farnham-text py-4 px-4 border border-seekred">
              Creative Conceptualisation
            </td>
            <td className="font-farnham-text py-4 px-4 border border-seekred">
              Iterative Design Process
            </td>
            <td className="font-farnham-text py-4 px-4 border border-seekred">
              Performance Measurement
            </td>
          </tr>
          <tr className="text-_1626 align-top">
            <td className="p-5 border border-seekblack w-[50%]">
              Before we design anything, we get to know your brand, your
              audience, and your competitive landscape. The goal is to
              understand not just how you look, but what makes your offer
              different and how design can help communicate that.
            </td>
            <td className="p-5 border border-seekblack">
              Design should never be guesswork. We align our creative output
              with your wider marketing objectives—whether that’s boosting
              visibility, increasing engagement, or driving conversions. Every
              element we create is tied back to business goals and audience
              needs.
            </td>
            <td className="p-5 border border-seekblack">
              Our designers don’t do cookie-cutter. We develop original concepts
              that help your brand cut through the noise and resonate with the
              right people. It’s about delivering design that reflects your
              identity and sticks in people’s minds.
            </td>
            <td className="p-5 border border-seekblack">
              We treat design as a process, not a one-off. Through regular
              feedback loops and performance insights, we refine and optimise
              every asset until it hits the mark. Collaboration is key, and we
              bring you in at the right points to make sure we’re always moving
              in the right direction.
            </td>
            <td className="p-5 border border-seekblack">
              Every design has a job to do. We monitor how assets perform across
              channels and use that data to fine-tune future campaigns for even
              stronger results. If it doesn’t convert, we don’t consider it
              finished.
            </td>
          </tr>
        </table>
      </div>
      <div className="flex justify-center pb-4">
        <Link to="/about" target="_self">
          <button className="font-farnham-text bg-seekblack text-_1626 lg:text-_1826 text-white py-3 px-24 mt-14 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Meet Our Team
          </button>
        </Link>
      </div>
    </section>
  );
};

export default OurApproach;
