import React from "react";
import InfinityIcon from "../../InfinityIcon";

const OurValuesSection = ({ Header, Content, subHeader, subContent }) => {
  return (
    <section className="bg-gray-50">
      <div className="xl:max-w-screen-3xl xl:m-auto py-20">
        <div className="px-14 lg:pb-0 lg:px-12 1440:px-12 2xl:px-20 4xl:px-0">
          <div className="">
            <h2 className="text-_3646 mb-11 font-farnham-text text-seekblue text-center xl:text-left">
              {Header ? Header : "Our Values"}
            </h2>
            {Content ? (
              Content
            ) : (
              <>
                <p className="mb-7">
                  Seek Marketing Partners takes pride in offering a
                  comprehensive suite of digital marketing services that work,
                  and doing so at fair prices. We believe that in the modern
                  business and commercial world, every business should have the
                  ability to access genuinely professional-grade digital
                  marketing services, no matter where in the world they are, or
                  what service or product they provide.
                </p>
                <p className="mb-7">
                  We also feel that one of the things that makes us different,
                  and which has helped us to succeed, is our purely data-driven
                  approach. Data cannot lie, and it cannot be wrong. In a world
                  that can be clouded by ‘opinions’ and ‘gut feelings’, it is a
                  source of pure, unfiltered truth - and having that truth at
                  our disposal is something that we’ve always used to our (and
                  your) advantage. With us, every action that we take on your
                  behalf is informed by analytics data, so we know we’re always
                  dealing with ‘what is actually happening’, rather than ‘what
                  we think is going on’.
                </p>
                <p className="mb-7">
                  We’re also big believers in transparency, honesty and
                  openness. We don’t hide behind a wall of impenetrable tech
                  jargon - we’re from the north of England - so we tell it like
                  it is, we use plain english, and when we do need to refer to
                  industry terms, we explain them.
                </p>
                <p className="mb-7">
                  So don't let other businesses get ahead of you online. Work
                  with Seek Marketing Partners, and find out why we’re the
                  leading digital marketing agency.
                </p>
                <p className="mb-12">
                  We’re not just any full-service digital marketing agency,
                  we’re your digital marketing partner.
                </p>
              </>
            )}
          </div>
        </div>
        <div className="bg-seekgrey rounded-t-2xl text-white p-20 fill-white text-_1626 md:px-20 xl:mx-12 xl:p-16 lg:mt-20 xl:mt-0 2xl:mx-20 4xl:mx-0">
          <h3 className="text-_2125 mb-5">
            {subHeader ? subHeader : "TLDR - Our Values"}
          </h3>
          {subContent ? (
            subContent
          ) : (
            <>
              <table className="border-0">
                <tbody>
                  <tr>
                    <td className="align-top">
                      <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 fill-white" />
                    </td>
                    <td className="pb-5">
                      Holding ourselves to a high standard and giving companies
                      and people (wherever they are in the world) access to
                      quality digital marketing services.
                    </td>
                  </tr>
                  <tr>
                    <td className="align-top">
                      <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 fill-white" />
                    </td>
                    <td className="pb-5">
                      Real data-driven approach as our belief is data cannot lie
                      and it cannot be clouded by `opinions` & `gut feelings`.
                    </td>
                  </tr>
                  <tr>
                    <td className="align-top">
                      <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 fill-white" />
                    </td>
                    <td>
                      Transparency, honestly and openness means we don't hide
                      behind a wall of tech jargon nor do we shy away from
                      difficult conversations.
                    </td>
                  </tr>
                </tbody>
              </table>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default OurValuesSection;
