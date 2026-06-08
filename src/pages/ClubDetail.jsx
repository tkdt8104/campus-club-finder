import { useParams } from "react-router-dom";
import { clubs } from "../data/clubs";
import { useState } from "react";

function ClubDetail() {
  const { clubId } = useParams();

  const club = clubs.find(
    (c) => c.id === clubId
  );

  const [joined, setJoined] =
    useState(
      JSON.parse(
        localStorage.getItem(
          "joinedClubs"
        )
      )?.includes(clubId)
    );

  const joinClub = () => {
    const joinedClubs =
      JSON.parse(
        localStorage.getItem(
          "joinedClubs"
        )
      ) || [];

    joinedClubs.push(clubId);

    localStorage.setItem(
      "joinedClubs",
      JSON.stringify(joinedClubs)
    );

    setJoined(true);
  };

  return (
    <div className="container mx-auto p-4">
      <img
        src={club.image}
        alt={club.name}
        className="w-full rounded-lg mb-6"
      />

      <h1 className="text-4xl font-bold mb-4">
        {club.name}
      </h1>

      <p>{club.description}</p>

      <h2 className="font-bold mt-6 mb-3">
        Upcoming Events
      </h2>

      <ul>
        {club.events.map((event) => (
          <li key={event.name}>
            {event.name} - {event.date}
          </li>
        ))}
      </ul>

      {!joined ? (
        <button
          onClick={joinClub}
          className="mt-6 bg-green-600 text-white px-5 py-2 rounded"
        >
          Join Club
        </button>
      ) : (
        <p className="text-green-600 mt-6 font-bold">
          You have joined this club!
        </p>
      )}
    </div>
  );
}

export default ClubDetail;