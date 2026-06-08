import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="text-center py-20 px-4">
      <img
        src=".images/hero.jpg"
        alt="Students"
        className="mx-auto rounded-lg mb-6"
      />

      <h1 className="text-5xl font-bold mb-4">
        Discover Student Clubs
      </h1>

      <p className="text-gray-600 mb-8">
        Find communities that match your
        interests and get involved.
      </p>

      <Link
        to="/clubs"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Explore Clubs
      </Link>
    </div>
  );
}

export default Home;