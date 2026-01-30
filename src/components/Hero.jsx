import { FiLock, FiZap, FiLink } from "react-icons/fi";

const Hero = () => {
  return (
    <section className="bg-black text-white">
      <div className="max-w-[1440px] mx-auto px-6 pt-[180px] pb-32 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

        
        {/* LEFT */}
        <div>
          {/* Corner badge */}
      <div className="relative inline-block mb-8 bg-[#D4A0FF]/10 backdrop-blur-sm">

          <span className="font-monoAlpha text-[11px] tracking-[0.2em] uppercase text-[#D4A0FF] px-6 py-2.5">
            Ledger Crypto Wallets
          </span>

            {/* corner strokes */}
            <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4A0FF]" />
            <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#D4A0FF]" />
            <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#D4A0FF]" />
            <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4A0FF]" />
          </div>

          {/* Heading */}
          <h1 className="font-inter font-semibold text-[52px] md:text-[64px] leading-[1.08] mb-8">
            Take control of your crypto today
          </h1>

          {/* Subcopy */}
          <p className="font-inter text-[18px] leading-[1.6] text-[#C1C1C1] max-w-xl mb-12">
            Advanced trader? Total beginner? Now you can buy, swap, and more
            with 15,000+ multichain assets in one secure solution*.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mb-16">
            <button className="w-full sm:w-auto bg-[#FF5300] hover:bg-[#ff6a1a] transition-colors text-black font-inter font-medium px-9 py-4 rounded-full">
              Discover Ledger Nano Gen5 →
            </button>

            <button className="w-full sm:w-auto font-inter font-medium text-white hover:underline underline-offset-4">
              Discover Ledger Wallet →
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 border-t border-white/10 pt-10 max-w-xl">
            <Feature icon={<FiLock />} label="Industry-leading security" />
            <Feature icon={<FiZap />} label="Absolute ease of use" />
            <Feature icon={<FiLink />} label="All-in-one connectivity" />
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative">
          <img
            src="/hero-visual.webp"
            alt="Ledger device and app"
            className="w-full h-auto rounded-3xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

const Feature = ({ icon, label }) => (
  <div className="flex items-start gap-4">
    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
      {icon}
    </div>
    <span className="font-inter text-sm text-white/80 leading-snug">
      {label}
    </span>
  </div>
);

export default Hero;
