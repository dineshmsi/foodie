
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#111111] text-white py-12 mt-10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-3xl font-serif font-bold">
              Food<span className="text-[#d6b46a]">ie.</span>
            </h2>

            <p className="text-gray-400 mt-4 leading-7">
              Discover delicious food from your favourite restaurants.
              Fresh flavours delivered to your doorstep.
            </p>
          </div>

          <div>
            <h3 className="text-xl text-[#d6b46a] mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <Link to="/" className="hover:text-white">Home</Link>
              <Link to="/cart" className="hover:text-white">My Cart</Link>
            </div>
          </div>

          <div>
            <h3 className="text-xl text-[#d6b46a] mb-5">
              Contact Us
            </h3>

            <p className="text-gray-400 mb-3">
              Email: support@foodie.com
            </p>

            <p className="text-gray-400 mb-3">
              Phone: +91 98765 43210
            </p>

            <p className="text-gray-400">
              Chennai, Tamil Nadu
            </p>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
          © {new Date().getFullYear()} Foodie. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}

export default Footer;
