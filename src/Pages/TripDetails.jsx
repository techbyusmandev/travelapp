import { useParams } from "react-router-dom";
import Heading from "../Components/Heading";
import { useTripContext } from "../Context/TripsContext";
import { getEmoji } from "../Utils/getEmoji";
import { getStartDates } from "../Utils/getStartDates";
import FeatureTab from "../Components/FeatureTab";
import Overview from "../Components/TabContents.jsx/Overview";
import PlacesTabContent from "../Components/TabContents.jsx/PlacesTabContent";
import PhotosComponent from "../Components/TabContents.jsx/PhotosComponent";
import ExpenseComponent from "../Components/TabContents.jsx/ExpenseComponent";
import JournalComponent from "../Components/TabContents.jsx/JournalComponent";
import HotelComponent from "../Components/TabContents.jsx/HotelComponent";
import FoodComponent from "../Components/TabContents.jsx/FoodComponent";
import Modal from "../Components/Modal";
import AddTripForm from "../Forms/addTripForm";
import { useEffect } from "react";

const Tabs = [
  "Overview",
  "Places",
  "Photos",
  "Expenses",
  "Journal",
  "Hotels",
  "Foods",
];
export default function TripDetails() {
  const { id } = useParams();
  const { trips, currentTab, isModalOpen, dispatch } = useTripContext();
  const trip = trips.find((trip) => trip.id === id);
  const { startMonth, startDate, endMonth, endDate, endYear } =
    getStartDates(trip);
  const emoji = getEmoji(trip);

  useEffect(() => {
    dispatch({ type: "updateCurrentTab", payload: "Overview" });
  }, [dispatch]);

  return (
    <>
      <div className="flex justify-between">
        <div>
          <div className="flex gap-2 items-center">
            <Heading text={`Trip to ${trip.destination}`} />
            <span className="text-3xl">{emoji}</span>
          </div>
          <p className="font-secondary mt-1 text-secondary">
            {startMonth} {startDate} - {endMonth} {endDate}, {endYear}
          </p>
        </div>
        <div>
          <button
            onClick={() =>
              dispatch({
                type: "setModal",
                payload: { isTrue: true, isEditing: trip },
              })
            }
            className="bg-primary p-4 text-white font-medium rounded-lg shadow-primary-s"
          >
            Edit Overview
          </button>
        </div>
      </div>
      <div>
        <img
          className="rounded-xl max-h-80 object-cover w-full mt-4"
          src={trip.cover}
          alt={trip.city}
        />
      </div>
      <div className="p-2">
        <FeatureTab Tabs={Tabs} />
      </div>
      <div className="p-4">
        {currentTab === "Overview" && <Overview />}
        {currentTab === "Places" && <PlacesTabContent />}
        {currentTab === "Photos" && <PhotosComponent />}
        {currentTab === "Expenses" && <ExpenseComponent />}
        {currentTab === "Journal" && <JournalComponent />}
        {currentTab === "Hotels" && <HotelComponent />}
        {currentTab === "Foods" && <FoodComponent />}
      </div>
      {isModalOpen && currentTab === "Overview" && (
        <Modal>
          <AddTripForm />
        </Modal>
      )}
    </>
  );
}
