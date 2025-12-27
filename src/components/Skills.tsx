import { skills } from "../data/skills";
import { motion } from "framer-motion";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 bg-gray-100 dark:bg-gray-950 relative"
    >
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white text-center">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((category) => (
            <motion.div
              key={category.title}
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow"
            >
              <h3 className="font-semibold mb-4 dark:text-white">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;