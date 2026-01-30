const VerifyBanner = () => {
  return (
    <section className="bg-black py-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <div
          className="
            relative
            min-h-[300px] md:min-h-[340px]
            flex items-center
            border border-white
            overflow-hidden
          "
        >
          {/* Background image */}
          <img
            src="/banner-desktop.webp"
            alt="Ledger devices"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />

          {/* Content */}
          <div className="relative z-10 max-w-xl px-12 py-12 text-white">
            <h2 className="font-inter font-semibold text-[36px] md:text-[44px] leading-[1.15] mb-5">
              Don’t trust, verify
            </h2>

            <p className="font-inter font-medium text-[18px] leading-[1.55] text-white mb-8">
              Ledger’s secure touchscreen signers make it easier for you to
              protect and manage your digital life
            </p>

            <button
              className="
                inline-flex items-center
                px-8 py-4
                rounded-full
                border border-white
                font-inter font-semibold
                text-white
                hover:bg-white/10
                transition
              "
            >
              Discover Ledger signers →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VerifyBanner;
