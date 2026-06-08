import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold">
        404
      </h1>

      <p className="my-4">
        Page not found
      </p>

      <Link
        to="/"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Back Home
      </Link>
    </div>
  );
}

export default NotFound;