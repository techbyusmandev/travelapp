import React from "react";

export const getStartDates = function (trip) {
  const startMonth = new Date(trip.startDate).toLocaleString("en-US", {
    month: "long",
  });
  const startDate = new Date(trip.startDate).getDate();
  const endDate = new Date(trip.endDate).getDate();

  const endMonth = new Date(trip.endDate).toLocaleString("en-US", {
    month: "long",
  });
  const endYear = new Date(trip.endDate).getFullYear();
  return { startMonth, startDate, endMonth, endDate, endYear };
};
