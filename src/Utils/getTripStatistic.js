export function getStatistic(trips) {
  const numbTrips = trips.length;
  const numCountries = trips.map((trip) => {
    const country = trip.country;
    return trip.country !== country;
  })?.length;
  console.log(numCountries);
  const numbCity = trips.map((trip) => {
    const city = trip.city;
    return city !== trip.city;
  })?.length;
  return { numbTrips, numCountries, numbCity };
}

export function getTripDuration(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const diff = end - start; // milliseconds

  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getStatsforTripYear(trips) {
  return trips.reduce((acc, trip) => {
    const year = new Date(trip.startDate).getFullYear();

    const existingYear = acc.find((item) => item.Year === year);

    if (existingYear) {
      existingYear.trip += 1;
    } else {
      acc.push({
        Year: year,
        trip: 1,
      });
    }

    return acc;
  }, []);
}

export function getTripsByContinent(trips) {
  return trips.reduce((acc, trip) => {
    const continent = trip.Continent;

    const existing = acc.find((item) => item.continent === continent);

    if (existing) {
      existing.value++;
    } else {
      acc.push({
        continent,
        value: 1,
      });
    }

    return acc;
  }, []);
}

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function getBudgetPerMonth(trips) {
  const result = months.map((month) => ({
    month,
    budget: 0,
  }));

  trips.forEach((trip) => {
    const month = new Date(trip.startDate).getMonth();

    result[month].budget += Number(trip.budget);
  });

  return result;
}

export function getTopDestinations(trips) {
  const data = trips.reduce((acc, trip) => {
    const destination = trip.destination;
    const existing = acc.find((des) => des.destination === destination);

    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ destination, value: 1 });
    }

    return acc;
  }, []);

  return data;
}
