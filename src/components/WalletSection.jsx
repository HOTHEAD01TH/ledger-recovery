import { FiLock } from "react-icons/fi";

const WalletSection = () => {
  return (
    <section className="bg-black text-white py-36">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-32">
          
          {/* LEFT — Video */}
          <div className="relative flex justify-center lg:justify-start">
            <video
              src="/wallet.webm"
              autoPlay
              loop
              muted
              playsInline
              className="w-full max-w-[520px]"
            />
          </div>

          {/* RIGHT — Text */}
          <div>
            <h2 className="font-inter font-semibold text-[48px] md:text-[64px] leading-[1.12] max-w-2xl">
              Trade different
              <br />
              all your crypto & DeFi
              <br />
              <span className="text-[#D4A0FF] inline-flex items-center gap-3">
                one secure app <FiLock size={32} />
              </span>
            </h2>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WalletSection;
