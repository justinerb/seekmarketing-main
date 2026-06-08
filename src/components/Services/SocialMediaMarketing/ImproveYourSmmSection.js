import React from "react";
import { Link } from "gatsby";

const ImproveYourSmmSection = () => {
  return (
    <section className="flex flex-col gap-5 py-20 pb-40 px-10 lg:px-[100px] bg-white">
      <h2 className="text-_3646 pb-8 xl:pb-0 text-seekblack font-farnham-text text-center">
        Improve Your Social Media Marketing with Us
      </h2>
      <p className="text-_1626 text-seekblack font-poppins">
        In the constantly evolving world of social media marketing, partnering
        with experts who understand the unique challenges and opportunities
        faced by large businesses is essential.{" "}
        <span className="xl:font-bold">
          Seek Marketing Partners combines deep expertise, data-driven insights,
          and a relentless focus on results to deliver solutions that drive
          tangible business growth.
        </span>
      </p>
      <p className="text-_1626 text-seekblack font-poppins">
        Whether your goal is to increase brand awareness, generate qualified
        leads, or enhance your overall digital marketing strategy, our team is
        equipped to help you achieve measurable success.
      </p>
      <p className="text-_1626 text-seekblack font-poppins">
        Together, we will develop a strategy that elevates your brand and
        delivers measurable results. Contact Seek Marketing Partners today to
        arrange a consultation and discover how our specialised services can
        accelerate your business growth.
      </p>
      <div className="flex flex-col lg:flex-row justify-evenly items-center">
        {/* <Link to="#services" className="w-[80%] xl:w-full lg:w-auto">
          <button className="w-full lg:mx-auto lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-5 lg:py-3 px-10 mt-[30px] lg:mt-12 block rounded-[20px] lg:rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
            Explore our Social Media Marketing Services
          </button>
        </Link> */}
        <Link to="/contact/" className="w-[80%] xl:w-full lg:w-auto">
          <button className="w-full lg:mx-auto lg:w-auto font-farnham-text bg-seekgreen text-_1626 lg:text-_1826 text-white py-5 lg:py-3 px-10 mt-[30px] lg:mt-12 block rounded-[20px] lg:rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
            Schedule a Free Consultation
          </button>
        </Link>
      </div>
    </section>
  );
};

export default ImproveYourSmmSection;
