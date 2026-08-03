import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaBootstrap,
} from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import {
  SiExpress,
  SiMui,
  SiTypescript,
  SiMysql,
  SiHtml5,
  SiCss3,
} from "react-icons/si";
export default function Skills() {
  const [skills] = useState([
    { id: 1, name: "JavaScript", icon: <FaJs size={50} /> },
    { id: 2, name: "React", icon: <FaReact size={50} /> },
    { id: 3, name: "Node.js", icon: <FaNodeJs size={50} /> },
    { id: 4, name: "Express.js", icon: <SiExpress size={50} /> },
    { id: 5, name: "MongoDB", icon: <FaDatabase size={50} /> },
    { id: 6, name: "MySQL", icon: <SiMysql size={50} /> },
    { id: 7, name: "Tailwind", icon: <RiTailwindCssFill size={50} /> },
    { id: 8, name: "Bootstrap", icon: <FaBootstrap size={50} /> },
    { id: 9, name: "Material UI", icon: <SiMui size={50} /> },
    { id: 10, name: "HTML5", icon: <SiHtml5 size={50} /> },
    { id: 11, name: "TypeScript", icon: <SiTypescript size={50} /> },
    { id: 12, name: "CSS3", icon: <SiCss3 size={50} /> },
  ]);

  const [experiences] = useState([
    {
      id: 1,
      company: "Freelance",
      role: "Frontend Developer",
      period: "Nov 2025 - Apr 2026",
      description:
        "Developing custom web applications, business websites, admin dashboards, portfolio websites, and full-stack MERN solutions for clients. Responsible for requirement gathering, UI/UX implementation, API development, database design, deployment on Vercel/Render, and ongoing maintenance. Leveraging ReactJS, Node.js, Express.js, MongoDB, Tailwind CSS, and modern development practices to deliver scalable and responsive applications.",
      logo: "/assets/freelance.png",
    },
    {
      id: 2,
      company: "BrightPeers Tech Solutions Pvt Ltd",
      role: "Full Stack Developer",
      period: "Jun 2024 - Oct 2025",
      description:
        "Developing modules for Campaign Finance Report, Lobbyist, and Statement of Interest systems in the U.S. election domain using ReactJS, .NET Core, and MySQL. Working across both frontend and backend layers to enhance performance, integrate APIs, and improve efficiency. Collaborating with the team for client communication, refining functionalities, and contributing to full-stack development workflows.",
      logo: "/assets/brightpeers.svg",
    },
    {
      id: 3,
      company: "Latitude Technolabs Pvt Ltd",
      role: "React JS Developer",
      period: "Jun 2022 - May 2024",
      description:
        "Worked on end-to-end development of real estate, food delivery, and project management applications using ReactJS, Redux-Saga, NodeJS, and PHP integrations. Contributed to major projects like KeyCMA, Hungry in Hochatown, Winning Market, and Project Trace with focus on UI performance and clean architecture. Collaborated with cross-functional teams to deliver scalable features, ensure smooth user experiences, and also mentored interns.",
      logo: "/assets/latitude.svg",
    },
    {
      id: 4,
      company: "Elsner Technologies Pvt Ltd",
      role: "Software Engineer (Intern)",
      period: "Jan 2022 - May 2022",
      description:
        "Developed a strong foundation in web technologies like HTML, CSS, JavaScript, ReactJS, and NodeJS by building small modules and practical tasks. Followed clean coding standards and collaborated with the team to improve problem-solving skills through real-world project exposure. Gained confidence in frontend fundamentals and backend concepts through hands-on development experience.",
      logo: "/assets/elsner.svg",
    },
  ]);

  return (
    <div className="mt-3 lg:mt-16" id="skills">
      <div className="px-5 lg:px-28">
        <motion.h2
          className="text-2xl lg:text-4xl text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span className="font-extrabold">Skills</span>
        </motion.h2>

        {/* Skill Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5 text-lg font-bold mt-7 lg:mt-16 w-full place-items-center gap-y-6 lg:gap-y-12">
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              className="bg-white border-2 hover:bg-black hover:text-white transition-all cursor-pointer border-black rounded p-3 h-36 w-36 lg:h-44 lg:w-44 flex flex-col items-center justify-center gap-5"
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                delay: skill.id * 0.1,
              }}
              viewport={{ once: true }}
            >
              {skill.icon}
              <p>{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Experience Section */}
      <div className="bg-black w-full my-8 py-8 lg:my-16 lg:py-16">
        <motion.h2
          className="text-2xl lg:text-4xl text-center text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span className="font-extrabold">Experience</span>
        </motion.h2>

        {/* Experience Cards */}
        <div className="px-5 lg:px-28 my-8 lg:mt-16 space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="bg-black p-5 border border-[#D4D4D8] rounded-md hover:bg-[#27272A] transition-all cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
            >
              <div className="flex justify-between flex-col items-start lg:flex-row lg:items-center">
                <div className="flex items-center gap-5">
                  <h2 className="font-semibold text-white text-lg lg:text-xl">
                    {exp.role} at {exp.company}
                  </h2>
                </div>
                <span className="text-[#D4D4D8] font-semibold text-sm mt-4 lg:mt-0 lg:text-base">
                  {exp.period}
                </span>
              </div>
              <p className="text-[#D4D4D8] mt-6 text-sm/6 lg:text-base font-light">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
