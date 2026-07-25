import {
  Building,
  Bus,
  Calendar,
  DollarSign,
  Globe,
  ImageIcon,
  Info,
  LocationEdit,
  PersonStanding,
  Plane,
  TrainIcon,
  UploadCloud,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Heading from "../Components/Heading";
import SetFormErrors from "../Components/SetFormErrors";
import { useTripContext } from "../Context/TripsContext";
import { calculateDuration } from "../Utils/calculateDurationDays";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
export default function AddTripForm() {
  const { dispatch, editing } = useTripContext();
  const isEditing = Boolean(editing);
  console.log(isEditing)
  console.log(editing);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting, isSubmitSuccessful, errors },
  } = useForm({
    defaultValues: {
      destinationName: isEditing ? editing.destination : "",
      city: isEditing ? editing.city : "",
      country: isEditing ? editing.country : "",
      startDate: isEditing ? editing.startDate : "",
      endDate: isEditing ? editing.endDate : "",
      budget: isEditing ? editing.budget : "",
      continent: isEditing ? editing.Continent : "",
      duration: isEditing ? editing.duration : 0,
      notes: isEditing ? editing.notes : "",
      cover: isEditing ? editing.cover : "",
      destination: isEditing ? editing.destination : "",
      companions: isEditing ? editing.companions : "",
      transportation: isEditing ? editing.transportation : "",
    },
  });
  const navigate = useNavigate();
  const [image, setImage] = useState("");
  const preview = image ? URL.createObjectURL(image) : editing?.cover;
  const startDate = watch("startDate");
  const endDate = watch("endDate");
  const duration = calculateDuration(startDate, endDate) || 0;

  useEffect(() => {
    if (isSubmitSuccessful) {
      toast.success(`Trip ${isEditing ? "Edit" : "Created"}Successfully `);
      reset();
      dispatch({
        type: "setModal",
        payload: { editing: null, isModalOpen: false },
      });
      if (!isEditing) navigate("/mytrips");
    }
  }, [isSubmitSuccessful, navigate, reset, isEditing, dispatch]);

  return (
    <div className="font-secondary flex flex-col gap-4 bg-white p-4">
      <form
        onSubmit={handleSubmit(async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 3000));
          const formData = { ...data, duration };
          const trip = {
            id: isEditing ? editing.id : crypto.randomUUID(),
            country: formData.country,
            city: formData.city,
            startDate: formData.startDate,
            endDate: formData.endDate,
            budget: formData.budget,
            Continent: formData.continent,
            duration: formData.duration,
            notes: formData.notes,
            cover: preview,
            destination: formData.destinationName,
            companions: +formData.companions,
            transportation: formData.transportation,
          };
          console.log(trip);
          if (isEditing)
            dispatch({
              type: "updateOverView",
              payload: { id: trip.id, tripObj: trip },
            });
          else dispatch({ type: "createTrip", payload: trip });
        })}
      >
        <div className="flex justify-between">
          <div>
            <Heading text="Add New Trip" />
            <p className="text-secondary">Start planning your next adventure</p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() =>
                dispatch({
                  type: "setModal",
                  payload: { isTrue: false, isEditing: null },
                })
              }
              disabled={isSubmitting}
              className="bg-background pl-4 pr-4 pt-2 pb-2 shadow-primary-s font-medium min-w-25 rounded-primary-radius"
            >
              Cancel
            </button>
            <button className="bg-primary p-4 shadow-primary-s text-white font-medium rounded-primary-radius ">
              {isSubmitting
                ? `${isEditing ? "Editing a Trip" : "Creating a Trip"}`
                : `${isEditing ? "Edit a Trip" : "Create a Trip"}`}
            </button>
          </div>
        </div>
        <div>
          <div className="mt-4 shadow-primary-s flex flex-col gap-4 p-4 rounded-primary-radius">
            <p className="flex gap-4 text-[1.2rem] items-center font-bold">
              <Info className="inline text-primary text-2xl" /> Basic
              Information
            </p>
            <div className="flex justify-between gap-4">
              <div className="w-full">
                <p className="text-secondary mb-2 font-medium ">
                  Destination <span className="text-red-400 ">*</span>
                </p>
                <label htmlFor="destination"></label>
                <div className="relative w-full">
                  <input
                    {...register("destinationName", {
                      required: "Destinated is required",
                    })}
                    type="text"
                    className="border-gray-200 border font-medium focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 pl-13 w-full disabled:bg-gray-300 "
                    placeholder="e.g Rome"
                    disabled={isSubmitting}
                  />
                  {errors.destinationName && (
                    <SetFormErrors error={errors.destinationName.message} />
                  )}
                  <LocationEdit className="text-primary absolute left-[5%]  top-[25%] bottom-2" />
                </div>
              </div>
              <div className="w-full">
                <p className="text-secondary mb-2 font-medium">
                  Country <span className="text-red-400 ">*</span>
                </p>
                <div className="relative">
                  <select
                    disabled={isSubmitting}
                    {...register("country", {
                      required: "Country is required",
                    })}
                    className="border-gray-200 focus:border-gray-400 focus:outline-none   font-medium border w-full rounded-md pt-4 pb-4 text-secondary pl-13 disabled:bg-gray-300"
                  >
                    <option className="text-gray-200" value="">
                      Select Country
                    </option>
                    <option value="Afghanistan">🇦🇫 Afghanistan</option>
                    <option value="Albania">🇦🇱 Albania</option>
                    <option value="Algeria">🇩🇿 Algeria</option>
                    <option value="Argentina">🇦🇷 Argentina</option>
                    <option value="Australia">🇦🇺 Australia</option>
                    <option value="Austria">🇦🇹 Austria</option>
                    <option value="Bangladesh">🇧🇩 Bangladesh</option>
                    <option value="Belgium">🇧🇪 Belgium</option>
                    <option value="Brazil">🇧🇷 Brazil</option>
                    <option value="Canada">🇨🇦 Canada</option>
                    <option value="Chile">🇨🇱 Chile</option>
                    <option value="China">🇨🇳 China</option>
                    <option value="Colombia">🇨🇴 Colombia</option>
                    <option value="Croatia">🇭🇷 Croatia</option>
                    <option value="Czech Republic">🇨🇿 Czech Republic</option>
                    <option value="Denmark">🇩🇰 Denmark</option>
                    <option value="Egypt">🇪🇬 Egypt</option>
                    <option value="Finland">🇫🇮 Finland</option>
                    <option value="France">🇫🇷 France</option>
                    <option value="Germany">🇩🇪 Germany</option>
                    <option value="Greece">🇬🇷 Greece</option>
                    <option value="Hungary">🇭🇺 Hungary</option>
                    <option value="Iceland">🇮🇸 Iceland</option>
                    <option value="India">🇮🇳 India</option>
                    <option value="Indonesia">🇮🇩 Indonesia</option>
                    <option value="Iran">🇮🇷 Iran</option>
                    <option value="Iraq">🇮🇶 Iraq</option>
                    <option value="Ireland">🇮🇪 Ireland</option>
                    <option value="Italy">🇮🇹 Italy</option>
                    <option value="Japan">🇯🇵 Japan</option>
                    <option value="Jordan">🇯🇴 Jordan</option>
                    <option value="Kazakhstan">🇰🇿 Kazakhstan</option>
                    <option value="Kenya">🇰🇪 Kenya</option>
                    <option value="Malaysia">🇲🇾 Malaysia</option>
                    <option value="Mexico">🇲🇽 Mexico</option>
                    <option value="Morocco">🇲🇦 Morocco</option>
                    <option value="Nepal">🇳🇵 Nepal</option>
                    <option value="Netherlands">🇳🇱 Netherlands</option>
                    <option value="New Zealand">🇳🇿 New Zealand</option>
                    <option value="Nigeria">🇳🇬 Nigeria</option>
                    <option value="Norway">🇳🇴 Norway</option>
                    <option value="Pakistan">🇵🇰 Pakistan</option>
                    <option value="Peru">🇵🇪 Peru</option>
                    <option value="Philippines">🇵🇭 Philippines</option>
                    <option value="Poland">🇵🇱 Poland</option>
                    <option value="Portugal">🇵🇹 Portugal</option>
                    <option value="Qatar">🇶🇦 Qatar</option>
                    <option value="Romania">🇷🇴 Romania</option>
                    <option value="Russia">🇷🇺 Russia</option>
                    <option value="Saudi Arabia">🇸🇦 Saudi Arabia</option>
                    <option value="Singapore">🇸🇬 Singapore</option>
                    <option value="South Africa">🇿🇦 South Africa</option>
                    <option value="South Korea">🇰🇷 South Korea</option>
                    <option value="Spain">🇪🇸 Spain</option>
                    <option value="Sri Lanka">🇱🇰 Sri Lanka</option>
                    <option value="Sweden">🇸🇪 Sweden</option>
                    <option value="Switzerland">🇨🇭 Switzerland</option>
                    <option value="Thailand">🇹🇭 Thailand</option>
                    <option value="Turkey">🇹🇷 Turkey</option>
                    <option value="Ukraine">🇺🇦 Ukraine</option>
                    <option value="United Arab Emirates">
                      🇦🇪 United Arab Emirates
                    </option>
                    <option value="United Kingdom">🇬🇧 United Kingdom</option>
                    <option value="United States">🇺🇸 United States</option>
                    <option value="Vietnam">🇻🇳 Vietnam</option>
                    <option value="Zimbabwe">🇿🇼 Zimbabwe</option>
                  </select>
                  {errors.country && (
                    <SetFormErrors error={errors.country.message} />
                  )}
                  <Globe className="text-primary absolute top-[25%] left-[5%]" />
                </div>
              </div>
            </div>
            <div className="flex justify-between gap-4">
              <div className="w-full">
                <p className="text-secondary mb-2 font-medium">
                  City <span className="text-red-400 ">*</span>
                </p>
                <label htmlFor="city"></label>
                <div className="relative w-full ">
                  <input
                    type="text"
                    className="border-gray-200 font-medium border   focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 pl-13 w-full disabled:bg-gray-300 "
                    placeholder="e.g Rome"
                    {...register("city", {
                      required: "City is required",
                    })}
                    disabled={isSubmitting}
                  />
                  {errors.city && (
                    <p className="text-[0.9rem] text-red-400">
                      City is required
                    </p>
                  )}
                  <Building className="text-primary absolute left-[5%]  top-[25%] bottom-2" />
                </div>
              </div>
              <div className="w-full">
                <p className="text-secondary mb-2 font-medium">
                  Continent <span className="text-red-400 ">*</span>
                </p>
                <div className="relative">
                  <select
                    disabled={isSubmitting}
                    {...register("continent", {
                      required: "Continent is required",
                    })}
                    className="border-gray-200 focus:border-gray-400 focus:outline-none   font-medium border w-full rounded-md pt-4 pb-4 disabled:bg-gray-300 text-secondary pl-13"
                  >
                    <option className="text-gray-200" value="">
                      Select Continent
                    </option>
                    <option value="Europe">Europe</option>
                    <option value="Asia">Asia</option>
                    <option value="Africa">Africa</option>
                    <option value="North America">North America</option>
                    <option value="South America">South America</option>
                    <option value="Antartica">Antartica</option>
                    <option value="Australia">Australia</option>
                  </select>
                  {errors.continent && (
                    <SetFormErrors error={errors.continent.message} />
                  )}
                  <Globe className="text-primary absolute top-[25%] left-[5%]" />
                </div>
              </div>
            </div>
            <div>
              <p className="text-secondary mb-2 font-medium">
                Notes (optional)
              </p>
              <textarea
                disabled={isSubmitting}
                {...register("notes")}
                placeholder="write any notes about this trip..."
                rows={5}
                className="border border-gray-200 p-4 disabled:bg-gray-300 focus:outline-gray-400 rounded-md w-full"
              ></textarea>
            </div>
          </div>
        </div>
        <div className="mt-4 shadow-primary-s flex flex-col gap-4 p-4 rounded-primary-radius">
          <p className="flex gap-4 text-[1.2rem] items-center font-bold">
            <Calendar className="inline text-primary text-2xl" /> Trip Dates
          </p>
          <div className="flex justify-between gap-4">
            <div className="w-full">
              <p className="text-secondary mb-2 font-medium ">
                Start Date <span className="text-red-400 ">*</span>
              </p>
              <label htmlFor="destination"></label>
              <div className="relative w-full">
                <input
                  disabled={isSubmitting}
                  type="date"
                  {...register("startDate", {
                    required: "Start Date is Required",
                  })}
                  className="border-gray-200 border font-normal focus:border-gray-400 focus:outline-none rounded-md disabled:bg-gray-300 pt-4 pb-4 pl-13 w-full "
                  placeholder="e.g Rome"
                />
                {errors.startDate && (
                  <SetFormErrors error={errors.startDate.message} />
                )}
                <Calendar className="text-primary absolute left-[5%]  top-[25%] bottom-2" />
              </div>
            </div>
            <div className="w-full">
              <p className="text-secondary mb-2 font-medium">
                End Date <span className="text-red-400 ">*</span>
              </p>
              <div className="relative">
                <input
                  disabled={isSubmitting}
                  type="date"
                  {...register("endDate", { required: "endDate is required" })}
                  className="border-gray-200 focus:border-gray-400 focus:outline-none   font-medium border w-full rounded-d pt-4 pb-4 text-secondary disabled:bg-gray-300 pl-13"
                />
                {errors.endtDate && (
                  <SetFormErrors error={errors.endDate.message} />
                )}
                <Calendar className="text-primary absolute top-[25%] left-[5%]" />
              </div>
            </div>
          </div>
          <div className="w-full">
            <p className="text-secondary mb-2 font-medium ">
              Duration <span className="text-red-400 ">*</span>
            </p>
            <input
              disabled={isSubmitting}
              {...register("duration")}
              className="border focus:border-gray-400 focus:outline-none disabled:bg-gray-300 border-gray-200 p-4 rounded-md"
              // placeholder="0 days"
              type="text"
              value={duration}
              readOnly
            />
          </div>
        </div>
        <div className="mt-4 shadow-primary-s flex flex-col gap-4 p-4 rounded-primary-radius">
          <p className="flex gap-4 text-[1.2rem] items-center font-bold">
            <PersonStanding className="inline text-primary text-2xl" /> Budget
            and Companions
          </p>
          <div className="flex justify-between gap-4 w-full">
            <div className="w-full">
              <p className="text-secondary mb-2 font-medium">
                Budget (USD) <span className="text-red-400 ">*</span>
              </p>
              <div className="relative w-full ">
                <input
                  disabled={isSubmitting}
                  type="text"
                  {...register("budget", { required: "budget is required" })}
                  className="border-gray-200 disabled:bg-gray-300 font-medium border  focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 pl-13 w-full "
                  placeholder="e.g 1500"
                />
                <DollarSign className="text-primary absolute left-[5%]  top-[25%] bottom-2" />
                {errors.budget && (
                  <SetFormErrors error={errors.budget.message} />
                )}
              </div>
            </div>
            <div>
              <p className="text-secondary mb-2 font-medium">
                Companions <span className="text-red-400 ">*</span>
              </p>
              <div className="relative w-full ">
                <input
                  type="text"
                  {...register("companions", {
                    required: "companion is required",
                  })}
                  className="border-gray-200 font-medium border  focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 disabled:bg-gray-300 pl-3 w-full "
                  placeholder="e.g 2"
                  disabled={isSubmitting}
                />
                {errors.companions && (
                  <SetFormErrors error={errors.companions.message} />
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 shadow-primary-s flex flex-col gap-4 p-4 rounded-primary-radius">
          <p className="flex gap-4 text-[1.2rem] items-center font-bold">
            <ImageIcon className="inline text-primary text-2xl" />
            Cover Photo <span className="text-secondary">(Optional)</span>
          </p>

          <div className="border-2 border-dashed border-gray-300 rounded-2xl h-72 flex flex-col justify-center items-center">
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
              disabled={isSubmitting}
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

            {image && (
              <p className="mt-4 text-sm text-green-600">{image.name}</p>
            )}
          </div>
          <div className="mt-10 grid grid-cols-4 ">
            {preview && <img src={preview} />}
          </div>
          <div className="mt-4 shadow-primary-s flex flex-col gap-4 p-4 rounded-primary-radius">
            <p className="flex gap-4 text-[1.2rem] items-center font-bold">
              <TrainIcon className="inline text-primary text-2xl" />{" "}
              Transportation
            </p>
            <p className="mt-2 text-secondary">How will your travel?</p>
            <div
              className="flex gap-4

  "
            >
              <label className="cursor-pointer">
                <input
                  type="radio"
                  value="Flight"
                  {...register("transportation")}
                  className="peer hidden"
                />

                <div
                  className="
      p-10
      rounded-md
      border
      border-gray-200
      flex
      flex-col
      gap-2
      items-center
      transition-all
      peer-checked:border-primary
      peer-checked:shadow-lg
    "
                >
                  <Plane
                    className="text-primary peer-checked:text-white"
                    size={30}
                  />
                  <span>Flight</span>
                </div>
              </label>
              <label className="cursor-pointer">
                <input
                  type="radio"
                  value="Train"
                  {...register("transportation")}
                  className="peer hidden"
                />

                <div
                  className="
      p-10
      rounded-md
      border
      border-gray-200
      flex
      flex-col
      gap-2
      items-center
      transition-all
      peer-checked:border-primary
      peer-checked:shadow-lg
    "
                >
                  <TrainIcon
                    className="text-primary peer-checked:text-white"
                    size={30}
                  />
                  <span>Train</span>
                </div>
              </label>
              <label className="cursor-pointer">
                <input
                  type="radio"
                  value="Bus"
                  {...register("transportation")}
                  className="peer hidden"
                />

                <div
                  className="
      p-10
      rounded-md
      border
      border-gray-200
      flex
      flex-col
      gap-2
      items-center
      transition-all
      peer-checked:border-primary
      peer-checked:shadow-lg
    "
                >
                  <Bus
                    className="text-primary peer-checked:text-white"
                    size={30}
                  />
                  <span>Bus</span>
                </div>
              </label>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
