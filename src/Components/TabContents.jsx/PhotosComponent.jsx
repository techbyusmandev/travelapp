import { useTripId } from "../../Hooks/useTripId";
import ComponentError from "../ComponentError";
import { DollarSign, Image } from "lucide-react";
import Heading from "../Heading";
import PhotosUploadForm from "../../Forms/PhotosUploadForm";
import { X } from "lucide-react";
import { useTripContext } from "../../Context/TripsContext";

export default function PhotosComponent() {
  const { dispatch } = useTripContext();
  const trip = useTripId();
  console.log(trip.photos);
  return (
    <>
      <Heading text="Manage Your Photos" />
      <div className="mb-4"></div>
      {(!trip.photos || !trip.photos.length) && (
        <div className="mt-4">
          <ComponentError
            buttontext="addPhotos"
            text="No Photos added yet. Add Images to keep your trip organized"
            title="Photos"
            icon={<Image />}
          />
        </div>
      )}
      <div className="grid grid-cols-4 gap-2 bg-background p-4 rounded-sm">
        {trip.photos?.map((photoobj) => {
          return (
            <div className="relative">
              <img
                key={photoobj.id}
                className="rounded-lg h-full object-cover"
                src={photoobj.photo}
              />
              <X
                onClick={() =>
                  dispatch({
                    type: "deletePhotos",
                    payload: { id: trip.id, photoId: photoobj.id },
                  })
                }
                className="absolute top-2 bg-black text-white right-2 cursor-pointer rounded-full"
              />
            </div>
          );
        })}
      </div>
      <PhotosUploadForm />
    </>
  );
}
