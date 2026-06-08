import React from 'react';
import SmpBackground from '../../../images/smp-bg.webp';
import InfinityIcon from "../../InfinityIcon";
import { Link } from 'gatsby';

const WhyChooseSMPSection = () => {
  return (
    <section className="xl:max-w-screen-3xl mt-16 xl:mx-auto px-12 py-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:py-20 3xl:px-32 4xl:p-0"
      style={{
        backgroundImage: `url(${SmpBackground})`,
        backgroundRepeat: 'repeat',
      }}
    >
      <div className="text-center space-y-10 text-_1626 text-seekblack">
        <p className="text-_3646 font-farnham-text">
          Why Choose <br className='lg:hidden' />Seek Marketing Partners
        </p>
        <p className="text-left font-poppins text-_1626">
          Here’s what sets Seek Marketing Partners apart. Our approach is data-driven,
          focused on measurable outcomes, and tailored to the challenges faced by large
          organisations. We bring a unique blend of strategic insight, technical expertise,
          and creative skill to every project:
        </p>
      </div>
      <table className="border-0 mt-10 align-top font-poppins text-_1630">
        <tbody className='flex flex-col gap-4'>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">
                <span className='font-semibold'>Data-driven strategies delivering measurable ROI,</span> powered by advanced analytics and AI insights
              </p>
            </td>
          </tr>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">
                <span className='font-semibold'>Tailored solutions for large organisations,</span> addressing complex needs and scalability
              </p>
            </td>
          </tr>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">
                <span className='font-semibold'>End-to-end email marketing services:</span> design, copywriting, strategy, and automation
              </p>
            </td>
          </tr>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">
                <span className='font-semibold'>Focus on performance metrics and continuous optimisation</span> to improve campaign results
              </p>
            </td>
          </tr>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">
                Experienced team with a <span className='font-semibold'>proven track record of solving complex marketing challenges</span> across industries
              </p>
            </td>
          </tr>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">
                Seamless <span className='font-semibold'>integration with broader digital marketing strategies</span> for a cohesive multi-channel approach
              </p>
            </td>
          </tr>
          <tr>
            <td className="align-top">
              <InfinityIcon className="h-[16px] w-auto inline pr-5 opacity-30 !fill-black" />
            </td>
            <td>
              <p className="">
                <span className='font-semibold'>Commitment to staying ahead of industry trends</span> and emerging email marketing technologies
              </p>
            </td>
          </tr>
        </tbody>
      </table>
      <div className='flex w-full justify-center'>
        <Link
          to="/about"
          className="hidden lg:inline-block w-auto font-farnham-text bg-seekblack text-white py-3 px-20 mt-14 rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95"
        >
          About Us
        </Link>
      </div>
    </section>
  );
};

export default WhyChooseSMPSection;