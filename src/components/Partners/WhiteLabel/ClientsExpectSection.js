import React from 'react';
import {getImage, StaticImage} from "gatsby-plugin-image";
import {Link} from "gatsby";

const ClientsExpectSection = ({ header, description, signup_label, signup_to = '/contact' }) => {
  return (
    <section className="text-_1626 px-0 py-0 mb-24 xl:p-10 2xl:px-24 2xl:py-24 2xl:mb-0 3xl:py-20 3xl:px-28">
      <div className="xl:max-w-screen-3xl xl:mx-auto">

        <div className="flex flex-row flex-nowrap items-center justify-center overflow-hidden">
          <div className="overflow-hidden flex-shrink-0 hidden xl:block">
            <StaticImage src="../../../images/letstalk.png"
                         alt="Clients Expect"
                         objectFit="cover"
                         className="1440:w-[480px] 1440:h-[435px] xl:w-[480px] xl:h-[578px]"
            />
          </div>
          <div className="flex flex-col justify-center bg-seekgrey px-8 1024:px-10 py-16 xl:h-[578px] 1440:py-10 1440:h-[435px] 3xl:p-16 text-white text-left 3xl:text-center space-y-5 3xl:h-[435px]">
            <p className="text-_3646 font-farnham-text">
              { header ? header : 'Let’s Make You the Agency Your Clients Expect' }
            </p>
            <div 
              className="text-_1626" 
              dangerouslySetInnerHTML={{ __html: description || `
                <p>Your clients demand results. With Seek Marketing Partners, you can give them exactly that without hiring,
                training, or managing an internal team. We help you grow, retain more clients, and increase revenue while
                staying completely invisible.</p>
              `}}
            />
            <div className="pt-8 mb-5">
              <Link to={signup_to}
                    className="font-farnham-text bg-seekblack text-white text-center mx-auto w-fit
                    py-4 px-20 block rounded-2xl shadow-[6px_6px_5px_0px_rgba(255,255,255,0.5)]
                    hover:bg-seekred hover:scale-95 transition-all duration-200 ease-in-out">
                { signup_label ? signup_label : "Schedule a Call Today" }
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ClientsExpectSection;