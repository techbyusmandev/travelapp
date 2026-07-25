import { FaStar } from "react-icons/fa";
import { useState } from "react";

export default function StarRating({
  color,
  size,
  numofstars = 5,
  showRating = false,
  ratingCount,
}) {
  const [rating, setRating] = useState(ratingCount);
   
  return (
    <>
      <div className="flex gap-2">
        {Array.from({ length: numofstars }, (_, i) => {
          return (
            <FaStar
              key={i}
              color={i < rating ? color : "lightgray"}
              size={size}
            />
          );
        })}
      </div>
    </>
  );
}
