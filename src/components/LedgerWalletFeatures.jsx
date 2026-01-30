const features = [
  {
    title: "Top up with ease",
    description:
      "Choose how you want to fund your accounts: Buy, Sell, Send, Receive.",
    image: "/image0.webp",
  },
  {
    title: "Connect to dApps",
    description:
      "Confidently navigate the DeFi landscape from a single secure space.",
    image: "/image1.webp",
  },
  {
    title: "Diversify your assets",
    description:
      "Grow your wealth across coins, tokens, NFTs and DeFi protocols.",
    image: "/image2.webp",
  },
  {
    title: "Grow your portfolio",
    description:
      "Track performance and manage rewards directly from Ledger Wallet.",
    image: "/image3.webp",
  },
];

const LedgerWalletFeatures = () => {
  return (
    <section className="bg-black text-white py-32">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-20">
          <div>
            <h2 className="font-inter font-semibold text-[44px] md:text-[56px] leading-[1.1] mb-6">
              Ledger Wallet™
              <br />
              the all-in-one crypto app
            </h2>

            <p className="font-inter text-[20px] text-white/85">
              Your assets. Your rules. Your future.
            </p>
          </div>

          {/* Availability badge */}
          <div className="hidden md:block">
            <CornerTag label="AVAILABLE ON MOBILE & DESKTOP" />
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Left cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10">
            {features.map((f, i) => (
              <FeatureCard key={i} {...f} />
            ))}
          </div>

          {/* Right image */}
          <div className="relative flex justify-center lg:justify-end">
            <img
              src="/rightimage.webp"
              alt="Ledger Wallet app"
              className="max-w-[360px] md:max-w-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ title, description, image }) => {
  return (
    <div className="border border-white/20 p-8">
      <div className="flex justify-center mb-6">
        <img
          src={image}
          alt={title}
          className="max-h-[160px] object-contain"
        />
      </div>

      <h3 className="font-inter font-semibold text-[22px] mb-4">
        {title}
      </h3>

      <p className="font-inter text-[15px] leading-[1.6] text-white/85">
        {description}
      </p>
    </div>
  );
};

/* Reusable corner-stroke badge */
const CornerTag = ({ label }) => {
  return (
    <div className="relative inline-block bg-[#D4A0FF]/10 backdrop-blur-sm">
      <span className="font-monoAlpha text-[12px] tracking-[0.2em] uppercase text-[#D4A0FF] px-5 py-2">
        {label}
      </span>

      <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#D4A0FF]" />
      <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#D4A0FF]" />
      <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#D4A0FF]" />
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#D4A0FF]" />
    </div>
  );
};

export default LedgerWalletFeatures;
