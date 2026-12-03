import { useState } from "react";

export function useBookingSelection() {
  const [selectedShowtime, setSelectedShowtime] = useState(null);

  function selectShowtime(movie, time) {
    setSelectedShowtime({ movie, time });
  }

  function clearShowtime() {
    setSelectedShowtime(null);
  }

  return {
    selectedShowtime,
    selectShowtime,
    clearShowtime,
  };
}
