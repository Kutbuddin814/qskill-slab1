import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-blue-600 mb-4">
          QSkill Frontend Internship
        </h1>

        <p className="text-xl text-gray-600 mb-8">
          React • Tailwind • RapidAPI • React Router
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/translator"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Translator App
          </Link>

          <Link
            to="/generator"
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            String Generator
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;