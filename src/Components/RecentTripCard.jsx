import { Link } from "react-router-dom";
import StarRating from "./StarRating";
export default function RecentTripCard({ trip }) {
  const startMonth = new Date(trip.startDate).toLocaleString("en-US", {
    month: "long",
  });
  const startDate = new Date(trip.startDate).getDate();
  const endDate = new Date(trip.endDate).getDate();

  const endMonth = new Date(trip.endDate).toLocaleString("en-US", {
    month: "long",
  });
  const endYear = new Date(trip.endDate).getFullYear();
  return (
    <Link to={`/mytrips/${trip.id}`}>
      <div className="shadow-primary-s rounded-[16px] font-secondary flex flex-col gap-2 pb-4">
        <img className="rounded-[16px]" src={trip.cover} />
        <div className="pl-3 pr-3 flex flex-col gap-2">
          <h3 className="text-heading font-bold">{trip.country}</h3>
          <p className="text-heading font-normal">{trip.city}</p>
          <p className="text-[0.9rem] text-gray-500">
            {startMonth} {startDate} -{endMonth} {endDate},{endYear}
          </p>
          <StarRating color="yellow" size={25} ratingCount={trip.rating} />
        </div>
      </div>
    </Link>
  );
}
