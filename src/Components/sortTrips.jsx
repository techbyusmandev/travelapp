import { useState } from "react";
import { useTripContext } from "../Context/TripsContext";

export default function SortTrips() {
  const { sortQuery, dispatch } = useTripContext();
  const [sortQ, setsortQuery] = useState(sortQuery);

  return (
    <div>
      <select
        className="p-2 shadow-primary-s "
        value={sortQ}
        onChange={(e) => {
          setsortQuery(e.target.value);
          dispatch({ type: "sorttrip", payload: e.target.value });
        }}
      >
        <option value="">Default Sort</option>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="highbudget">High Bugdet</option>
        <option value="lowbudget">low Bugdet</option>
        <option value="destination">Destination A-Z</option>
        <option value="hrating">Hight Rating</option>
        <option value="lowrating">Low Rating</option>
      </select>
    </div>
  );
}
