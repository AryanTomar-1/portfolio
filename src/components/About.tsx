import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { achievements } from "../data/achievements";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4 dark:text-white">
            About Me
          </h2>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {profile.summary}
          </p>

          {/* Achievements */}
          <div className="mt-6">
            <h3 className="font-semibold mb-3 dark:text-white">
              Achievements
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              {achievements.map((item) => (
                <li key={item}>🏆 {item}</li>
              ))}
            </ul>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
