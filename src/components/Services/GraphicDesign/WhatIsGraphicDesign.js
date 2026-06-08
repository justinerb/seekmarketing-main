import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const WhatIsGraphicDesign = () => {
  return (
    <section className="text-_1626 bg-gray-100 p-10 md:px-14 md:py-10 xl:px-20 xl:pt-24 1366:pt-20 2xl:px-32">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-10 flex flex-col lg:flex-row lg:items-start">
        <div className="pb-5 xl:pb-16 flex-1">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-center lg:text-left pb-8">
            What Is Graphic Design? Why It Matters for Your Brand
          </h2>
          <p className="text-left text-_1626 font-poppins">
            Graphic design is the art of combining images, text, and space to
            communicate ideas clearly and capture attention. This includes
            everything from creating logos and defining brand identities to
            designing websites and crafting visuals that simplify complex data.
            It plays a crucial role in today’s marketing landscape.
          </p>
          <p className="pt-5 text-left text-_1626 font-poppins">
            But graphic design is more than just aesthetics. It’s also about
            solving communication challenges and building meaningful connections
            between brands and their audiences. Whether it’s a logo, website
            layout, or social media graphic, graphic design shapes how people
            understand your message, feel about your brand, and interact with
            your products.
          </p>
          <p className="pt-5 text-left text-_1626 font-poppins">
            In a world flooded with marketing messages, graphic design acts as
            your brand’s visual language. It helps you express your values,
            differentiate from competitors, and stay memorable to your target
            audience. Effective design isn’t just seen—it’s felt, understood,
            and remembered.
          </p>
          <Link to="/contact/" target="_self">
            <button className="font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 mt-14 mx-auto lg:mx-0 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
              Get In Touch
            </button>
          </Link>
        </div>
        <div className="flex justify-center">
          <StaticImage
            src="../../../images/GRAPHIC_cropped.png"
            alt="Placeholder"
            objectFit="contain"
            className="w-full mx-auto h-full 1024:w-[560px] 1024:h-[520px] xl:w-[390px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default WhatIsGraphicDesign;
