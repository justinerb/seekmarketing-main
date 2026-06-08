import React from "react";
import { Slice } from "gatsby";

const Layout = ({ children, toc = null, headerless = false, exclude }) => {
  return (
    <div className={`flex flex-col lg:flex-row`}>
      {!headerless && <Slice alias="header" exclude={exclude} />}
      <div className={`flex-1 min-w-0 h-full flex flex-col justify-between`}>
        {toc && (<div className="flex-none sticky top-[82px] xl:top-0 z-50 h-[50px]">{toc}</div>)}
        <div className="flex-grow overflow-x-hidden relative">{children}</div>
        <Slice alias="footer" />
      </div>
    </div>
  );
};

export default Layout;
