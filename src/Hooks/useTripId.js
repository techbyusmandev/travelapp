import { useParams } from "react-router-dom";
import { useTripContext } from "../Context/TripsContext";

export function useTripId() {
  const { id } = useParams();
  const { trips } = useTripContext();
  const trip = trips.find((trip) => trip.id === id);
  return trip;
}
