import { useState } from "react";
import { useTripContext } from "../Context/TripsContext";

export default function SearchFuntionality() {
  const [searchQuery, setSearchQuery] = useState("");
  const { dispatch } = useTripContext();
  console.log(searchQuery);
  return (
    <div>
      <div>
        <label htmlFor="search"></label>
        <input
          className="shadow-primary-s p-4 min-w-125 rounded-[16px] focus:outline-secondary"
          placeholder="search trips..."
          type="text"
          name="search"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            dispatch({ type: "setQuery", payload: e.target.value });
          }}
        />
      </div>
    </div>
  );
}
