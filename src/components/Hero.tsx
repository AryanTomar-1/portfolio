import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import CartoonHero from "../assets/hero-cartoon.png";

const Hero = () => {
  // Don't type the engine parameter
  const particlesInit = useCallback(async (engine: any) => {
    await loadFull(engine); // works without TS error
  }, []);

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gray-900 dark:bg-gray-950">
      {/* Particles */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: true },
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" } },
            modes: { repulse: { distance: 100, duration: 0.4 } },
          },
          particles: {
            color: { value: ["#00f", "#0ff", "#4ade80"] },
            links: { enable: true, color: "#0ff", distance: 120 },
            move: { enable: true, speed: 0.8, outModes: "bounce" },
            number: { value: 100 },
            opacity: { value: 0.6 },
            shape: { type: ["circle", "triangle", "star"] },
            size: { value: { min: 1, max: 4 } },
          },
        }}
        className="absolute top-0 left-0 w-full h-full"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-cyan-800 to-blue-700 opacity-30 animate-gradient-x"></div>
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative flex flex-col md:flex-row items-center justify-center px-4 max-w-6xl w-full"
      >
        <div className="text-center md:text-left md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-blue-400">
              <Typewriter
                words={[
                  "Hi",
                  "I am Aryan",
                  "Full Stack Developer",
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </span>
          </h1>
          <p className="text-gray-300 mb-6">
            Building modern web & mobile applications with React, Node.js & TypeScript
          </p>
          <a
            href="/Aryan_resume_(Dec_27_2025).pdf"
            download
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-300"
          >
            Download Resume
          </a>
        </div>

        <motion.div
          className="mt-10 md:mt-0 md:ml-12 w-64 md:w-80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: [0, -10, 0] }} // floating
          transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
        >
          <img
            src={CartoonHero}
            alt="Cartoon Aryan"
            className="w-full h-auto drop-shadow-2xl"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
