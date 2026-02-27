import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 px-6 py-24">
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto space-y-16"
      >

        {/* ================= ABOUT SECTION ================= */}
        <div className="bg-white dark:bg-gray-900 p-10 rounded-2xl shadow-xl">
          <h1 className="text-4xl font-bold mb-6 text-blue-600">
            About Me
          </h1>

          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            Detail-oriented and user-focused B.Tech student specializing in 
            Artificial Intelligence & Machine Learning with a strong interest 
            in UI/UX design and product development.
            <br /><br />
            Experienced in designing and developing AI-powered web applications 
            with intuitive interfaces and structured user flows. Skilled in 
            translating complex technical systems into clean, user-friendly 
            digital experiences.
          </p>
        </div>

        {/* ================= EDUCATION SECTION ================= */}
        <div className="bg-white dark:bg-gray-900 p-10 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold mb-10 text-purple-600">
            Education 🎓
          </h2>

          <div className="space-y-10">

            {/* BTECH */}
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-semibold">
                Bachelor of Technology in Artificial Intelligence & Machine Learning
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Vidya Academy of Science and Technology, Thrissur, Kerala
              </p>
              <p className="text-sm text-gray-500">
                University: APJ Abdul Kalam Technological University (KTU)
              </p>
              <p className="text-sm text-gray-500">
                Graduation Year: 2026 | CGPA: 6.7
              </p>
            </div>

            {/* HIGHER SECONDARY */}
            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-xl font-semibold">
                Higher Secondary Education (Bio-Science)
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                St. Antony's HSS, Pudukad, Kerala
              </p>
              <p className="text-sm text-gray-500">
                Board: Kerala HSE
              </p>
              <p className="text-sm text-gray-500">
                Graduation Year: 2022 | CGPA: 9.2
              </p>
            </div>

            {/* SECONDARY */}
            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-xl font-semibold">
                Secondary Education
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                St. Mary’s HS, Chengaloor, Kerala
              </p>
              <p className="text-sm text-gray-500">
                Board: Kerala State Board
              </p>
              <p className="text-sm text-gray-500">
                Graduation Year: 2020 | CGPA: 9.0
              </p>
            </div>

          </div>
        </div>

        {/* ================= SKILLS SECTION ================= */}
        <div className="bg-white dark:bg-gray-900 p-10 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold mb-8 text-green-600">
            Technical Skills 💻
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "Python",
              "Machine Learning",
              "Deep Learning",
              "Computer Vision",
              "Natural Language Processing",
              "Flask",
              "Flutter",
              "Streamlit",
              "React",
              "Tailwind CSS",
              "Scikit-learn",
              "Pandas",
              "Matplotlib",
              "Adobe Photoshop",
              "Adobe Illustrator",
            ].map((skill) => (
              <div
                key={skill}
                className="bg-green-100 dark:bg-green-800 px-4 py-2 rounded-lg text-center font-medium hover:scale-105 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

      </motion.div>
    </div>
  );
}