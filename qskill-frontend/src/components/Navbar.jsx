import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          QSkill App
        </h1>

        <div className="flex gap-6">
          <Link
            to="/"
            className={`font-medium ${
              location.pathname === "/"
                ? "text-blue-600"
                : "text-gray-600"
            }`}
          >
            Home
          </Link>

          <Link
            to="/translator"
            className={`font-medium ${
              location.pathname === "/translator"
                ? "text-blue-600"
                : "text-gray-600"
            }`}
          >
            Translator
          </Link>

          <Link
            to="/generator"
            className={`font-medium ${
              location.pathname === "/generator"
                ? "text-blue-600"
                : "text-gray-600"
            }`}
          >
            Generator
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;