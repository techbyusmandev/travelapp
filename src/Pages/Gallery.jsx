import { useEffect } from "react";
import FeatureTab from "../Components/FeatureTab";
import Heading from "../Components/Heading";
import Photos from "../Components/MapComponents.jsx/Photos";
import { useTripContext } from "../Context/TripsContext";

const Tabs = ["All", "Places", "Hotels", "Journal", "Foods"];

export default function Maps() {
  const { dispatch, currentTab, trips } = useTripContext();
  const photos = trips.map((trip) => [...(trip.photos || [])]).flat();
  const places = trips.map((trip) => [...(trip.places || [])]).flat();
  const journals = trips.map((trip) => [...(trip.journals || [])]).flat();
  const hotels = trips.map((trip) => [...(trip.hotels || [])]).flat();
  const foods = trips.map((trip) => [...(trip.Foods || [])]).flat();

  const mergedImages = [...photos, ...places, ...journals, ...hotels];

  useEffect(() => {
    dispatch({ type: "updateCurrentTab", payload: "All" });
  }, [dispatch]);

  return (
    <div>
      <Heading text="Maps" />
      <p className="text-secondary">All memories Captured</p>
      <div className="p-7">
        <FeatureTab Tabs={Tabs} />
      </div>
      {currentTab === "All" && <Photos photos={mergedImages} />}
      {currentTab === "Places" && <Photos photos={places} />}
      {currentTab === "Hotels" && <Photos photos={hotels} />}
      {currentTab === "Journal" && <Photos photos={journals} />}
      {currentTab === "Foods" && <Photos photos={foods} />}
    </div>
  );
}
