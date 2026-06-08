import { Link } from "react-router-dom";

function ClubCard({ club, view }) {
  return (
    <div
      className={`border rounded-lg shadow overflow-hidden
      ${
        view === "list"
          ? "flex"
          : ""
      }`}
    >
      <img
        src={club.image}
        alt={club.name}
        className="w-full md:w-60 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">
          {club.name}
        </h2>

        <p className="my-3">
          {club.shortDescription}
        </p>

        <Link
          to={`/clubs/${club.id}`}
          className="text-blue-600"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ClubCard;