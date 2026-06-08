import React from 'react';
import SmpBackground from '../../../images/smp-bg.webp';
import InfinityIcon from "../../InfinityIcon";

const WhyWorkWithSmpSection = () => {
  return (
    <section className="xl:max-w-screen-3xl mt-16 xl:mx-auto px-12 py-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:py-20 3xl:px-32 4xl:p-0"
             style={{
               backgroundImage: `url(${SmpBackground})`,
               backgroundRepeat: 'repeat',
             }}
    >
      <div className="text-center space-y-10 text-_1626 text-seekblack">
        <p className="text-_3646 font-farnham-text">
          Why Work with Seek Marketing Partners
        </p>
        <p className="text-left font-poppins text-_1626">
          When you partner with us, you work with a dedicated team of lead generation specialists focused on delivering
          targeted, high-quality leads. Our expertise, advanced technology, and transparent approach ensure your
          campaigns are optimized for sustained growth and measurable results.
        </p>
      </div>

      <table className="border-0 mt-10 align-top font-poppins text-_1630">
        <tbody>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">Expertise and Experience</p>
              <p className="opacity-70">
                Our team has experience in lead generation in many different industries. We stay
                up-to-date with the latest trends and technologies so we can use the best strategies for you. More
                than that, we're always learning and improving our skills to make sure we can help you get great
                results.</p>
            </td>
          </tr>

          <tr><td colSpan={2}><p className="pb-5">&nbsp;</p></td></tr>

          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">Cutting-Edge Technology Stack</p>
              <p className="opacity-70">
                We use advanced tools to make our lead generation services better. This includes AI for scoring leads
                and smart systems for automating marketing tasks. These tools help us do complex tasks that would be
                hard to do by hand, giving your business an advantage over competitors.</p>
            </td>
          </tr>

          <tr><td colSpan={2}><p className="pb-5">&nbsp;</p></td></tr>

          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">Transparent Reporting and Communication</p>
              <p className="opacity-70">
                We believe in being open about what we're doing. You'll get regular, detailed reports about how your
                campaigns are doing. We're always ready to talk about the results and any changes we think might help.
                As a marketing partner, you can see how things are going anytime, keeping you in the process and
                listening to your inputs.</p>
            </td>
          </tr>

          <tr><td colSpan={2}><p className="pb-5">&nbsp;</p></td></tr>

          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">Continuous Optimization</p>
              <p className="opacity-70">
                The online world is always changing, and so are our strategies. We keep watching, testing, and
                improving our lead generation campaigns to make sure they're working as well as possible. We can
                quickly adjust to changes in the market or in how people behave online. This means your lead
                generation efforts stay effective over time.</p>
            </td>
          </tr>

        </tbody>
      </table>
    </section>
  );
};

export default WhyWorkWithSmpSection;