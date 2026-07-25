import React, { useEffect, useState } from "react";
import { useTripContext } from "../../Context/TripsContext";

export default function PlacesPhotos() {
  const [allPhotos, setPhotos] = useState([]);
  const { trips } = useTripContext();
  useEffect(() => {
    const places = trips.map((trip) => [...(trip.places || [])]).flat();
    if (places) setPhotos(places);
  }, [trips]);

  return (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
      {allPhotos?.map((photo, i) => (
        <img
          key={i}
          src={photo.photo}
          className="mb-4 w-full rounded-xl break-inside-avoid"
          alt=""
        />
      ))}
    </div>
  );
}
