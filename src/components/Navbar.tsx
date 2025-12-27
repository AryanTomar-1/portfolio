import { useTheme } from "../hooks/useTheme";

const Navbar = () => {
  const { dark, setDark } = useTheme();

  return (
    <nav className="fixed top-0 w-full z-50 bg-white dark:bg-gray-900 shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="font-bold text-xl dark:text-white">Aryan</h1>

        <div className="flex items-center gap-6">
          <a href="#projects" className="dark:text-gray-300">Projects</a>
          <a href="#contact" className="dark:text-gray-300">Contact</a>

          <a
            href="/Aryan_resume_(Dec_27_2025).pdf"
            download
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Download Resume
          </a>

          <button
            onClick={() => setDark(!dark)}
            className="text-xl"
          >
            {dark ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
