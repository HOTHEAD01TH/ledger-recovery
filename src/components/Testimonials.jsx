import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const testimonials = [
  {
    quote:
      "Ledger = peace of mind. I'm sure some of us know that unsettling feeling when you know you need a Ledger but haven't quite organized yourself to get it sorted. If I did it all again, I'd start with having a Ledger.",
    name: "Janet Onagah",
    handle: "@Janet_Oganah",
    avatar: "https://i.pravatar.cc/120?img=32",
  },
  {
    quote:
      "I got hacked in January and lost 1000s worth of NFTs. I felt disgusted, lost, and willing to quit. Until my friend told me he's ordering a Ledger. So, we bought the duo deal. Since then, I've been sleeping.",
    name: "PrimeNic.eth",
    handle: "@primenic_eth",
    avatar: "https://i.pravatar.cc/120?img=12",
  },
  {
    quote:
      "I use multiple Ledgers. Different colours = different uses. Public Wallet. Never touch long term storage. Day to day fund holdings. A backup just in case.",
    name: "winny.eth",
    handle: "@winnyeth",
    avatar: "https://i.pravatar.cc/120?img=47",
  },
  {
    quote:
      "I have been minting NFTs and managing crypto daily. Ledger is the one tool I trust for long term storage and peace of mind.",
    name: "cryptofox",
    handle: "@cryptofox",
    avatar: "https://i.pravatar.cc/120?img=56",
  },
];

const Testimonials = () => {
  const sliderRef = useRef(null);

  const scroll = (dir) => {
    sliderRef.current?.scrollBy({
      left: dir === "left" ? -500 : 500,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-black text-white py-40">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12 sm:mb-20">
          <h2 className="font-inter font-semibold text-[36px] sm:text-[48px] md:text-[60px]">
            Testimonials
          </h2>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => scroll("left")}
              className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-white/40 flex items-center justify-center hover:bg-white/10 transition"
            >
              <FiChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-white/40 flex items-center justify-center hover:bg-white/10 transition"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex gap-10 overflow-x-auto scroll-smooth no-scrollbar"
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ quote, name, handle, avatar }) => {
  return (
    <div className="min-w-[280px] sm:min-w-[420px] max-w-[460px] border border-white/40 p-8 sm:p-10 flex flex-col justify-between">
      <p className="font-inter text-[16px] sm:text-[18px] leading-[1.65] text-white mb-8 sm:mb-12">
        “{quote}”
      </p>

      <div className="flex items-center gap-5">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <div className="font-inter font-semibold text-[16px]">
            {name}
          </div>
          <div className="font-inter text-[14px] text-white/60">
            {handle}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
