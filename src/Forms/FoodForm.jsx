import { useEffect, useState } from "react";
import Heading from "../Components/Heading";
import Starsv1 from "../Components/StarRatingV1";
import { useForm } from "react-hook-form";
import { useTripContext } from "../Context/TripsContext";
import { useTripId } from "../Hooks/useTripId";
import { UploadCloud } from "lucide-react";
import toast from "react-hot-toast";
export default function FoodForm() {
  const { editing, dispatch } = useTripContext();
  const [rating, setRating] = useState(editing?.starRating || 0);
  const [image, setImage] = useState("");
  const isEdit = Boolean(editing);
  const trip = useTripId();
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm({
    defaultValues: {
      cityname: editing?.city || "",
      countryname: editing?.country || "",
      description: editing?.description || "",
      foodname: editing?.food || "",
      price: editing?.price || 0,
      date: editing?.date || "",
      placename: editing?.place || "",
      category: editing?.category || "",
    },
  });

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
      toast.success(`Food ${isEdit ? "Edited" : "Created"} Successfully`);
      dispatch({
        type: "setModal",
        payload: { isTrue: false, isEditing: null },
      });
    }
  }, [isEdit, isSubmitSuccessful, dispatch, reset]);

  const preview = image ? URL.createObjectURL(image) : editing?.photo;
  return (
    <div className="p-6 bg-white rounded-lg">
      <Heading text="Add New Food" />
      <p className="text-secondary">
        Add food that you enjoyed during your trip
      </p>
      <form
        onSubmit={handleSubmit(async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 3000));
          console.log(data);
          const food = {
            id: isEdit ? editing.id : crypto.randomUUID(),
            city: data.cityname,
            photo: preview,
            country: data.countryname,
            food: data.foodname,
            starRating: rating,
            price: data.price,
            place: data.placename,
            description: data.description,
            date: data.date,
            category: data.category,
          };
          console.log(data);
          if (!isEdit) {
            dispatch({ type: "createFood", payload: { id: trip.id, food } });
          } else {
            dispatch({ type: "editFood", payload: { id: trip.id, food } });
          }
        })}
        className="flex flex-col mt-4 gap-4"
      >
        <div>
          <label
            className="text-heading block font-semibold text-[1.1rem]"
            htmlFor="foodname"
          >
            Food
          </label>
          <input
            {...register("foodname", { required: "Food Name is required" })}
            className="border w-full mt-2 border-gray-200 rounded-lg p-4"
            type="text"
            name="foodname"
            placeholder="food name"
          />
        </div>
        <div>
          <label
            className="text-heading block font-semibold text-[1.1rem]"
            htmlFor="placename"
          >
            Restuarant / Place
          </label>
          <input
            {...register("placename", { required: "Place Name is required" })}
            className="border mt-2 w-full border-gray-200 rounded-lg p-4"
            type="text"
            name="placename"
            placeholder="place"
          />
        </div>
        <div className="flex justify-between gap-2 items-center">
          <div className="w-full">
            <label
              className="text-heading block font-semibold text-[1.1rem]"
              htmlFor="Price"
            >
              Price
            </label>
            <input
              {...register("price", { required: "price is required" })}
              className="border mt-2 w-full border-gray-200 rounded-lg p-4"
              type="number"
              placeholder="Price"
            />
          </div>
          <div className="w-full">
            <label
              className="text-heading block font-semibold text-[1.1rem]"
              htmlFor="category"
            >
              Category
            </label>
            <select
              {...register("category", { required: "category is required" })}
              className="p-4 border w-full mt-2 border-gray-200 rounded-lg"
            >
              <option value="">Select Category</option>
              <option value="italian">Italian</option>
              <option value="italian">French</option>
              <option value="middle eastern">Middle Eastern</option>
              <option value="indian">Indian</option>
            </select>
          </div>
        </div>
        <div className="flex justify-between gap-2 items-center">
          <div className="w-full">
            <label
              className="text-heading block font-semibold text-[1.1rem]"
              htmlFor="city"
            >
              City
            </label>
            <input
              {...register("cityname", { required: "city is required" })}
              className="border mt-2 w-full border-gray-200 rounded-lg p-4"
              type="text"
              placeholder="City"
            />
          </div>
          <div className="w-full">
            <label
              className="text-heading block font-semibold text-[1.1rem]"
              htmlFor="category"
            >
              Country
            </label>
            <input
              {...register("countryname", { required: "country is required" })}
              className="border mt-2 w-full border-gray-200 rounded-lg p-4"
              type="text"
              placeholder="Country"
            />
          </div>
        </div>
        <div className="flex justify-between gap-2 items-center">
          <div className="w-full">
            <label
              className="text-heading block font-semibold text-[1.1rem]"
              htmlFor="date"
            >
              Date
            </label>
            <input
              {...register("date", { required: "date is required" })}
              className="border mt-2 w-full border-gray-200 rounded-lg p-4"
              type="date"
              name="date"
              placeholder="Date"
            />
          </div>
          <div className="w-full">
            <label
              className="text-heading block font-semibold text-[1.1rem]"
              htmlFor="category"
            >
              Rating
            </label>
            <Starsv1
              onChangeRating={setRating}
              initialRating={rating}
              color="yellow"
              size={25}
            />
          </div>
        </div>
        <div>
          <textarea
            {...register("description", {
              required: "description is required",
            })}
            className="w-full p-4 border focus:border-gray-400 outline-none border-gray-200 rounded-lg"
            rows={7}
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
              className="hidden disabled:bg-gray-300"
              {...register("coverimage")}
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
              ? `${isEdit ? "Editing" : "Creating"} Food`
              : `${isEdit ? "Edit" : "Create"} Food`}
          </button>
        </div>
      </form>
    </div>
  );
}
