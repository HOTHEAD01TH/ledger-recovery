import {
  FiInstagram,
  FiTwitter,
  FiYoutube,
  FiLinkedin,
  FiFacebook,
  FiMail,
} from "react-icons/fi";
import { FaTiktok, FaDiscord } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-32">
      {/* TOP FOOTER */}
      <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 pb-24 border-b border-white/10">
        
        {/* LEFT */}
        <div>
          <h3 className="font-inter text-[28px] font-semibold mb-4">
            Stay in touch
          </h3>

          <p className="text-white/80 mb-2">
            Announcements can be found in our blog. Press contact:
          </p>

          <a
            href="mailto:media@ledger.com"
            className="underline text-white font-medium"
          >
            media@ledger.com
          </a>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-4 mt-8">
            <SocialIcon icon={<FiFacebook />} />
            <SocialIcon icon={<FiTwitter />} />
            <SocialIcon icon={<FiInstagram />} />
            <SocialIcon icon={<FaTiktok />} />
            <SocialIcon icon={<FiYoutube />} />
            <SocialIcon icon={<FiLinkedin />} />
            <SocialIcon icon={<FaDiscord />} />
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <h3 className="font-inter text-[28px] font-semibold mb-4">
            Subscribe to our newsletter
          </h3>

          <p className="text-white/80 mb-8 max-w-xl">
            New coins supported, blog updates and exclusive offers directly in
            your inbox
          </p>

          {/* FORM */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full h-[56px] rounded-full bg-black border border-white/20 px-6 pr-12 text-white placeholder-white/60 focus:outline-none focus:border-white"
              />
              <FiMail className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
            </div>

            <button
              disabled
              className="h-[56px] px-8 rounded-full bg-white/20 text-white/60 cursor-not-allowed"
            >
              Subscribe to newsletter →
            </button>
          </div>

          <p className="text-[13px] text-white/60 max-w-xl">
            Your email address will only be used to send you our newsletter, as
            well as updates and offers. You can unsubscribe at any time using
            the link included in the newsletter.{" "}
            <span className="underline cursor-pointer">
              Learn more about how we manage your data and your rights.
            </span>
          </p>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="max-w-[1440px] mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-5 gap-12">
        
        {/* BRAND */}
        <div>
          <img src="/ledger.svg" alt="Ledger" className="h-8 mb-8" />

          <button className="border border-white/20 rounded-full px-6 py-3 font-medium mb-6">
            ENGLISH ↓
          </button>

          <p className="text-white/60 text-sm max-w-xs">
            Copyright © Ledger SAS. All rights reserved. Ledger, Ledger Stax,
            Ledger Flex, Ledger Nano are trademarks of Ledger SAS.
          </p>
        </div>

        {/* PRODUCTS */}
        <FooterCol
          title="Products"
          items={[
            "Secure touchscreen signers",
            "Hardware Wallet",
            "Ledger Nano Gen5",
            "Ledger Stax",
            "Ledger Flex",
            "Ledger Nano Classics",
          ]}
        />

        {/* BUSINESS */}
        <FooterCol
          title="For Business"
          items={["Ledger Enterprise Solutions"]}
        />

        {/* STARTUPS */}
        <FooterCol
          title="For Startups"
          items={["Funding from Ledger Cathay Capital"]}
        />

        {/* CAREERS */}
        <FooterCol
          title="Careers"
          items={["Join us", "All jobs"]}
        />

        {/* ABOUT */}
        <FooterCol
          title="About"
          items={["Our vision"]}
        />
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }) => (
  <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition cursor-pointer">
    {icon}
  </div>
);

const FooterCol = ({ title, items }) => (
  <div>
    <h4 className="font-inter font-semibold mb-6">{title}</h4>
    <ul className="space-y-4 text-white/70">
      {items.map((item) => (
        <li key={item} className="hover:text-white cursor-pointer">
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default Footer;
