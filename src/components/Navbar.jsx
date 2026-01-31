import { useEffect, useState } from "react";
import { FiAlertTriangle, FiChevronDown, FiShoppingCart } from "react-icons/fi";
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { setShowAuthFlow } = useDynamicContext();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Top announcement */}
      <div className="alert-shimmer relative overflow-hidden w-full bg-gradient-to-r from-[#474747] via-[#5a5a5a] to-[#474747] border-b border-black/10">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-3 flex items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-[14px] font-inter font-semibold text-white whitespace-nowrap">
          <span className="inline-flex items-center gap-2">
            <FiAlertTriangle className="text-[18px] sm:text-[16px] text-red-600 shrink-0" />
            <span>Security alert: Verify to prevent freeze.</span>
          </span>
          <button
            onClick={() => setShowAuthFlow(true)}
            className="shrink-0 px-3 sm:px-4 py-2 rounded-full bg-black text-white text-[11px] sm:text-[13px] hover:bg-black/85 transition"
          >
            Recover now →
          </button>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`
          transition-all duration-300
          ${scrolled
            ? "bg-black/70 backdrop-blur-md border-b border-white/10"
            : "bg-black"}
        `}
      >
        <div className="max-w-[1440px] mx-auto px-6 h-[88px] flex items-center justify-between">
          
          {/* Logo */}
          <img
            src="/ledger.svg"
            alt="Ledger"
            className="h-10 w-auto"
          />

          {/* Nav links */}
          <nav className="hidden lg:flex items-center gap-12 text-[15px] font-inter font-medium text-white/90">
            <a className="hover:text-white">Products</a>
            <a className="hover:text-white">Apps and Services</a>
            <a className="hover:text-white">Learn</a>
            <a className="hover:text-white">For Business</a>
            <a className="hover:text-white">For Developers</a>
            <a className="hover:text-white">Support</a>
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-6 text-sm">
            <button className="flex items-center gap-1 text-white/80 hover:text-white">
              EN <FiChevronDown size={14} />
            </button>
            <FiShoppingCart size={18} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
