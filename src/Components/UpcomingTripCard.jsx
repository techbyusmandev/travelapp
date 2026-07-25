import { useTripContext } from "../Context/TripsContext";
import countries from "i18n-iso-countries";
import en from "i18n-iso-countries/langs/en.json";
import { Link } from "react-router-dom";
import { getEmoji } from "../Utils/getEmoji";
export default function UpcomingTripCard() {
  const { trips } = useTripContext();
  console.log(trips);
  const today = new Date();
  const upcomingTrips = trips
    .filter((trip) => new Date(trip.startDate) > today)
    .sort((a, b) => new Date(b.startDate) - new Date(a.startDate));

  if (upcomingTrips.length === 0) {
    return <div>No Upcoming Trips</div>;
  }

  const upcomingTrip = upcomingTrips[0];
  const startDate = new Date(upcomingTrip.startDate);
  const daysRemaining = Math.ceil((startDate - today) / (1000 * 60 * 60 * 24));

  const emoji = getEmoji(upcomingTrip);
  return (
    <div className="relative rounded-2xl border-none overflow-hidden font-secondary ">
      <img
        src={upcomingTrip.cover}
        alt=""
        className="w-full max-h-62.5 object-cover border-none"
      />

      {/* White overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-white via-white/60 to-transparent  border-none shadow-primary-s">
        <div className="p-4 flex flex-col gap-4 items-start  h-full">
          <p className="text-gray-500">Next Trip</p>
          <h3 className="text-2xl font-bold">
            {upcomingTrip.city}, {upcomingTrip.country} {emoji}
          </h3>
          <p className="text-gray-500">{daysRemaining} Days left</p>
          <Link to={`/mytrips/${upcomingTrip.id}`} className="cursor-pointer">
            <button className="bg-primary p-4 text-white rounded-[16px] cursor-pointer">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
