import { FiStar } from "react-icons/fi";

const products = [
  {
    title: "Ledger Stax™",
    image: "/img00.webp",
    tag: '3.7" HIGH RES SCREEN',
    description:
      "Premium from every angle, the elegant way to diversify your wealth and explore DeFi.",
    rating: 4.5,
  },
  {
    title: "Ledger Flex™",
    image: "/img01.webp",
    tag: 'DURABLE 2.8" SCREEN',
    description:
      "The new standard to grow your portfolio and manage your digital life with ease.",
    rating: 4.3,
  },
  {
    title: "Ledger Nano™ Gen5",
    image: "/img02.webp",
    tag: 'LIGHTWEIGHT 2.8" SCREEN',
    description:
      "The fun, accessible way to manage your money, logins and life with clarity.",
    rating: null,
    isNew: true,
  },
  {
    title: "Ledger Nano™ Classics",
    image: "/img03.webp",
    tag: "CLASSIC SIGNERS",
    description:
      "Convenient backup solutions to use at home or on the go.",
    rating: 4.5,
  },
];

const SignersSection = () => {
  return (
    <section className="bg-black text-white py-28">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-16">
          <h2 className="font-inter font-semibold text-[40px] md:text-[48px]">
            Choose the signers that fit your lifestyle
          </h2>

          <button className="hidden md:inline-flex items-center px-8 py-4 rounded-full bg-white text-black font-inter font-medium text-[15px]">
            Compare Ledger signers →
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <ProductCard key={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({
  title,
  image,
  tag,
  description,
  rating,
  isNew,
}) => {
  return (
    <div className="relative border border-white/20 p-6 flex flex-col">
      {/* NEW tag */}
      {isNew && (
        <div className="absolute top-4 left-4">
          <CornerTag label="NEW" />
        </div>
      )}

      {/* Image */}
      <div className="flex items-center justify-center h-[240px] mb-8">
        <img
          src={image}
          alt={title}
          className="max-h-full object-contain"
        />
      </div>

      {/* Title */}
      <h3 className="font-inter font-semibold text-[22px] mb-4">
        {title}
      </h3>

      {/* Feature tag */}
      <div className="mb-5">
        <CornerTag label={tag} />
      </div>

      {/* Description */}
      <p className="font-inter text-[15px] leading-[1.6] text-white/90 mb-6">
        {description}
      </p>

      {/* Rating */}
      {rating && (
        <div className="flex items-center gap-2 mb-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <FiStar
              key={i}
              size={16}
              className={
                i < Math.floor(rating)
                  ? "fill-white text-white"
                  : "text-white/30"
              }
            />
          ))}
          <span className="text-[14px] text-white/90 font-inter font-medium">
            {rating}/5
          </span>
        </div>
      )}

      {/* CTA */}
      <button className="mt-auto font-inter font-semibold text-[15px] hover:underline underline-offset-4">
        Discover now →
      </button>
    </div>
  );
};

/* Reusable corner-stroke tag */
const CornerTag = ({ label }) => {
  return (
    <div className="relative inline-block bg-[#D4A0FF]/10 backdrop-blur-sm">
      <span className="font-monoAlpha text-[12px] tracking-[0.2em] uppercase text-[#D4A0FF] px-4 py-1.5">
        {label}
      </span>

      <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#D4A0FF]" />
      <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#D4A0FF]" />
      <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#D4A0FF]" />
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#D4A0FF]" />
    </div>
  );
};

export default SignersSection;
