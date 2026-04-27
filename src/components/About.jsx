import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div
      className="px-5 lg:px-28 flex justify-between flex-col lg:flex-row"
      id="about"
    >
      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10 }}
        viewport={{ once: true }}
      >
        <img
          src="/assets/girlAboutMe.svg"
          alt="About Me Illustration"
          className="w-full max-w-sm mx-auto"
        />
      </motion.div>

      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2 className="lg:text-4xl text-2xl mt-4 lg:mt-0">
          About <span className="font-extrabold">Me</span>
        </h2>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-5 lg:mt-10">
          I'm a dedicated ReactJs/Mern Stack Developer with 3 years of hands-on
          experience building dynamic, scalable, and visually engaging web
          applications. My core strength lies in React.js, Node.js, and modern
          front-end ecosystems, where I love transforming complex ideas into
          smooth, user-focused interfaces.
        </p>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          Over the years, I’ve worked on end-to-end application development,
          collaborating closely with designers, product teams, and clients to
          deliver seamless user experiences. My work combines strong technical
          foundations with a keen eye for UI/UX design, ensuring every project
          is both powerful and elegant.
        </p>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          I enjoy working with technologies like TypeScript, Express.js,
          TailwindCSS, and MongoDB, and I’m always exploring new tools.
        </p>
      </motion.div>
    </div>
  );
}
