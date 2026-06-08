import React from "react";

const SmpMap = () => {
  return (
    <section className="pb-24">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2368.0822237169014!2d-2.300093896295159!3d53.591994501589326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487ba4dd8a6b0c83%3A0x5e763dcdc968e966!2s10%20St%20Mary&#39;s%20Pl%2C%20Bury%20BL9%200DZ%2C%20UK!5e0!3m2!1sen!2sph!4v1754662755653!5m2!1sen!2sph"
        className="w-full h-full lg:h-[560px] 2xl:h-[700px] border-0"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  );
};

export default SmpMap;
