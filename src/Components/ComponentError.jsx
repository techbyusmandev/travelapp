import React from "react";

export default function ComponentError({
  icon,
  title,
  text,

  buttontext,
  onClick,
}) {
  return (
    <div className="bg-background p-4 rounded-lg grid grid-cols-[1fr_3fr_1fr] justify-between gap-4">
      <div className=" text-primary">{icon}</div>
      <div className="text-left">
        <p className="font-medium text-[1.2rem]">{title}</p>
        <p className="text-secondary text-[0.9rem]">{text}</p>
      </div>
      <div className="text-right">
        <button
          onClick={onClick}
          className="bg-primary p-3  w-full rounded-md text-white font-medium "
        >
          {buttontext}
        </button>
      </div>
    </div>
  );
}
