import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="fixed w-full flex justify-between items-center p-5 bg-white/30 dark:bg-black/30 backdrop-blur-md shadow-md z-50">
      <h1 className="text-xl font-bold">Saanu Raj</h1>

      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-blue-500 transition">Home</Link>
        <Link to="/about" className="hover:text-blue-500 transition">About</Link>
        <Link to="/projects" className="hover:text-blue-500 transition">Projects</Link>
        <Link to="/contact" className="hover:text-blue-500 transition">Contact</Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}