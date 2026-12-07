"use client";

import { useState } from "react";

interface AddServiceFormProps {
  onAdd: (time: string, date: string) => void;
}

const AddTimeSlotForm = ({ onAdd }: AddServiceFormProps) => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

    const handleTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTime(event.target.value);
    };
    const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setDate(event.target.value);
    };

    const handleClick = () => {
      if (time === "") {
        return;
      }
      onAdd(time, date);
        setTime("");
        setDate("");
    };
  
  return(
    <div className=" p-5 flex gap-3">
      <input type="date"
          value={date}
          onChange={handleDateChange}
          className="w-40 rounded-lg border p-2 text-gray-700"/>
      <input
        type="time"
        value={time}
        onChange={handleTimeChange}
        className="flex-2 w-20 rounded-lg border border-slate-300 px-4 py-2
         text-slate-900 focus:border-blue-500 focus:outline-none"
      />
      <button
        onClick={handleClick}
        className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white
         hover:bg-blue-700 transition cursor-pointer"
      >
          Add Time Slot
      </button>
    </div>
  )
}

export default AddTimeSlotForm;