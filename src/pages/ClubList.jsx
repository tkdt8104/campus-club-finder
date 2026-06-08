import { useState } from "react";
import { clubs } from "../data/clubs";
import ClubCard from "../components/ClubCard";

function ClubList() {
  const [sortOrder, setSortOrder] =
    useState("asc");

  const [view, setView] =
    useState("grid");

  const sorted = [...clubs].sort((a, b) =>
    sortOrder === "asc"
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );

  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-wrap gap-4 justify-between mb-6">
        <select
          className="border p-2 rounded"
          onChange={(e) =>
            setSortOrder(e.target.value)
          }
        >
          <option value="asc">
            Name A-Z
          </option>

          <option value="desc">
            Name Z-A
          </option>
        </select>

        <div className="space-x-2 bg-blue-500 hover:bg-blue-600">
          <button
            onClick={() =>
              setView("grid")
            }
          >
            Grid
          </button>

          <button
            onClick={() =>
              setView("list")
            }
          >
            List
          </button>
        </div>
      </div>

      <div
        className={
          view === "grid"
            ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "flex flex-col gap-6"
        }
      >
        {sorted.map((club) => (
          <ClubCard
            key={club.id}
            club={club}
            view={view}
          />
        ))}
      </div>
    </div>
  );
}

export default ClubList;