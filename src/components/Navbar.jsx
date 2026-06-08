import { Menu, Search, X } from "lucide-react";
import { useContext, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";
import axios from "axios";

const Navbar = ({ setArticles }) => {
  const links = [
    "Business",
    "Entertainment",
    "General",
    "Health",
    "Science",
    "Sports",
    "Technology",
  ];

  const { theme, setTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      localStorage.setItem("theme", "light");
    }
  };

  const handleSearch = async (e) => {
    const search = e.target.value;
    try {
      const res = await axios.get(
        `https://newsapi.org/v2/top-headlines?q=${search}&apiKey=${import.meta.env.VITE_API_KEY}`,
      );
      setArticles(res.data.articles);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="fixed w-full bg-white dark:bg-blue-900 z-10 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* logo */}
        <Link to={"/"}>
          <div className="mr-2 md:text-2xl text-lg font-bold text-blue-600 dark:text-gray-100 cursor-pointer">
            NewsApp
          </div>
        </Link>

        {/* desktop links */}
        <div className="hidden md:flex space-x-6">
          {links.map((link) => (
            <Link
              to={`/${link.toLowerCase()}`}
              className="text-gray-700 dark:text-gray-200 dark:hover:text-white hover:text-blue-600 transition cursor-pointer"
              key={link}
            >
              {link}
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4">
          <div className="relative bg-gray-200 p-2 rounded-lg">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="text"
              onChange={handleSearch}
              placeholder="Search news..."
              className="md:pl-10 pl-7 w-26 md:w-64 outline-none focus:outline-none placeholder:text-xs placeholder:md:text-base"
            />
          </div>
          <button
            onClick={toggleTheme}
            className="bg-gray-200 dark:bg-blue-500 dark:text-gray-200 px-3 py-2 rounded-lg cursor-pointer"
          >
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>

          {/* mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden dark:text-gray-200"
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>
      {/* mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4">
          {links.map((link) => (
            <Link
              key={link}
              to={`/${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block py-2 text-gray-700 dark:text-gray-200 dark:hover:text-white hover:text-blue-600 transition"
            >
              {link}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;
