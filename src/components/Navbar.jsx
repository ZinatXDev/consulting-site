import { motion } from "framer-motion";

import logo from "../assets/logo.jpg";

export default function Navbar() {

  const navItems = ["Home", "About", "Services", "Blog"];

  return (

    <motion.header

      initial={{ y: -80, opacity: 0 }}

      animate={{ y: 0, opacity: 1 }}

      transition={{ duration: 0.8 }}

      className="absolute top-0 left-0 w-full z-50"

    >

      <div className="max-w-7xl mx-auto px-8 py-7 flex items-center justify-between">

        <img src={logo} alt="logo" className="h-8" />

        <nav className="hidden md:flex items-center gap-10">

          {navItems.map((item) => (

            <a

              key={item}

              href="#"

              className="relative text-white text-[17px] after:absolute after:left-0 after:-bottom-1 after:h-2px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"

            >

              {item}

            </a>

          ))}

          <button className="ml-2 px-8 py-3 rounded-full border border-white/40 text-white backdrop-blur-md hover:bg-white hover:text-black transition-all duration-300">

            Contact

          </button>

        </nav>

      </div>

    </motion.header>

  );

}