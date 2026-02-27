import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  return (
    <div className="min-h-screen px-6 py-20 bg-gray-100 dark:bg-gray-950">

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-center mb-16"
      >
        My Projects 🚀
      </motion.h1>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {/* ================== PROJECT 1 ================== */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 transition duration-300"
        >
          <h2 className="text-2xl font-bold mb-4 text-blue-600">
            NutriFit – AI Food Recognition & Nutrition Analysis
          </h2>

          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Built a web application that identifies food from images and
            analyzes nutritional content using the USDA API.
            Implemented harmful ingredient detection using OCR and OpenFoodFacts API.
            Integrated fitness tracking using Machine Learning models
            such as Random Forest and Linear Regression.
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {["Python", "BLIP", "NLP", "USDA API", "OpenFoodFacts", "Random Forest", "Linear Regression", "Streamlit"].map((tech) => (
              <span key={tech} className="px-3 py-1 bg-blue-100 dark:bg-blue-800 text-sm rounded-full">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-4">
            <a href="#" className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:scale-105 transition">
              <FaGithub /> GitHub
            </a>

            <a href="#" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:scale-105 transition">
              <FaExternalLinkAlt /> Live Demo
            </a>
          </div>
        </motion.div>


        {/* ================== PROJECT 2 ================== */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 transition duration-300"
        >
          <h2 className="text-2xl font-bold mb-4 text-purple-600">
            AI PrediCare – Disease Prediction System
          </h2>

          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Developed a web application that predicts diseases based on
            user health data using Machine Learning models like
            Logistic Regression and Random Forest.
            Built with Flask, Scikit-learn, and Pandas for backend processing.
            Designed frontend using HTML, CSS, and JavaScript.
            Integrated data visualization using Matplotlib and Seaborn
            for performance and model accuracy insights.
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {["Python", "Flask", "Scikit-learn", "Pandas", "Logistic Regression", "Random Forest", "Matplotlib", "Seaborn"].map((tech) => (
              <span key={tech} className="px-3 py-1 bg-purple-100 dark:bg-purple-800 text-sm rounded-full">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-4">
            <a href="#" className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:scale-105 transition">
              <FaGithub /> GitHub
            </a>

            <a href="#" className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:scale-105 transition">
              <FaExternalLinkAlt /> Live Demo
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}