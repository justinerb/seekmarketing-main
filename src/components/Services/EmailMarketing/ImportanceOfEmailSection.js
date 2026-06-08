import React from "react";
import InfinityIcon from "../../InfinityIcon";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const WhySEO = () => {
  return (
    <section className="text-_1626 bg-[#EEEEEE] p-0 md:px-14 md:py-10 xl:px-20 2xl:px-24 2xl:py-18 3xl:py-20">
      <div className="gap-14 flex flex-col-reverse xl:flex-row lg:items-center">
        <div className="w-full flex flex-col items-center lg:w-1/2 text-center">
          <StaticImage
            src="../../../images/Digital_PR.png"
            alt="Placeholder"
            className="w-full h-[434px] lg:mx-auto lg:h-[772px] lg:max-w-[669px] lg:shadow-card"
          />
        </div>

        <div className="lg:w-1/2 space-y-6 px-8 pt-8 md:p-0">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-left md:text-center xl:text-left">
            The Importance of Email Marketing
          </h2>
          <p className="text-left text-_1626">
            Email marketing remains a critical channel in the evolving digital landscape.
            There are currently around <Link to="https://www.statista.com/topics/1446/e-mail-marketing/" target="_blank">4.4 billion email users worldwide</Link>. This presents
            businesses with a huge opportunity to connect personally, build brand awareness,
            retain customers, and increase sales.
          </p>
          <p className="text-left text-_1626">
            Our strategies leverage the <Link to="https://www.forbes.com/advisor/business/software/email-marketing-statistics/" target="_blank">latest industry insights</Link> to maximise this growing digital landscape:
          </p>
          <div className="md:pl-[30px]">
            <table className="border-0">
              <tbody className="font-poppins text-_1630">
                <tr>
                  <td className="align-top">
                    <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                  </td>
                  <td>
                    <span className="font-semibold">Email marketing delivers an average return on investment (ROI) of up to £38 for
                    every £1 spent,</span> making it one of the most cost-effective digital marketing channels.
                  </td>
                </tr>
                <tr>
                  <td className="align-top">
                    <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                  </td>
                  <td>
                    <span className="font-semibold">Personalised emails achieve a 26% higher open rate,</span> proving the value
                    of tailoring content to individual behaviours and preferences.
                  </td>
                </tr>
                <tr>
                  <td className="align-top">
                    <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                  </td>
                  <td>
                    <span className="font-semibold">Nearly 90% of marketers plan to maintain or increase their email
                    marketing budgets in 2025,</span> reflecting its proven success in driving
                    engagement and conversions.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-left text-_1626">
            These facts demonstrate why emails are essential for business growth
            and customer engagement. With its impressive return on investment, email
            marketing remains one of the most cost-effective ways to reach and convert
            customers.
          </p>
          <p className="text-left text-_1626">
            At Seek Marketing Partners, we use these insights to craft targeted, 
            high-performing email campaigns that deliver real results. We focus on 
            meaningful interactions that connect with your audience and drive 
            long-term success.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhySEO;
