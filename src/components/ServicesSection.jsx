import { motion } from "framer-motion";

import { ArrowUpRight } from "lucide-react";

import research from "../assets/research.jpg";

import planning from "../assets/planning.jpg";

import consulting from "../assets/consulting.jpg";

import marketing from "../assets/marketing.jpg";

import branding from "../assets/branding.jpg";

import growth from "../assets/growth.jpg";

const services = [

  {

    title: "Market research",

    image: research,

  },

  {

    title: "Strategic planning",

    image: planning,

  },

  {

    title: "Business consulting",

    image: consulting,

  },

  {

    title: "Digital marketing",

    image: marketing,

  },

  {

    title: "Brand identity",

    image: branding,

  },

  {

    title: "Growth strategy",

    image: growth,

  },

];

export default function ServicesSection() {

  return (

    <section className="bg-white py-32">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}

        <motion.div

          initial={{ opacity: 0, y: 60 }}

          whileInView={{ opacity: 1, y: 0 }}

          viewport={{ once: true }}

          transition={{ duration: .8 }}

          className="grid lg:grid-cols-2 gap-20 mb-24"

        >

          <h2 className="text-5xl md:text-7xl font-semibold leading-tight">

            We offer a

            <br />

            wide range

            <br />

            of services

          </h2>

          <p className="text-gray-500 text-xl leading-10 self-center">

            By combining our industry knowledge with cutting-edge

            tools and methodologies, we develop customized

            strategies that drive measurable growth and long-term

            success.

          </p>

        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-8">

          {services.map((item, index) => (

            <motion.div

              key={index}

              initial={{ opacity: 0, y: 70 }}

              whileInView={{ opacity: 1, y: 0 }}

              viewport={{ once: true }}

              transition={{

                duration: .7,

                delay: index * .1,

              }}

              className="group relative h-130 rounded-[30px] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl duration-500"

            >

              <img

                src={item.image}

                alt={item.title}

                className="absolute inset-0 w-full h-full object-cover duration-700 group-hover:scale-110"

              />

              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent"></div>

              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">

                <h3 className="text-white text-4xl font-semibold max-w-55">

                  {item.title}

                </h3>

                <button

                  className="

                  w-16

                  h-16

                  rounded-full

                  bg-white/20

                  backdrop-blur-xl

                  flex

                  items-center

                  justify-center

                  text-white

                  transition-all

                  duration-300

                  group-hover:bg-white

                  group-hover:text-black

                  group-hover:rotate-45

                  "

                >

                  <ArrowUpRight size={26} />

                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  );

}