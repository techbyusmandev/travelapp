import { getFilterStatus } from "./getStatus";
export function getFilteredMapArr(searchTrips, filterQuery) {
  const FilteredTrips = searchTrips.filter((trip) => {
    const status = getFilterStatus(trip.startDate, trip.endDate);
    console.log({
      city: trip.city,
      status,
      filterQuery,
    });

    if (filterQuery === "all") return true;

    return status === filterQuery;
  });

  return FilteredTrips;
}
