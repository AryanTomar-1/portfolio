import { motion } from "framer-motion";
import { education } from "../data/education";

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-100 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center dark:text-white">
          Education
        </h2>

        <div className="relative border-l-2 border-blue-500 pl-8 space-y-10">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              {/* Dot */}
              <span className="absolute -left-[38px] top-2 w-4 h-4 bg-blue-500 rounded-full" />

              <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
                <h3 className="text-xl font-semibold dark:text-white">
                  {edu.degree}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {edu.institute}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {edu.year}
                </p>
                <p className="mt-2 font-medium text-blue-600">
                  {edu.score}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
