import { motion } from "framer-motion";

import Navbar from "./Navbar";

import heroImage from "../assets/services-bg.jpg";

export default function ServicesHero() {

  return (

    <section className="relative h-screen overflow-hidden">

      {/* Background */}

      <img

        src={heroImage}

        alt="Services"

        className="absolute inset-0 w-full h-full object-cover scale-105"

      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/55"></div>

      {/* Navbar */}

      <Navbar />

      {/* Hero Content */}

      <div className="relative z-20 flex items-center justify-center h-full">

        <motion.div

          initial={{ opacity: 0, y: 70 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{

            duration: 1,

            ease: "easeOut",

          }}

        >

          <h1 className="text-white text-[65px] md:text-[95px] font-semibold tracking-tight">

            Services

          </h1>

        </motion.div>

      </div>

      {/* Bottom Gradient */}

      <div className="absolute bottom-0 left-0 w-full h-40 bg-linear-to-t from-black/30 to-transparent"></div>

    </section>

  );

}