import React from "react";
import InfinityIcon from "../InfinityIcon";

const WhoWeWorkWith = () => {
  return (
    <div className="space-y-6 mt-6">
      <h2 className="text-_2741 text-left xl:text-_3646 text-seekblue font-farnham-text">
        Who We Work With
      </h2>
      <p className="font-poppins text-_1626">
        We work best with brands that are ready to take their digital presence seriously:
      </p>
      <table className="border-0 text-_1630 font-poppins">
        <tbody>
          <tr>
            <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-5 opacity-50 !fill-black" /></td>
            <td className="pb-2 font-poppins text-_1626">
              Businesses managing multiple locations, products, or audiences
            </td>
          </tr>
          <tr>
            <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-5 opacity-50 !fill-black" /></td>
            <td className="pb-2 font-poppins text-_1626">
              Internal marketing teams that need external execution firepower
            </td>
          </tr>
          <tr>
            <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-5 opacity-50 !fill-black" /></td>
            <td className="pb-2 font-poppins text-_1626">
              Decision-makers who want performance reports, not marketing theatre
            </td>
          </tr>
          <tr>
            <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-5 opacity-50 !fill-black" /></td>
            <td className="font-poppins text-_1626">
              Companies that want their digital spend to do more, faster
            </td>
          </tr>
        </tbody>
      </table>
      <p className="font-poppins text-_1626">
        Organisations searching for a digital marketing agency near you that understands both the regional market and national scale.
      </p>
    </div>
  )
}

export default WhoWeWorkWith;