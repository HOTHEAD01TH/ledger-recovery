import { useState } from "react";
import { FiChevronRight } from "react-icons/fi";

const FAQS = [
  {
  q: "What is a crypto wallet?",
  a: (
    <>
      <p className="mb-6 text-[20px] font-semibold text-white">
        Thinking about buying crypto or NFTs? You’ll need a{" "}
        <span className="underline">crypto wallet</span>.
      </p>

      <p className="mb-6 text-[18px] leading-[1.75] text-white/95 font-medium">
        When you create a wallet, two keys are generated: a private one and a
        public one. The wallet stores your keys and enables you to sign
        transactions, generate new addresses, initiate transfers, track
        portfolio balances, manage your crypto, and interact with dApps.
      </p>

      <p className="text-[18px] leading-[1.75] text-white/90 font-medium">
        Crypto wallets come in many forms, from hardware wallets, like Ledger’s,
        to mobile apps that you can download on your phone or tablet.
      </p>
    </>
  ),
},
  {
    q: "How do crypto wallets work?",
    a: (
      <p>
        Crypto wallets store private keys that prove ownership of digital assets.
        They allow users to securely sign transactions and interact with
        blockchains without exposing sensitive information.
      </p>
    ),
  },
  {
    q: "What are the different types of crypto wallets?",
    a: (
      <p>
        Wallets can be hardware, software (desktop or mobile), or browser-based.
        Hardware wallets offer the highest level of security.
      </p>
    ),
  },
  {
    q: "Why do I need a hardware wallet?",
    a: (
      <p>
        Hardware wallets keep your private keys offline, protecting them from
        hacks, malware, and phishing attacks.
      </p>
    ),
  },
  {
    q: "How to get a crypto wallet?",
    a: (
      <p>
        You can download a software wallet or purchase a Ledger hardware wallet
        for maximum security.
      </p>
    ),
  },
];

const FAQSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-black text-white py-44 relative overflow-hidden">
      {/* PURPLE GLOW */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#6f4cff]/20 via-transparent to-transparent blur-[180px]" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <h2 className="font-inter font-semibold text-[48px] mb-4">FAQ</h2>
          <p className="text-white/70 text-lg">
            Find answers to some of the most common questions.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* QUESTIONS */}
          <div className="space-y-4">
            {FAQS.map((item, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`
                  w-full flex items-center justify-between
                  px-8 py-6 text-left
                  transition
                  ${
                    active === i
                      ? "bg-white/10"
                      : "bg-white/5 hover:bg-white/10"
                  }
                `}
              >
                <span className="font-inter text-[18px] font-medium">
                  {item.q}
                </span>
                <FiChevronRight
                  className={`transition ${
                    active === i ? "rotate-90" : ""
                  }`}
                  size={20}
                />
              </button>
            ))}
          </div>

          {/* ANSWER */}
          <div className="text-white/90 text-[17px] leading-[1.75] max-w-xl">
            {FAQS[active].a}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
