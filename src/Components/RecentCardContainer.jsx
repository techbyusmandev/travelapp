import { useTripContext } from "../Context/TripsContext";
import RecentTripCard from "./RecentTripCard";
import { Link } from "react-router-dom";

export default function RecentCardContainer() {
  const today = new Date();
  const { trips } = useTripContext();
  const recentTrips = trips.filter((trip) => new Date(trip.endDate) < today);
  console.log(recentTrips);
  return (
    <>
      <div className="text-2xl font-bold flex justify-between">
        <p>Recent Trips</p>
        <p className="text-primary font-normal text-[1rem]">
          <Link className="font-semibold" to="/mytrips">
            View All
          </Link>
        </p>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {trips.map((trip) => (
          <RecentTripCard key={trip.id} trip={trip} />
        ))}
      </div>
    </>
  );
}
