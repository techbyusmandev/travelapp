import { Calendar, MapPin, UploadCloud } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Heading from "../Components/Heading";
import SetFormErrors from "../Components/SetFormErrors";
import { useTripContext } from "../Context/TripsContext";
import { useTripId } from "../Hooks/useTripId";
import toast from "react-hot-toast";
import { date } from "zod";
export default function JournalForm() {
  const [image, setImage] = useState("");
  const { editing, dispatch } = useTripContext();
  const isEdit = Boolean(editing);
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors, isSubmitSuccessful },
  } = useForm({
    defaultValues: {
      journalDate: isEdit ? editing.date : "",
      coverimage: isEdit ? editing.photo : "",
      mood: isEdit ? editing.mood : "",
      title: isEdit ? editing.title : "",
      description: isEdit ? editing.description : "",
      location: isEdit ? editing.location : "",
    },
  });
  const trip = useTripId();
  const preview = image ? URL.createObjectURL(image) : editing?.photo;
  console.log(preview);
  console.log(trip.journals);

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
      toast.success(`Journal${isEdit ? "Edited" : "Created"}Successfully`);
      dispatch({
        type: "setModal",
        payload: { isTrue: false, isEditing: null },
      });
    }
  }, [isEdit, isSubmitSuccessful, reset, dispatch]);

  return (
    <div className="bg-white p-6 rounded-lg">
      <Heading text="Add New Journal" />
      <form
        onSubmit={handleSubmit(async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 3000));
          console.log(data);
          const journal = {
            id: isEdit ? editing.id : crypto.randomUUID(),
            description: data.description,
            photo: preview,
            date: data.journalDate,
            title: data.title,
            mood: data.mood,
            location: data.location,
          };
          console.log(journal);
          if (!isEdit) {
            dispatch({
              type: "createJournal",
              payload: { id: trip.id, journal },
            });
          } else {
            dispatch({
              type: "editJournal",
              payload: { id: trip.id, journal: journal },
            });
          }
        })}
      >
        <div className=" flex flex-col gap-4 mt-4">
          <label className="font-medium text-[1.2rem] text-heading font-secondary">
            Date <span className="text-red-500">*</span>
          </label>
          <div className="relative w-full">
            <input
              {...register("journalDate", {
                required: "date is required",
              })}
              type="date"
              className="border-gray-200 border font-medium focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 pl-13 w-full disabled:bg-gray-300 "
              placeholder="Amount"
              disabled={isSubmitting}
            />
            {errors.exenseAmount && (
              <SetFormErrors error={errors.expenseAmount.message} />
            )}
            <Calendar className="text-primary absolute left-[2%]  top-[25%] bottom-2" />
          </div>
          <label className="font-medium text-[1.2rem] text-heading font-secondary">
            Title <span className="text-red-500">*</span>
          </label>
          <div className="relative w-full">
            <input
              {...register("title", {
                required: "Title is required",
              })}
              type="text"
              className="border-gray-200 border font-medium focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 pl-4 w-full disabled:bg-gray-300 "
              placeholder="Eiffle Tower, Paris"
              disabled={isSubmitting}
            />
            {errors.title && <SetFormErrors error={errors.title.message} />}
          </div>
          <label className="font-medium text-[1.2rem] text-heading font-secondary">
            Mood<span className="text-red-500">*</span>
          </label>
          <select
            {...register("mood", { required: "mood is required" })}
            className="border border-gray-200 p-4 rounded-lg focus:outline-none focus:border-gray-400"
          >
            <option value="">Select Mood</option>
            <option value="Excited">🤩 Excited</option>
            <option value="Happy">😊 Happy</option>
            <option value="Relaxed">😌 Relaxed</option>
            <option value="Adventurous">🏕️ Adventurous</option>
            <option value="Inspired">✨ Inspired</option>
            <option value="Grateful">🙏 Grateful</option>
            <option value="Peaceful">🌅 Peaceful</option>
            <option value="Romantic">❤️ Romantic</option>
            <option value="Energetic">⚡ Energetic</option>
            <option value="Curious">🧐 Curious</option>
            <option value="Amazed">🤯 Amazed</option>
            <option value="Nostalgic">📸 Nostalgic</option>
            <option value="Tired">🥱 Tired</option>
            <option value="Stressful">😓 Stressful</option>
            <option value="Disappointed">😞 Disappointed</option>
            <option value="Homesick">🏠 Homesick</option>
            <option value="Reflective">🤔 Reflective</option>
            <option value="Memorable">🌍 Memorable</option>
          </select>
          <label className="font-medium text-[1.2rem] text-heading font-secondary">
            Location<span className="text-red-500">*</span>
          </label>
          <div className="relative w-full">
            <input
              {...register("location", {
                required: "Title is required",
              })}
              type="text"
              className="border-gray-200 border font-medium focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 pl-13 w-full disabled:bg-gray-300 "
              placeholder="eg Eiffle Tower, Paris"
              disabled={isSubmitting}
            />
            {errors.exenseAmount && (
              <SetFormErrors error={errors.title.message} />
            )}
            <MapPin className="absolute top-[25%] left-[2%] text-primary" />
          </div>
          <label className="font-medium text-[1.2rem] text-heading font-secondary">
            Journal<span className="text-red-500">*</span>
          </label>
          <textarea
            {...register("description", {
              required: "Description is required",
            })}
            rows={7}
            className="w-full p-4 border rounded-lg border-gray-200 focus:outline-none focus:border-gray-400"
          />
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
          <div className="grid grid-cols-1">
            {preview && (
              <img className="rounded-lg object-contain" src={preview} />
            )}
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
                ? `${isEdit ? "Editing" : "Creating"} Journal`
                : `${isEdit ? "Edit" : "Create"} Journal`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
