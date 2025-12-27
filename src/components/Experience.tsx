import { experience } from "../data/experience";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section className="py-20 bg-gray-100 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 dark:text-white">
          Experience
        </h2>

        {experience.map((exp) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow mb-6"
          >
            <h3 className="text-xl font-semibold dark:text-white">
              {exp.role} — {exp.company}
            </h3>
            <p className="text-sm text-gray-500">{exp.duration}</p>
            <ul className="mt-4 list-disc pl-6 text-gray-700 dark:text-gray-400">
              {exp.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
