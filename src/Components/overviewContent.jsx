import React from "react";

export default function OverviewContent({ property, icon, propertName }) {
  return (
    <div className="flex justify-between mt-2">
      <div className="flex gap-4">
        {icon}
        <p className="text-secondary">{propertName}</p>
      </div>
      <div>
        <p>{property}</p>
      </div>
    </div>
  );
}
