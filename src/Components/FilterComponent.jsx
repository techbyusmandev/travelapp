import { useState } from "react";
import { useTripContext } from "../Context/TripsContext";

export default function FilterComponent() {
  const { filterQuery, dispatch } = useTripContext();
  const [filterquery, setFilterQuery] = useState(filterQuery);
  console.log(filterQuery);
  return (
    <div>
      <select
        className="p-2 shadow-primary-s"
        value={filterquery}
        onChange={(e) => {
          setFilterQuery(e.target.value);
          dispatch({ type: "filterByQuery", payload: e.target.value });
        }}
      >
        <option value="All Status">Filter</option>
        <option value="Upcoming">Upcoming</option>
        <option value="Ongoing">Ongoing</option>
        <option value="Completed">Completed</option>
      </select>
    </div>
  );
}
