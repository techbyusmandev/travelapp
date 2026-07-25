import FilterComponent from "../Components/FilterComponent";
import FilterRow from "../Components/filterRow";
import Heading from "../Components/Heading";
import RecentTripCard from "../Components/RecentTripCard";
import SearchFuntionality from "../Components/SearchFuntionality";
import SortTrips from "../Components/sortTrips";
import { useTripContext } from "../Context/TripsContext";
import { getSorted } from "../Utils/getStatus";

export default function MyTrips() {
  const { trips, searchQuery, filterQuery, sortQuery, filterbyTags } =
    useTripContext();

  const sortedTrips = getSorted(
    sortQuery,
    filterQuery,
    searchQuery,
    trips,
    filterbyTags,
  );
  console.log(sortedTrips);
  return (
    <div className="flex flex-col gap-4">
      <Heading text="MyTrips" />
      <p className="text-[18px] text-secondary font-secondary ">
        All your adventures in one place
      </p>
      <div className="flex justify-between items-center">
        <SearchFuntionality />
        <div className="flex gap-2">
          <FilterComponent />
          <SortTrips />
        </div>
      </div>
      <FilterRow />
      <div className="grid grid-cols-3 gap-4">
        {sortedTrips.map((trip) => (
          <RecentTripCard key={trip.id} trip={trip} />
        ))}
      </div>
    </div>
  );
}
