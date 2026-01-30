const IntegrationsSection = () => {
  return (
    <section className="bg-black text-white py-44 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-28">
          <h2 className="font-inter font-semibold text-[48px] md:text-[60px] leading-[1.15] mb-6">
            Integrate your Ledger device with numerous wallets
          </h2>

          <p className="font-inter text-[18px] text-white/85">
            Ledger hardware wallet secures more than 50 software wallets
          </p>
        </div>

        {/* Visual stack */}
        <div className="relative flex justify-center items-center">

          {/* PURPLE RADIAL GLOW */}
          <div className="absolute w-[900px] h-[900px] rounded-full bg-[#6f4cff]/20 blur-[160px]" />

          {/* ORBIT RINGS */}
          <div className="absolute w-[700px] h-[700px] rounded-full border border-white/10" />
          <div className="absolute w-[900px] h-[900px] rounded-full border border-white/5" />
          <div className="absolute w-[1100px] h-[1100px] rounded-full border border-white/5" />

          {/* ORBIT ICONS LAYER */}
          <img
            src="layerr.webp"
            alt="Supported wallets"
            className="
              absolute
              w-[1200px]
              max-w-none
              opacity-95
            "
          />

          {/* CENTER DEVICE */}
          <img
            src="phone.webp"
            alt="Ledger device"
            className="relative z-10 w-[1140px]"
          />
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
