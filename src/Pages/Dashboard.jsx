import { Building2, CalendarDays, Globe, Plane } from "lucide-react";
import Heading from "../Components/Heading";
import TripViewCard from "../Components/TripViewCard";
import UpcomingTripCard from "../Components/UpcomingTripCard";
import RecentCardContainer from "../Components/RecentCardContainer";
import { getStatistic } from "../Utils/getTripStatistic";
import { useTripContext } from "../Context/TripsContext";

export default function Dashboard() {
  const { trips } = useTripContext();
  const { numCountries, numbTrips, numbCity } = getStatistic(trips);
  const totalDays = trips.reduce((acc, trip) => acc + trip.days, 0);
  return (
    <div className="flex flex-col gap-4 pb-4">
      <div>
        <p className="text-secondary font-secondary text-2xl font-medium">
          Welcome Back,
        </p>
        <div className="flex gap-3 items-center">
          <Heading text="Mohammad" />
          <span className="text-2xl">👋</span>
        </div>
        <p className="text-secondary font-secondary text-[18px] font-medium">
          let's continue your journey
        </p>
      </div>
      <div className="grid grid-cols-4 gap-4">
        <TripViewCard
          icon={<Plane size={30} className="text-primary" />}
          type="Trips"
          typeval={numbTrips}
        />
        <TripViewCard
          icon={<Globe size={30} className="text-green-300" />}
          type="Countries"
          typeval={numCountries}
        />
        <TripViewCard
          icon={<Building2 size={30} className="text-pink-300" />}
          type="Cities"
          typeval={numbCity}
        />
        <TripViewCard
          icon={<CalendarDays size={30} className="text-yellow-300" />}
          type="Days Traveled"
          typeval={totalDays}
        />
      </div>
      <UpcomingTripCard />
      <RecentCardContainer />
    </div>
  );
}
