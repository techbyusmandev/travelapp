import React, { useEffect, useState } from "react";
import Heading from "../Components/Heading";
import toast from "react-hot-toast";
import { useTripContext } from "../Context/TripsContext";
import { useTripId } from "../Hooks/useTripId";
import { UploadCloud } from "lucide-react";
import { useForm } from "react-hook-form";
import Starsv1 from "../Components/StarRatingV1";

export default function HotelForm() {
  const trip = useTripId();
  const [image, setImage] = useState("");
  const { dispatch, editing } = useTripContext();
  const isEdit = Boolean(editing);
  const [rating, setRating] = useState(editing?.starRating || 0);
  const {
    register,
    reset,
    handleSubmit,
    formState: { isSubmitSuccessful, isSubmitting, errors },
  } = useForm({
    defaultValues: {
      name: isEdit ? editing.name : "",
      checkIn: isEdit ? editing.checkIn : "",
      checkOut: isEdit ? editing.checkOut : "",
      city: isEdit ? editing.cityName : "",
      totalprice: isEdit ? editing.price : "",
      notes: isEdit ? editing.notes : "",
    },
  });
  console.log(rating);
  const preview = image ? URL.createObjectURL(image) : editing?.photo;

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
      toast.success(`Hotel ${isEdit ? "Edited" : "Created"} Successfully`);
      dispatch({
        type: "setModal",
        payload: { isTrue: false, isEditing: null },
      });
    }
  }, [reset, isSubmitSuccessful, dispatch, isEdit]);

  return (
    <div className="p-8 bg-white rounded-lg  ">
      <Heading text="Add Hotel" />
      <form
        onSubmit={handleSubmit(async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 3000));
          console.log(data);
          const hotel = {
            id: isEdit ? editing.id : crypto.randomUUID(),
            photo: preview,
            name: data.name,
            checkIn: data.checkIn,
            checkOut: data.checkOut,
            cityName: data.city,
            price: data.totalprice,
            notes: data.notes,
            starRating: rating,
          };
          console.log(hotel);

          if (isEdit) {
            dispatch({ type: "editHotel", payload: { id: trip.id, hotel } });
          } else {
            dispatch({ type: "createHotel", payload: { id: trip.id, hotel } });
          }
        })}
        className="mt-4 flex flex-col gap-4"
      >
        <div>
          <label className="block font-medium">Name</label>
          <input
            {...register("name", { required: "hotel name date required" })}
            className="border border-gray-200 w-full mt-2 focus:outline-none focus:border-gray-400 p-4 rounded-lg"
            type="text"
            id="name"
            placeholder="hotel name"
          />
        </div>
        <div className="flex justify-between gap-4 items-center mt-4">
          <div className="w-full">
            <label className="block font-medium">City Name</label>
            <input
              {...register("city", { required: "city name required" })}
              className="border border-gray-200 w-full mt-2 focus:outline-none focus:border-gray-400 p-4 rounded-lg"
              type="text"
              id="name"
              placeholder="city Name"
            />
          </div>
          <div className="w-full">
            <label className="block font-medium">Total Price</label>
            <input
              {...register("totalprice")}
              className="border border-gray-200 w-full mt-2 focus:outline-none focus:border-gray-400 p-4 rounded-lg"
              type="number"
              id="totalprice"
              placeholder="Total Price"
            />
          </div>
        </div>
        <div className="flex justify-between gap-4 items-center mt-4">
          <div className="w-full">
            <label className="block font-medium">Check In</label>
            <input
              {...register("checkIn", { required: "checkIn date required" })}
              className="border border-gray-200 w-full mt-2 focus:outline-none focus:border-gray-400 p-4 rounded-lg"
              type="date"
              id="checkin"
              placeholder="check in"
            />
          </div>
          <div className="w-full">
            <label className="block font-medium">Check Out</label>
            <input
              {...register("checkOut", { required: "checkOut date required" })}
              className="border border-gray-200 w-full mt-2 focus:outline-none focus:border-gray-400 p-4 rounded-lg"
              type="date"
              id="checkout"
              placeholder="Check Out"
            />
          </div>
        </div>
        <div>
          <label className="block font-medium">Notes</label>
          <textarea
            {...register("notes", { required: "notes date required" })}
            rows={7}
            className="border w-full rounded-lg mt-2 border-gray-200 focus:outline-0 focus:border-gray-400 p-4"
          />
        </div>
        <div>
          <div className="border-2 border-dashed border-gray-300 rounded-2xl h-72 flex flex-col justify-center items-center">
            <UploadCloud className="text-primary mb-3" size={42} />

            <h4 className="font-medium text-lg">
              Upload a cover photo for your trip
            </h4>
            <p className="text-gray-500 text-sm mt-2">JPG, PNG up to 5MB</p>
            <input
              id="cover-image"
              type="file"
              accept="image/*"
              multiple
              className="hidden disabled:bg-gray-300"
              {...register("cover-image")}
              onChange={(e) => {
                const file = e.target.files[0];
                if (!file) return;
                setImage(file);
              }}
            />
            <label
              htmlFor="cover-image"
              className="mt-6 px-5 py-2 border rounded-xl text-primary border-primary cursor-pointer hover:bg-primary hover:text-white transition"
            >
              Choose Image
            </label>
          </div>
          <div className="mt-4">
            {preview && <img className="h-50 rounded-lg" src={preview} />}
          </div>
        </div>
        <div>
          <label className="block font-medium">Ratings</label>
          <Starsv1
            onChangeRating={setRating}
            initialRating={rating}
            color="yellow"
            size={25}
          />
        </div>
        <div className="flex justify-end mt-3 border-t gap-2 items-center border-gray-200 pt-4">
          <button
            disabled={isSubmitting}
            onClick={() =>
              dispatch({
                type: "setModal",
                payload: { isTrue: false, isEditing: null },
              })
            }
            className="p-2 w-max cursor-pointer font-secondary border border-gray-200 rounded-lg text-secondary "
          >
            Cancel
          </button>
          <button
            disabled={isSubmitting}
            className="bg-primary cursor-pointer text-white font-medium rounded-lg p-2 w-max shadow-primary-s"
          >
            {isSubmitting
              ? `${isEdit ? "Editing" : "Creating"} Hotel`
              : `${isEdit ? "Edit" : "Create"} Hotel`}
          </button>
        </div>
      </form>
    </div>
  );
}
