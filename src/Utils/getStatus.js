export function getFilterStatus(start, end) {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const today = new Date();

  if (today < startDate) return "Upcoming";
  if (today >= startDate && today <= endDate) return "Ongoing";
  return "Completed";
}

export function getSorted(
  sortQuery,
  filterQuery,
  searchQuery,
  trips,
  filterbyTags,
) {
  //search trip
  const searchTrips = trips.filter((trip) => {
    return (
      searchQuery.trim() === "" ||
      trip.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.country.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  //filter
  const FilteredTrips = searchTrips.filter((trip) => {
    const status = getFilterStatus(trip.startDate, trip.endDate);
    if (filterQuery === "All Status") return true;

    return status === filterQuery;
  });

  //filter tags
  const filteredTags = FilteredTrips.filter((trip) => {
    if (filterbyTags === "All") return FilteredTrips;

    return filterbyTags === trip.Continent;
  });

  if (sortQuery.trim() === "") return filteredTags;

  if (sortQuery === "lowbudget") {
    return filteredTags.slice().sort((a, b) => a.budget - b.budget);
  }

  if (sortQuery === "highbudget") {
    return filteredTags.slice().sort((a, b) => b.budget - a.budget);
  }

  if (sortQuery === "destination") {
    return filteredTags
      .slice()
      .sort((a, b) => a.destination.localeCompare(b.destination));
  }

  if (sortQuery === "hrating") {
    return filteredTags.slice().sort((a, b) => b.rating - a.rating);
  }

  if (sortQuery === "lowrating") {
    return filteredTags.slice().sort((a, b) => a.rating - b.rating);
  }

  if (sortQuery === "newest") {
    return filteredTags.toSorted(
      (a, b) => new Date(b.startDate) - new Date(a.startDate),
    );
  }
  if (sortQuery === "oldest") {
    return filteredTags.toSorted(
      (a, b) => new Date(a.startDate) - new Date(b.startDate),
    );
  }
}
