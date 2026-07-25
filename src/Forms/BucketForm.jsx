import { UploadCloud } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Heading from "../Components/Heading";
import { useTripContext } from "../Context/TripsContext";

export default function BucketForm() {
  const { dispatch, editing } = useTripContext();
  const isEdit = Boolean(editing);
  const [image, setImage] = useState("");
  const preview = image ? URL.createObjectURL(image) : editing?.photo;
  const {
    reset,
    handleSubmit,
    register,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm({
    defaultValues: {
      destination: editing?.destination || "",
      country: editing?.country || "",
      checkedmark: editing?.isfavorite || false,
      status: editing?.status || "wishlist",
      coverimage: editing?.photo || preview,
    },
  });
  console.log(preview);

  useEffect(() => {
    if (isSubmitSuccessful) {
      (reset(),
        toast.success(`Bucket ${isEdit ? "Edited" : "created"} Successfully`));
      dispatch({
        type: "setModal",
        payload: { isTrue: false, isEditing: null },
      });
    }
  }, [dispatch, isSubmitSuccessful, isEdit, reset]);

  return (
    <div className="bg-white p-4 rounded-lg">
      <Heading text="Add New Bucket Item" />
      <form
        className="mt-4"
        onSubmit={handleSubmit(async (data) => {
          console.log(data);
          console.log("Submitted");
          await new Promise((resolve) => setTimeout(resolve, 3000));
          const bucket = {
            id: isEdit ? editing.id : crypto.randomUUID(),
            destination: data.destination,
            country: data.country,
            isfavorite: data.checkedmark,
            photo: preview,
            status: data.status,
          };
          console.log(bucket);
          if (!isEdit) {
            dispatch({ type: "addBucket", payload: bucket });
          } else {
            dispatch({ type: "editBucket", payload: bucket });
          }
        })}
        className="font-secondary flex flex-col gap-2"
      >
        <div className="mt-4">
          <label className="block">
            Destination <span className="text-red-500 font-medium">*</span>
          </label>
          <input
            {...register("destination", {
              required: "destination is required",
            })}
            type="text"
            className="border w-full mt-2 disabled:bg-gray-200 border-gray-200 rounded-lg p-4 focus:border-gray-400 outline-none"
            placeholder="destination"
          />
        </div>
        <div>
          <label className="block">
            Country <span className="text-red-500 font-medium">*</span>
          </label>
          <input
            {...register("country", { required: "country is required" })}
            type="text"
            className="border mt-2 w-full disabled:bg-gray-200 border-gray-200 rounded-lg p-4 focus:border-gray-400 outline-none"
            placeholder="e.g Greece"
          />
        </div>
        <div>
          <label className="block">
            Status<span className="text-red-500 font-medium">*</span>
          </label>
          <select
            {...register("status", { required: "status is required" })}
            className="border mt-2 w-full disabled:bg-gray-200 border-gray-200 rounded-lg p-4 focus:border-gray-400 outline-none"
          >
            <option value="wishlist">❤️ Wishlist</option>
            <option value="planned">📅 Planned</option>
            <option value="visited">✅ Visited</option>
          </select>
        </div>
        <div>
          <label className="block">
            Favorite<span className="text-red-500 font-medium">*</span>
          </label>
          <div className="flex gap-2 mt-2">
            <input
              {...register("checkedmark")}
              className="w-5 h-5"
              type="checkbox"
            />
            <p className="">Mark as Favorite</p>
          </div>
        </div>
        <div>
          <div className="border-2 mt-2 border-dashed disabled:bg-gray-200 border-gray-300 rounded-2xl h-72 flex flex-col justify-center items-center">
            <UploadCloud className="text-primary mb-3" size={42} />
            <h4 className="font-medium text-lg">
              Upload a cover photo for your trip
            </h4>
            <p className="text-gray-500 text-sm mt-2">JPG, PNG up to 5MB</p>
            <input
              id="cover-image"
              type="file"
              accept="image/*"
              className="hidden disabled:bg-gray-300"
              {...register("coverimage", {
                required: !isEdit && "image is required",
              })}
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
        <div className="flex justify-end">
          <div className="flex gap-2">
            <button
              onClick={() =>
                dispatch({
                  type: "setModal",
                  payload: { isTrue: false, isEditing: null },
                })
              }
              disabled={isSubmitting}
              className="bg-background pl-4 pr-4 pt-2 pb-2 shadow-primary-s font-medium rounded-primary-radius"
            >
              Cancel
            </button>
            <button className="bg-primary p-4 shadow-primary-s text-white font-medium rounded-primary-radius">
              {isSubmitting
                ? `${isEdit ? "Editing a Bucket" : "Creating a Bucket"}`
                : `${isEdit ? "Edit a Bucket" : "Create a Bucket"}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
