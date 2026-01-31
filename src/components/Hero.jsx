import { FiLock, FiZap, FiLink } from "react-icons/fi";

const Hero = () => {
  return (
    <section className="bg-black text-white">
      <div className="max-w-[1440px] mx-auto px-6 pt-[180px] sm:pt-[200px] lg:pt-[180px] pb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

        
        {/* LEFT */}
        <div className="order-2 lg:order-1 text-center sm:text-left">
          {/* Corner badge */}
      <div className="relative inline-block mb-8 bg-[#D4A0FF]/10 backdrop-blur-sm mx-auto sm:mx-0">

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
          <h1 className="font-inter font-bold text-[38px] sm:text-[52px] md:text-[64px] leading-[1.08] mb-8">
            Take control of your crypto <span className="block sm:inline">today</span>
          </h1>

          {/* Subcopy */}
          <p className="font-inter text-[18px] leading-[1.6] text-[#C1C1C1] font-semibold max-w-xl mb-12 mx-auto sm:mx-0">
            Advanced trader? Total beginner? Now you can buy, swap, and more
            with 15,000+ multichain assets in one secure solution*.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mb-16">
            <button className="w-full sm:w-auto bg-[#ff5500] hover:bg-[#ff6a1a] transition-colors text-white font-inter font-semibold px-9 py-4 rounded-full">
              Discover Ledger Nano Gen5 →
            </button>

            <button className="w-full sm:w-auto font-inter font-medium text-white hover:underline underline-offset-4">
              Discover Ledger Wallet →
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 sm:gap-10 border-t border-white/10 pt-10 max-w-xl">
            <Feature icon={<FiLock size={20} />} label="Industry-leading security" />
            <Feature icon={<FiZap size={20} />} label="Absolute ease of use" />
            <Feature icon={<FiLink size={20} />} label="All-in-one connectivity" />
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative order-1 lg:order-2">
          <img
            src="/hero-visual.webp"
            alt="Ledger device and app"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
};

const Feature = ({ icon, label }) => (
  <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-3 sm:gap-4">
    <div className="w-12 h-12 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center">
      {icon}
    </div>
    <span className="font-inter text-[13px] sm:text-sm text-white/80 leading-snug">
      {label}
    </span>
  </div>
);

export default Hero;
