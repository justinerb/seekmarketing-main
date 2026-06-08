import React from 'react';
import { SiInternetcomputer } from "react-icons/si";

const Placeholder = ({ className, text = 'component' }) => {
  return (
    <section className={`flex flex-col items-center justify-center bg-gray-100 ${className}`}>
      <SiInternetcomputer className="text-[500%] text-gray-200" />
      <p className="font-bold select-none block mt-5 text-gray-200 uppercase" style={{ letterSpacing: "3px"}}>&lt;{text} /&gt;</p>
    </section>
  );
};

export default Placeholder;