import React from "react";

export default function TripViewCard({ icon, type, typeval }) {
  return (
    <div className=" shadow-primary-s flex flex-col gap-3 p-4 rounded-primary-radius">
      {icon}
      <p className="text-secondary font-secondary font-medium">{type}</p>
      <p className="text-3xl font-secondary font-bold">{typeval}</p>
    </div>
  );
}
