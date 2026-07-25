import { Hotel, Pencil, PlusIcon, X } from "lucide-react";
import { useTripContext } from "../../Context/TripsContext";
import HotelForm from "../../Forms/HotelForm";
import { useTripId } from "../../Hooks/useTripId";
import ComponentError from "../ComponentError";
import Modal from "../Modal";
import StarRating from "../StarRating";
export default function HotelComponent() {
  const trip = useTripId();
  const { isModalOpen, currentTab, dispatch } = useTripContext();

  return (
    <>
      {(!trip.hotels || !trip.hotels.length) && (
        <ComponentError
          buttontext="addHotel"
          text="No hotels yet. Add hotels to keep your trip organized"
          title="Hotels"
          icon={<Hotel />}
          onClick={() =>
            dispatch({
              type: "setModal",
              payload: { isTrue: true, isEditing: null },
            })
          }
        />
      )}
      {isModalOpen && currentTab === "Hotels" && (
        <Modal>
          <HotelForm />
        </Modal>
      )}
      <div>
        {trip.hotels?.length > 0 && (
          <div className="">
            {trip.hotels.map((hotel) => (
              <div className="border place-items-center grid grid-cols-2    border-gray-200 p-4 rounded-lg">
                <div>
                  <img className="w-full" src={hotel.photo} />
                </div>
                <div>
                  <div className="text-heading text-3xl font-semibold">
                    {hotel.name}
                  </div>
                  <div>
                    <StarRating ratingCount={hotel.starRating} color="yellow" />
                  </div>
                  <div className="flex justify-between gap-2 items-center mt-4">
                    <p className="font-semibold text-heading text-[1.2rem]">
                      CheckIn
                    </p>
                    :<p className="text-secondary">{hotel.checkIn}</p>
                  </div>
                  <div className="flex justify-between gap-2 items-center mt-4">
                    <p className="font-semibold text-heading text-[1.2rem]">
                      CheckOut
                    </p>
                    :<p className="text-secondary">{hotel.checkOut}</p>
                  </div>
                  <div className="mt-4 border border-gray-200 rounded-lg p-4">
                    <p className="font-semibold font-heading text-[1.2rem]">
                      Notes
                    </p>
                    <p className="font-secondary">{hotel.notes}</p>
                  </div>
                  <div className="flex justify-center gap-2 mt-4">
                    <Pencil
                      onClick={() =>
                        dispatch({
                          type: "setModal",
                          payload: {
                            isTrue: true,
                            isEditing: hotel,
                          },
                        })
                      }
                      className="text-primary"
                    />
                    <X
                      onClick={() =>
                        dispatch({
                          type: "deleteHotel",
                          payload: { id: trip.id, hotel: hotel },
                        })
                      }
                      className="text-primary"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {trip.expenses?.length > 0 && (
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
      </div>
    </>
  );
}
