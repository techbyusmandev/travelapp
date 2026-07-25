import { FaStar } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function Starsv1({
  color,
  size,
  numofstars = 5,
  showRating = false,
  onChangeRating,
  initialRating,
}) {
  const [rating, setRating] = useState(initialRating || 0);
  const [tempRating, setTempRating] = useState(0);
  useEffect(() => {
    setRating(initialRating || 0);
  }, [initialRating]);

  function handleRating(value) {
    setRating(value);
    onChangeRating?.(value);
  }

  return (
    <>
      <div className="flex gap-1">
        {Array.from({ length: numofstars }, (_, i) => {
          return (
            <FaStar
              onClick={() => handleRating(i + 1)}
              color={i < (tempRating || rating) ? color : "lightgray"}
              size={size}
              onMouseMove={() => setTempRating(i + 1)}
              onMouseLeave={() => setTempRating(0)}
            />
          );
        })}
      </div>
    </>
  );
}
