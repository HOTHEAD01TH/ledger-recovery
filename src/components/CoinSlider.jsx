const coins = [
  { name: "Bitcoin", id: 1, file: "bitcoin.png" },
  { name: "Ethereum", id: 279, file: "ethereum.png" },
  { name: "Solana", id: 4128, file: "solana.png" },
  { name: "Cardano", id: 975, file: "cardano.png" },
  { name: "Dogecoin", id: 5, file: "dogecoin.png" },
  { name: "Polygon", id: 4713, file: "polygon.png" },
  { name: "Polkadot", id: 12171, file: "polkadot.png" },
  { name: "Avalanche", id: 12559, file: "Avalanche_Circle_RedWhite_Trans.png" },
  { name: "Litecoin", id: 2, file: "litecoin.png" },
  { name: "Ripple", id: 39651, file: "RLUSD_200x200_%281%29.png" },
];

const CoinSlider = () => {
  return (
    <section className="bg-black text-white py-32 overflow-hidden">
      {/* Header */}
      <div className="max-w-[1440px] mx-auto px-6 mb-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        <div>
          <h2 className="font-inter font-semibold text-[48px] md:text-[56px] mb-6">
            Explore 15,000+ crypto
          </h2>
          <p className="font-inter text-[20px] text-white/90 max-w-2xl">
            Bitcoin, Ethereum, Solana, XRP, stablecoins… you name it, it’s here.
          </p>
        </div>

        <button className="inline-flex items-center px-10 py-5 rounded-full border border-white text-white font-inter font-semibold text-[16px] hover:bg-white/10 transition">
          See all supported cryptos
        </button>
      </div>

      {/* Slider container with edge fade */}
      <div className="relative">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black to-transparent z-10" />

        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-black to-transparent z-10" />

        {/* Slider */}
        <div className="overflow-hidden">
          <div className="flex w-max gap-20 animate-marquee px-32">
            {[...coins, ...coins].map((coin, i) => (
              <CoinIcon key={i} {...coin} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CoinIcon = ({ id, file, name }) => (
  <div className="flex items-center justify-center w-[96px] h-[96px] rounded-full bg-black/30 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
    <img
      src={`https://assets.coingecko.com/coins/images/${id}/standard/${file}`}
      alt={name}
      className="w-14 h-14 object-contain"
      loading="lazy"
    />
  </div>
);

export default CoinSlider;
