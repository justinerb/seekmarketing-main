import React from "react";
import WlSmpLogo from "../../../images/wl-smp-logo.webp";
import InfinityIcon from "../../InfinityIcon";
import { Link } from "gatsby";

const WhyWorkWithSmpSection = () => {
  return (
    <section className="flex flex-row items-center justify-evenly bg-[#64707F] mb-24">
      <div className="hidden grow 3xl:block h-[90%] w-[716px] bg-[#64707F]">
        <div
          style={{
            backgroundColor: "#64707F",
            backgroundImage: `url(${WlSmpLogo})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
            width: "716px",
            height: "500px",
          }}
        ></div>
      </div>

      <div className="px-8 1024:px-10 xl:p-14 xl:py-10 bg-white">
        <div className="xl:text-center space-y-10 text-_1626 text-seekblack">
          <p className="text-_3646 font-farnham-text">
            Why Work with Seek Marketing Partners?
          </p>
          <p className="text-left">
            Other white label providers tick boxes. We move the needle. At Seek
            Marketing Partners, we’re not here to churn out tasks. We’re here to
            deliver measurable results that keep your clients happy and your
            agency thriving.
          </p>
        </div>
        <table className="border-0 mt-10 align-top text-_1626">
          <tbody>
            <tr>
              <td className="align-top xl:pl-5">
                <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
              </td>
              <td>
                <p className="opacity-70">
                  <b>Results-Driven:</b> Every campaign, design, and strategy we
                  deliver ties directly to your clients’ KPIs. Traffic, leads,
                  conversions. We don’t stop until we see the numbers moving.{" "}
                </p>
                <br />
              </td>
            </tr>
            <tr>
              <td className="align-top xl:pl-5">
                <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
              </td>
              <td>
                <p className="opacity-70">
                  <b>Invisible Team:</b> Your clients never know we’re in the
                  background. From branded reports to seamless communication, we
                  act as a quiet extension of your agency. All credit stays with
                  you.
                </p>
                <br />
              </td>
            </tr>
            <tr>
              <td className="align-top xl:pl-5">
                <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
              </td>
              <td>
                <p className="opacity-70">
                  <b>Fully Scalable:</b> Whether you need help on one project or
                  want us to handle multiple accounts, we flex to your workload.
                  You get instant capacity without the overheads of hiring or
                  training.
                </p>
                <br />
              </td>
            </tr>
            <tr>
              <td className="align-top xl:pl-5">
                <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
              </td>
              <td>
                <p className="opacity-70">
                  <b>Trusted by Local and Global Agencies:</b> We’ve helped
                  agencies across the UK increase retention, win bigger
                  contracts, and grow their service offering without adding
                  stress.
                </p>
              </td>
            </tr>
            <tr>
              <td className="align-top xl:pl-5">
                <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
              </td>
              <td>
                <p className="opacity-70">
                  <b>No Contracts, No Risk:</b> You’re not locked in. Work with
                  us because we deliver, not because a contract says so. Scale
                  up or down whenever your agency needs to.
                </p>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-14 mb-5">
          <Link
            to="/digital-marketing-case-studies/"
            className="font-farnham-text bg-seekblack text-white text-center mx-auto 3xl:mx-0 w-fit py-4 px-20 block
          rounded-2xl shadow-[6px_6px_5px_0px_rgba(0,0,0,0.5)] hover:bg-seekred"
          >
            See Our Case Studies
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyWorkWithSmpSection;
