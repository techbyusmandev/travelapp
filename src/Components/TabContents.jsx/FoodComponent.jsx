import { MapPin, Pencil, Pizza, PlusIcon, X } from "lucide-react";
import { useTripId } from "../../Hooks/useTripId";
import ComponentError from "../ComponentError";
import FoodForm from "../../Forms/FoodForm";
import { useTripContext } from "../../Context/TripsContext";
import Modal from "../Modal";
import StarRating from "../StarRating";
export default function FoodComponent() {
  const trip = useTripId();
  const { isModalOpen, currentTab, dispatch } = useTripContext();
  return (
    <>
      {(!trip.Foods || !trip.Foods?.length) && (
        <ComponentError
          buttontext="addFood"
          text="No Food item added yet. Add food items to keep your trip organized"
          title="Food"
          icon={<Pizza />}
          onClick={() =>
            dispatch({
              type: "setModal",
              payload: { isTrue: true, isEditing: null },
            })
          }
        />
      )}
      {isModalOpen && currentTab === "Foods" && (
        <Modal>
          <FoodForm />
        </Modal>
      )}
      {trip.Foods?.length > 0 && (
        <div className="rounded-lg  grid grid-cols-3 p-3 ">
          {trip.Foods.map((food) => {
            return (
              <div className="flex flex-col gap-2 border border-gray-200 rounded-lg ">
                <img src={food.photo} alt={food.food} />
                <div className="p-4 rounded-lg flex flex-col gap-2">
                  <h3 className="font-semibold text-heading text-[1.2rem]">
                    {food.food}
                  </h3>
                  <div className="flex justify-between items-center gap-2">
                    <StarRating ratingCount={food.starRating} color="yellow" />
                    <p className="text-primary font-bold text-[1.2rem]">
                      ${food.price}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="inline" />
                    <span>
                      {food.place}, {food.city}, {food.country}
                    </span>
                  </div>
                  <div>
                    <p className="text-secondary p-2">{food.description}</p>
                  </div>
                  <div className="flex justify-end gap-2 mt-4">
                    <Pencil
                      onClick={() =>
                        dispatch({
                          type: "setModal",
                          payload: {
                            isTrue: true,
                            isEditing: food,
                          },
                        })
                      }
                      className="text-primary"
                    />
                    <X
                      onClick={() =>
                        dispatch({
                          type: "deleteFood",
                          payload: { id: trip.id, food: food },
                        })
                      }
                      className="text-primary"
                    />
                  </div>
                </div>
              </div>
            );
          })}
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
      )}
    </>
  );
}
