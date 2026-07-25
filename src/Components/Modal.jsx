import React from "react";

export default function Modal({ children }) {
  return (
    <div className="fixed  z-10066 inset-0  bg-black/20 backdrop-blur-sm overflow-y-auto">
      <div className="flex justify-center  items-start min-h-full py-8 px-4">
        <div className="w-full max-w-[650px] rounded-xl">{children}</div>
      </div>
    </div>
  );
}
