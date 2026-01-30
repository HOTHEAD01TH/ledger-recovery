const BackupBanner = () => {
  return (
    <section className="bg-black py-24">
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
            src="/callback.webp"
            alt="Ledger backup and recovery"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Soft overlay for text readability */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Content */}
          <div className="relative z-10 max-w-xl px-12 py-12 text-white">
            <h2 className="font-inter font-semibold text-[36px] md:text-[44px] leading-[1.15] mb-6">
              Don’t risk losing everything
            </h2>

            <p className="font-inter font-medium text-[18px] leading-[1.55] text-white mb-10">
              Back up your access to your assets with ease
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
              Crypto security solutions →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BackupBanner;
