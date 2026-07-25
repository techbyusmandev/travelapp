import { Edit, X } from "lucide-react";
import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import Heading from "../Components/Heading";
import Modal from "../Components/Modal";
import { useTripContext } from "../Context/TripsContext";
import BucketForm from "../Forms/BucketForm";
import { getFilteredBucket } from "../Utils/BucketFilter";

const bucketStatus = ["all", "planned", "visited", "wishlist"];

export default function BucketList() {
  const { isModalOpen, dispatch, bucketList, filterBucket } = useTripContext();
  const [buck, setbuck] = useState([]);

  useEffect(() => {
    function getBuck() {
      const filteredBucket = getFilteredBucket(filterBucket, bucketList);
      setbuck(filteredBucket);
    }
    getBuck();
  }, [bucketList, filterBucket]);

  return (
    <div>
      <div className="flex justify-between">
        <Heading text="Bucket List" />
        <button
          onClick={() =>
            dispatch({
              type: "setModal",
              payload: { isTrue: true, isEditing: false },
            })
          }
          className="p-4 bg-primary max-w-40 text-white font-medium rounded-lg shadow-primary-s"
        >
          Add Bucket
        </button>
      </div>
      <p className="text-secondary">Places I want to Visit</p>
      <div className="flex gap-2 mt-4">
        {bucketStatus.map((b) => (
          <div
            className={`border cursor-pointer border-gray-200 rounded-lg p-4 ${b === filterBucket ? "bg-primary text-white" : ""}`}
            onClick={() => dispatch({ type: "setBucketFilter", payload: b })}
          >
            {b}
          </div>
        ))}
      </div>
      <div className="mt-4 p-4 grid  gap-2 grid-cols-3">
        {buck?.length > 0 &&
          buck.map((bucket) => (
            <div
              className="flex flex-col gap-2 border border-gray-200 rounded-lg"
              key={bucket.id}
            >
              <img
                className="rounded-lg"
                src={bucket.photo}
                alt={bucket.destination}
              />
              <div className="flex justify-between p-2 items-center">
                <h3 className="font-semibold">{bucket.country}</h3>
                <FaHeart
                  className={`${bucket.isfavorite ? "text-red-500" : "text-gray-300"}`}
                />
              </div>
              <div className="">
                <p
                  className={`pl-2 pb-2 ${bucket.status === "planned" ? "text-Success" : bucket.status === "wishlist" ? "text-secondary" : "text-yellow-400"}`}
                >
                  {bucket.status}
                </p>
              </div>
              <div className="flex gap-2 pb-2 pl-2">
                <Edit
                  onClick={() =>
                    dispatch({
                      type: "setModal",
                      payload: { isTrue: true, isEditing: bucket },
                    })
                  }
                  className="text-primary"
                />
                <X
                  className="text-primary"
                  onClick={() =>
                    dispatch({
                      type: "deleteBucket",
                      payload: bucket,
                    })
                  }
                />
              </div>
            </div>
          ))}
      </div>
      {isModalOpen && (
        <Modal>
          <BucketForm />
        </Modal>
      )}
    </div>
  );
}
