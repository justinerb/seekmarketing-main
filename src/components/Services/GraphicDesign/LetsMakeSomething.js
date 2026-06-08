import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const LetsMakeSomething = () => {
  return (
    <section className="py-10 px-12 2xl:px-20">
      <div className="lg:grid lg:grid-cols-3">
        <StaticImage
          src="../../../images/letstalk.png"
          alt="Let's Talk"
          className="lg:col-span-1 w-full"
        ></StaticImage>
        <div className="bg-seekred p-10 1024:p-16 lg:p-12 2xl:p-16 col-span-2">
          <p className="font-farnham-text text-_3646 text-white">
            Let’s Make Something Great Together
          </p>
          <p className="font-poppins text-_1626 text-white mt-4">
            Design shouldn’t just look good. It should deliver real results. At
            Seek Marketing Partners, we create visuals that get your brand
            noticed, remembered, and acted on.
          </p>
          <p className="font-poppins text-_1626 text-white mt-4">
            From standout logos to full brand systems, every design we create
            supports your goals and sets you apart. We don’t follow trends—we
            build what works.
          </p>
          <div className="flex flex-col 3xl:flex-row items-center gap-6 lg:gap-4 justify-center pb-4 mt-14">
            {/* <Link to="#graphicDesignServices" className="w-full" target="_self">
              <button className="w-full font-farnham-text bg-seekblack text-_1626 lg:text-_1826 text-white py-3 xblock rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
                Explore Our Graphic Design Services
              </button>
            </Link> */}
            <Link to="/contact/" target="_self" className="w-full">
              <button className="w-full font-farnham-text bg-seekblack text-_1626 lg:text-_1826 text-white py-3 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
                Get a Graphic Design Consultation
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LetsMakeSomething;
