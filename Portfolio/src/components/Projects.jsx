import React from "react";
import { motion } from "framer-motion";
import elysiaImg from "../assets/elysia.png";
import vuela21Img from "../assets/vuela21.png";
import futbolImg from "../assets/futbol.png";
import inspectorSqlImg from "../assets/inspector-sql.jpg";
import GithubLogo from '../assets/GithubLogo.png';

const projects = [
  {
    title: "Inspector SQL",
    description:
      "Herramienta local para analizar, formatear y comparar SQL en cinco dialectos. Visualiza relaciones, detecta advertencias e inspecciona parámetros de JasperReports sin ejecutar consultas.",
    tech: ["HTML", "CSS", "JavaScript", "Python", "Flask", "SQLGlot", "CodeMirror", "Oracle SQL"],
    url: "https://github.com/ezequiel9git/inspector-sql",
    image: inspectorSqlImg,
    imageAlt: "Inspector SQL: editor SQL y resultados del análisis estructural",
  },
  {
    title: "Elysia",
    description:
      "Aplicación de trabajo para terapeutas que permite gestionar pacientes, citas e informes de consultas.",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "React",
      "Bootstrap",
      "Django",
      "PostgreSQL",
    ],
    url: "https://github.com/ezequiel9git/ProyectoTFG",
    image: elysiaImg,
  },
  {
    title: "Vuela 21",
    description:
      "Aplicación web para la empresa de reparto Vuela 21. Permite gestionar envíos, rutas, repartidores, etc.",
    tech: [
      "HTML",
      "TypeScript",
      "PHP",
      "Angular",
      "Tailwind CSS",
      "Symfony",
      "PostgreSQL",
    ],
    url: "https://github.com/CodeArts-Solutions/bats-A-Vuela21",
    image: vuela21Img,
  },
  {
    title: "Fútbol Stars",
    description: "Divertido juego de fútbol ideado por mí mismo que combina dados y cartas.",
    tech: ["HTML", "JavaScript", "Vite", "React", "Tailwind CSS"],
    url: "https://github.com/ezequiel9git/FootballStars",
    image: futbolImg,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-24 px-4 bg-gradient-to-br from-black via-gray-900 to-black"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-blue-500 mb-14">
          Proyectos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="flex flex-col bg-gray-800/70 rounded-2xl overflow-hidden shadow-lg backdrop-blur-sm border border-gray-700 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <img
                src={project.image}
                alt={project.imageAlt || project.title}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="flex flex-1 flex-col p-6 text-white">
                <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                <p className="text-sm text-gray-300 mb-4">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2 text-xs mb-4">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="bg-blue-950 text-blue-300 px-2 py-1 rounded"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver ${project.title} en GitHub`}
                  className="mt-auto flex justify-center items-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
                >
                  <img src={GithubLogo} alt="" className="w-10 h-10" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
