import React, { useEffect, useState } from "react";
import { useTripContext } from "../../Context/TripsContext";

export default function AllPhotos() {
  const [allPhotos, setPhotos] = useState([]);
  const { trips } = useTripContext();
  useEffect(() => {
    const photos = trips.map((trip) => [...(trip.photos || [])]).flat();
    const places = trips.map((trip) => [...(trip.places || [])]).flat();
    const journals = trips.map((trip) => [...(trip.journals || [])]).flat();
    const hotels = trips.map((trip) => [...(trip.hotels || [])]).flat();
    const mergedImages = [...photos, ...places, ...journals, ...hotels];
    if (mergedImages) setPhotos(mergedImages);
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
