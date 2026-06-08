import React from "react";
import InfinityIcon from "./InfinityIcon";

const InfinityList = ({ list, theme = "dark", indent = 30 }) => {
  console.log(list)
  return (
    <div className={`md:pl-[${indent}px] ${theme === "dark" ? "text-black" : "text-white"}`}>
      <table className="border-0">
        <tbody>
          {list && list.length > 0 && list.map((item, index) => (
            <tr key={index}>
              <td className="align-top">
                <InfinityIcon className={`h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-${theme === "dark" ? "black" : "white"}`} />
              </td>
              <td className="[&_a]:!text-seekred [&_a]:!hover:!underline">
                {item?.title && (<span className="font-bold">{item?.title}</span>)} <span dangerouslySetInnerHTML={{ __html: item?.content }}></span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default InfinityList;