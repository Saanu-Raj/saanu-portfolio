import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black text-white">

      {/* Animated Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold">
          Hi, I'm <span className="text-yellow-300">Saanu Raj</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto">
          AI/ML Developer
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          
          {/* Resume Button */}
          <a
            href="/resume.pdf"
            download
            className="px-6 py-3 bg-white text-black font-semibold rounded-xl hover:scale-105 transition transform"
          >
            Download Resume
          </a>

          {/* LinkedIn */}
          <a
            href="www.linkedin.com/in/saanu-raj-026929371"
            target="_blank"
            className="px-6 py-3 bg-blue-700 rounded-xl hover:scale-105 transition flex items-center gap-2"
          >
            <FaLinkedin /> LinkedIn
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Saanu-Raj"
            target="_blank"
            className="px-6 py-3 bg-gray-800 rounded-xl hover:scale-105 transition flex items-center gap-2"
          >
            <FaGithub /> GitHub
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/hiii_saanu?igsh=cnVwY2w5ZThkYWli"
            target="_blank"
            className="px-6 py-3 bg-pink-600 rounded-xl hover:scale-105 transition flex items-center gap-2"
          >
            <FaInstagram /> Instagram
          </a>

        </div>
      </motion.div>

    </div>
  );
}