import React from "react";

import {
  LiaPhoneSolid,
  LiaEnvelope,
  LiaMapMarkerAltSolid,
  LiaFacebookF,
  LiaInstagram,
  LiaLinkedinIn,
} from "react-icons/lia";
import { FaTiktok } from "react-icons/fa";

import { Link } from "gatsby";

const HowToReachUs = () => {
  return (
    <div className="mt-6">
      <div className="space-y-6">
        <h2 className="text-_2741 text-left xl:text-_3646 text-seekblue font-farnham-text">
          How to Reach Us
        </h2>
        <p className="font-poppins text-_1626">
          We keep it simple—
          <strong>no friction, no sales scripts, no delays.</strong>
        </p>
        <h3 className="text-_2131 text-left xl:text-_2741 text-seekblue font-farnham-text">
          Call Us
        </h3>
        <p className="font-poppins text-_1626">
          For immediate help, dial{" "}
          <Link to="tel:1617687372" className="font-semibold">+44 (0) 161 768 7372</Link>. That’s your go-to
          digital marketing contact number for strategic advice and campaign
          support.
        </p>
        <h3 className="text-_2131 text-left xl:text-_2741 text-seekblue font-farnham-text">
          Email
        </h3>
        <p className="font-poppins text-_1626">
          Reach out at{" "}
          <Link to="mailto:hello@seekmarketingpartners.com">
            hello@seekmarketingpartners.com
          </Link>{" "}
          Your messages go straight to our strategic inbox.
        </p>
        <h3 className="text-_2131 text-left xl:text-_2741 text-seekblue font-farnham-text">
          Social Media
        </h3>
        <p className="font-poppins text-_1626">
          Connect or DM us on:
        </p>
      </div>
      <ul className="flex flex-col space-y-3 text-pretty items-start text-_1826 1440:text-_2434 py-10 fill-white">
        <li className="flex items-center">
          <div className="bg-black relative p-2 inline mr-5">
            <LiaFacebookF fill="inherit" size={32} />
          </div>
          <p>
            <Link className="font-farnham-text text-_2446" to="https://www.facebook.com/share/1CpFLyDVsj/?mibextid=wwXIfr">
              Seek Marketing Partners
            </Link>
          </p>
        </li>
        <li className="flex items-center">
          <div className="bg-black relative p-2 inline mr-5">
            <FaTiktok fill="inherit" size={32} />
          </div>
          <Link
            className="break-all font-farnham-text text-_2446"
            to="https://www.tiktok.com/@seekmarketingpartners?_t=ZN-8yDIC2YyAze&_r=1"
          >
            @seekmarketingpartners
          </Link>
        </li>
        <li className="flex items-center">
          <div className="bg-black relative p-2 inline mr-5">
            <LiaLinkedinIn fill="inherit" size={32} />
          </div>
          <p>
            <Link className="font-farnham-text text-_2446" to="https://www.linkedin.com/company/seekmarketingpartners/">
              Seek Marketing Partners
            </Link>
          </p>
        </li>
        <li className="flex items-center">
          <div className="bg-black relative p-2 inline mr-5">
            <LiaInstagram fill="inherit" size={32} />
          </div>
          <p>
            <Link className="font-farnham-text text-_2446" to="https://www.instagram.com/seekmarketingpartners/">
              Seek Marketing Partners
            </Link>
          </p>
        </li>
      </ul>
      <div className="space-y-6">
        <p className="font-poppins text-_1626">
          We’re active, responsive, and not afraid to show the work behind the results.
        </p>
        <h3 className="text-_2131 text-left xl:text-_2741 text-seekblue font-farnham-text">
          In-Person Appointments
        </h3>
        <p className="font-poppins text-_1626">
          We’re local, too. Visit us at:{" "}
          <Link to="https://maps.app.goo.gl/HVCE8mdzdFVgD59YA" className="font-semibold">
            10 St. Marys Place, Bury, England, BL9 0DZ
          </Link>{" "}
          . If you've been searching for a digital marketing agency near you,
          we’re just around the corner and worth a visit.
        </p>
      </div>
      <ul className="flex flex-col space-y-3 text-pretty items-start text-_1826 1440:text-_2434 py-10 fill-white">
        <li className="flex items-center">
          <div className="bg-black relative p-2 inline mr-5">
            <LiaPhoneSolid fill="inherit" size={32} />
          </div>
          <p>
            <Link className="font-farnham-text text-_2446" to="tel:1617687372">+44 (0) 161 768 7372</Link>
          </p>
        </li>
        <li className="flex items-center">
          <div className="bg-black relative p-2 inline mr-5">
            <LiaEnvelope fill="inherit" size={32} />
          </div>
          <Link
            className="break-all font-farnham-text text-_2446"
            to="mailto:hello@seekmarketingpartners.com"
          >
            hello@seekmarketingpartners.com
          </Link>
        </li>
        <li className="flex items-center">
          <div className="bg-black relative p-2 inline mr-5">
            <LiaMapMarkerAltSolid fill="inherit" size={32} />
          </div>
          <p>
            <Link className="break-all font-farnham-text text-_2446" to="https://maps.app.goo.gl/HVCE8mdzdFVgD59YA">
              10 St. Marys Place, Bury, England, BL9 0DZ
            </Link>
          </p>
        </li>
      </ul>
    </div>
  )
}

export default HowToReachUs;