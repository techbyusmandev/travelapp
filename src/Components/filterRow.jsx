import { useTripContext } from "../Context/TripsContext";


const continents = [
  "All",
  "Asia",
  "Africa",
  "South America",
  "North America",
  "Europe",
  "Australia",
  "Antarctica",
];

export default function FilterRow() {
  const { filterbyTags, dispatch } = useTripContext()
  console.log(filterbyTags)

  return (
    <div className="flex gap-4 font-secondary flex-wrap">
      {continents.map((continent) => (
        <button
          key={continent}
          onClick={() =>
            dispatch({
              type: "filtertags",
              payload: continent,
            })
          }
          className={`p-2 rounded-[10px] transition cursor-pointer ${
            filterbyTags === continent
              ? "bg-primary text-white"
              : "bg-gray-200 text-secondary"
          }`}
        >
          {continent}
        </button>
      ))}
    </div>
  );
}
