import { profile } from "../data/profile";
import { codingProfiles } from "../data/links";
import { FaEnvelope } from "react-icons/fa";

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-gray-100 dark:bg-gray-950">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-10 dark:text-white">
                    Contact
                </h2>

                {/* Top row: Email and Phone */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-12 mb-10">
                    <div className="text-center md:text-left">
                        <h3 className="text-xl font-semibold dark:text-white mb-2">Email</h3>
                        <a
                            href={`mailto:${profile.email}`}
                            className="text-gray-700 dark:text-gray-400 hover:text-blue-500 transition-colors duration-300 flex items-center gap-2 justify-center md:justify-start"
                        >
                            {profile.email} <FaEnvelope />
                        </a>
                    </div>

                    <div className="text-center md:text-left">
                        <h3 className="text-xl font-semibold dark:text-white mb-2">Phone</h3>
                        <p className="text-gray-700 dark:text-gray-400">{profile.phone}</p>
                    </div>
                </div>

                {/* Bottom row: Coding/Social Profiles */}
                <h2 className="text-3xl font-bold text-center mb-10 dark:text-white">
                    Coding Profiles
                </h2>
                <div className="flex flex-col md:flex-row justify-center items-center gap-10">
                    <a
                        href={codingProfiles.leetcode}
                        target="_blank"
                        className="text-gray-700 dark:text-gray-400 hover:text-blue-500 transition-colors duration-300 flex items-center gap-2"
                    >
                        LeetCode
                    </a>
                    <a
                        href={codingProfiles.hackerrank}
                        target="_blank"
                        className="text-gray-700 dark:text-gray-400 hover:text-green-500 transition-colors duration-300 flex items-center gap-2"
                    >
                        HackerRank
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
