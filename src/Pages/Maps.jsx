import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import Heading from "../Components/Heading";
import { useTripContext } from "../Context/TripsContext";
import { getCoordinates } from "../Services/getCityCordinates";
import { getFilteredMapArr } from "../Utils/getFilteredMap";
import RecentCardContainer from "../Components/RecentCardContainer";

const status = ["all", "Upcoming", "Ongoing", "Completed"];

export default function Maps() {
  const { trips, filterMapStatus, dispatch } = useTripContext();
  const [filterTrips, setFilterTrips] = useState([]);
  const arr = getFilteredMapArr(filterTrips, filterMapStatus);
  console.log(filterMapStatus);
  console.log(arr);
  useEffect(() => {
    async function setPosition() {
      const tripsWithPosition = await Promise.all(
        trips.map(async (trip) => {
          const position = await getCoordinates(trip.city);

          return {
            ...trip,
            position,
          };
        }),
      );

      setFilterTrips(tripsWithPosition);
    }

    setPosition();
  }, [trips]);
  return (
    <div>
      <Heading text="Maps" />
      <div className="flex gap-2 mt-4">
        {status.map((b) => (
          <div
            className={`border cursor-pointer border-gray-200 rounded-lg p-4 ${b === filterMapStatus ? "bg-primary text-white" : ""}`}
            onClick={() => dispatch({ type: "setMapFilter", payload: b })}
          >
            {b}
          </div>
        ))}
      </div>
      <div className="w-full min-h-150  mt-7">
        <MapContainer
          className=" w-full min-h-150 rounded-lg"
          center={[20, 0]}
          zoom={1}
          scrollWheelZoom={true}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            attribution="&copy; OpenStreetMap contributors &copy; CARTO"
          />
          {arr?.map((trip, i) => (
            <Marker
              key={i}
              position={[trip?.position?.lat, trip.position?.lng]}
            >
              <Popup>{trip.city}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
      <div className="mt-8">
        <RecentCardContainer />
      </div>
    </div>
  );
}
