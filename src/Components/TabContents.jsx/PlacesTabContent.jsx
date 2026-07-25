import React from "react";
import { useTripId } from "../../Hooks/useTripId";
import ComponentError from "../ComponentError";
import { Edit, Landmark, PlusIcon, X } from "lucide-react";
import PlacesUploadForm from "../../Forms/PlacesUploadForm";
import Heading from "../Heading";
import Modal from "../Modal";
import { useTripContext } from "../../Context/TripsContext";
export default function PlacesTabContent() {
  const trip = useTripId();
  const { isModalOpen, dispatch, currentTab } = useTripContext();
  console.log(trip);
  console.log(isModalOpen);
  console.log(trip.places);

  return (
    <>
      <div className="bg-white">
        <div className="pt-4">
          <Heading text="Places You have Visited" />
          {(!trip.places || !trip.places.length) && (
            <ComponentError
              buttontext="addPlaces"
              text="No Landmark added yet. Add food items to keep your trip organized"
              title="Places"
              icon={<Landmark />}
              onClick={() =>
                dispatch({
                  type: "setModal",
                  payload: { isTrue: true, isEditing: null },
                })
              }
            />
          )}
          <div className="flex flex-col gap-2 mt-4">
            {trip.places?.length > 0 &&
              trip.places.map((place) => {
                return (
                  <div className="flex justify-between rounded-lg border border-gray-200 text-gray-200 p-4">
                    <div className="flex gap-6">
                      <img
                        className="object-cover w-30 h-30 rounded-lg"
                        src={place?.photo}
                      />
                      <div>
                        <h3 className="font-medium text-heading text-[1.2rem]">
                          {place?.placeName}
                        </h3>
                        <p className="text-secondary">{place?.description}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Edit
                        onClick={() =>
                          dispatch({
                            type: "setModal",
                            payload: { isTrue: true, isEditing: place },
                          })
                        }
                        className="text-primary"
                      />
                      <X
                        className="text-primary"
                        onClick={() =>
                          dispatch({
                            type: "deletePlace",
                            payload: { id: trip.id, placeId: place?.id },
                          })
                        }
                      />
                    </div>
                  </div>
                );
              })}
          </div>
          {trip.places?.length > 0 && (
            <div
              onClick={() =>
                dispatch({
                  type: "setModal",
                  payload: { isTrue: true, editing: null },
                })
              }
              className="bg-background  cursor-pointer flex justify-center p-4 rounded-lg border border-gray-200"
            >
              <div className="flex justify-center">
                <PlusIcon className="text-primary" />
                <p>Add more Place</p>
              </div>
            </div>
          )}
          {isModalOpen && currentTab === "Places" && (
            <Modal>
              <PlacesUploadForm />
            </Modal>
          )}
        </div>
      </div>
    </>
  );
}
