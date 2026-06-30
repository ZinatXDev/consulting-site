import {

  FaFacebook,

  FaInstagram,

  FaTwitter,

  FaYoutube,

} from "react-icons/fa";

export default function Footer() {

  return (

    <footer className="bg-[#1668C7] text-white pt-24 pb-16">

      <div className="max-w-7xl mx-auto px-6">

        {/* CTA */}

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          <h2 className="text-4xl md:text-6xl font-semibold leading-tight">

            Ready to transform your business?

          </h2>

          <button className="px-10 py-4 border border-white rounded-full hover:bg-white hover:text-[#1668C7] duration-300">

            Get started

          </button>

        </div>

        <div className="border-t border-white/20 my-16"></div>

        {/* Footer */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">

          {/* Logo */}

          <div>

            <h3 className="text-3xl font-semibold mb-6">

              consulting

            </h3>

            <p className="text-white/80 leading-8 mb-8">

              Industry-leading consulting firm with

              innovative solutions

            </p>

            <div className="flex gap-5">

              <FaFacebook size={22} />

              <FaTwitter size={22} />

              <FaInstagram size={22} />

              <FaYoutube size={22} />

            </div>

          </div>

          {/* Company */}

          <div>

            <h4 className="text-2xl font-semibold mb-8">

              Company

            </h4>

            <ul className="space-y-5 text-white/80">

              <li>Home</li>

              <li>About Us</li>

              <li>Services</li>

            </ul>

          </div>

          {/* Pages */}

          <div>

            <h4 className="text-2xl font-semibold mb-8">

              Pages

            </h4>

            <ul className="space-y-5 text-white/80">

              <li>Blog</li>

              <li>Contact</li>

              <li>404</li>

            </ul>

          </div>

          {/* Services */}

          <div>

            <h4 className="text-2xl font-semibold mb-8">

              Services

            </h4>

            <ul className="space-y-5 text-white/80">

              <li>Market research</li>

              <li>Strategic planning</li>

              <li>Financial advisory</li>

            </ul>

          </div>

        </div>

      </div>

    </footer>

  );

}