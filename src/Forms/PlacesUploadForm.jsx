import { Calendar, Edit, LocationEdit, UploadCloud } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTripContext } from "../Context/TripsContext";
import { useTripId } from "../Hooks/useTripId";
import toast from "react-hot-toast";

export default function PlacesUploadForm() {
  const { dispatch, editing: place } = useTripContext();
  const isEdit = Boolean(place);
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitSuccessful, isSubmitting },
  } = useForm({
    defaultValues: {
      placename: isEdit ? place.placeName : "",
      startDate: isEdit ? place.startDate : "",
      description: isEdit ? place.description : "",
    },
  });
  const [image, setImage] = useState("");
  const trip = useTripId();
  console.log(place?.id);
  const preview = image ? URL.createObjectURL(image) : place?.photo || "";
  console.log(trip);
  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
      toast.success(
        isEdit ? "Edited Successfully" : "created Place Successfully",
      );
      dispatch({ type: "setModal", payload: { isTrue: false, editing: null } });
    }
  }, [dispatch, reset, isSubmitSuccessful, isEdit]);

  return (
    <div className="bg-white p-8 rounded-lg">
      <div>
        <h2 className="text-[25px] font-semibold">Add New Place</h2>
        <p className="text-secondary font-secondary text-[0.9rem]">
          Add a memorial place you visited during your trip.
        </p>
      </div>
      <form
        onSubmit={handleSubmit(async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 3000));
          const placeObj = {
            id: isEdit ? place.id : crypto.randomUUID(),
            placeName: data.placename,
            photo: preview,
            description: data.description,
            startDate: data.startDate,
          };
          if (isEdit) {
            dispatch({
              type: "editPlace",
              payload: { id: trip.id, place: placeObj },
            });
          } else
            dispatch({
              type: "createPlace",
              payload: { id: trip.id, place: placeObj },
            });
        })}
        className="font-secondary mt-5 flex flex-col gap-3"
      >
        <div className="flex gap-2 justify-between">
          <div className="relative w-full">
            <label className="font-medium">
              Place Name <span className="text-red-500">*</span>
            </label>
            <input
              disabled={isSubmitting}
              type="text"
              className="border-gray-200 disabled:bg-gray-200  border font-medium focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 pl-13 w-full  mt-2"
              placeholder="e.g Eiffle Tower"
              {...register("placename", { required: "place name is required" })}
            />
            <LocationEdit className="text-primary absolute left-[2%]  top-[50%] bottom-2" />
          </div>
          <div className="relative w-full">
            <label>
              Start Date <span className="text-red-500">*</span>
            </label>
            <input
              disabled={isSubmitting}
              type="date"
              {...register("startDate", {
                required: "Start Date is Required",
              })}
              className="border-gray-200 disabled:bg-gray-200   mt-2 border font-normal focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 pl-13 w-full "
              placeholder="e.g Rome"
            />

            <Calendar className="text-primary absolute left-[2%] top-[50%] bottom-2" />
          </div>
        </div>

        <div>
          <label>
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            disabled={isSubmitting}
            {...register("description", {
              required: "description is required",
            })}
            rows={3}
            className="w-full mt-2 disabled:bg-gray-200  focus:outline-none focus:border-gray-400 rounded-md border border-gray-200 p-4 "
          ></textarea>
        </div>
        <div>
          <div className="border-2 border-dashed border-gray-300 rounded-2xl h-40 flex flex-col justify-center items-center">
            <UploadCloud className="text-primary mb-3" size={42} />

            <h4 className="font-medium text-lg">
              Upload a cover photo for your trip
            </h4>
            <p className="text-gray-500 text-sm mt-2">JPG, PNG up to 5MB</p>
            <input
              disabled={isSubmitting}
              id="cover-image"
              type="file"
              accept="image/*"
              className="hidden disabled:bg-gray-300 disabled:border-gray-200 "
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

            {image && (
              <p className="mt-4 text-sm text-green-600">{image.name}</p>
            )}
          </div>
          <div className="mt-10 grid grid-cols-4 ">
            {preview && (
              <img
                className="w-25 h-25 object-cover rounded-md"
                src={preview}
              />
            )}
          </div>
          <div className="flex justify-end mt-3 border-t gap-2 items-center border-gray-200 pt-4">
            <button
              disabled={isSubmitting}
              onClick={() => dispatch({ type: "setModal", payload: false })}
              className="p-2 w-25 cursor-pointer font-secondary border border-gray-200 rounded-lg text-secondary "
            >
              Cancel
            </button>
            <button
              disabled={isSubmitting}
              className="bg-primary cursor-pointer text-white font-medium rounded-lg p-2 w-25 shadow-primary-s"
            >
              {isSubmitting
                ? `${isEdit ? "Editing" : "Creating"} Place`
                : `${isEdit ? "Edit" : "Create"} Place`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
