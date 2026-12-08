
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingCart,
  Utensils,
} from "lucide-react";

import { useCart } from "../context/CartContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cart } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-black text-white sticky top-0 z-50 shadow-lg">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Utensils className="text-[#d6b46a]" size={28} />

          <h1 className="text-3xl font-bold">
            Food<span className="text-[#d6b46a]">ie.</span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">

          <Link to="/" className="hover:text-[#d6b46a]">
            Home
          </Link>

          <Link to="/restaurants" className="hover:text-[#d6b46a]">
            Restaurants
          </Link>

          <Link to="/foods" className="hover:text-[#d6b46a]">
            Explore Menu
          </Link>

          <Link to="/orders" className="hover:text-[#d6b46a]">
            My Orders
          </Link>

          <Link
            to="/cart"
            className="relative flex items-center gap-2 hover:text-[#d6b46a]"
          >
            <ShoppingCart size={23} />

            Cart

            <span className="bg-[#d6b46a] text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5 px-6 pb-6">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/restaurants" onClick={() => setMenuOpen(false)}>
            Restaurants
          </Link>

          <Link to="/foods" onClick={() => setMenuOpen(false)}>
            Explore Menu
          </Link>

          <Link to="/orders" onClick={() => setMenuOpen(false)}>
            My Orders
          </Link>

          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            Cart ({cartCount})
          </Link>

        </div>
      )}

    </nav>
  );
}

export default Navbar;
