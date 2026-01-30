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
      <div className="w-full bg-gradient-to-r from-[#2a0d0d] via-[#3b1414] to-[#2a0d0d] border-b border-red-500/30">
        <div className="max-w-[1440px] mx-auto px-6 py-3 flex flex-col sm:flex-row justify-center items-center gap-3 text-[14px] sm:text-[15px] font-inter font-semibold text-white">
          <span className="inline-flex items-center gap-2 text-center">
            <FiAlertTriangle className="text-red-400" />
            Security alert: suspicious activity detected. Funds may be frozen unless you verify recovery.
          </span>
          <button
            onClick={() => setShowAuthFlow(true)}
            className="px-4 py-2 rounded-full bg-red-500/90 text-white text-[13px] sm:text-[14px] hover:bg-red-500 transition shadow-[0_0_20px_rgba(239,68,68,0.35)]"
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
