import { profile } from "../data/profile";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative bg-gradient-to-t from-gray-900 to-gray-800 dark:from-gray-950 dark:to-gray-900 text-gray-300"
    >
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
          <p className="mt-2 text-gray-400">{profile.role}</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {["About", "Skills", "Experience", "Education", "Projects", "Contact"].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="hover:text-white transition-colors duration-300">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Connect</h3>
          <div className="flex gap-4">
            <a href={profile.linkedin} target="_blank" className="p-3 bg-gray-700/30 dark:bg-gray-800/30 rounded-full hover:bg-blue-700/80 transition-all duration-300">
              <FaLinkedin size={22} />
            </a>
            <a href={profile.github} target="_blank" className="p-3 bg-gray-700/30 dark:bg-gray-800/30 rounded-full hover:bg-gray-500/80 transition-all duration-300">
              <FaGithub size={22} />
            </a>
            <a href={`mailto:${profile.email}`} className="p-3 bg-gray-700/30 dark:bg-gray-800/30 rounded-full hover:bg-red-600/80 transition-all duration-300">
              <FaEnvelope size={22} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 text-center py-4 text-gray-400 text-sm mt-10">
        {new Date().getFullYear()} {profile.name}. All rights reserved.
      </div>
    </motion.footer>
  );
};

export default Footer;
