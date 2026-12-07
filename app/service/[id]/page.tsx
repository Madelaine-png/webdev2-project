"use client"
import { useState } from "react";
import { timeSlots } from "@/data/timeSlots";
import TimeSlot from "@/components/TimeSlot"
import AddTimeSlotForm from "@/components/AddTimeSlotForm"

export interface TimeSlotProps {
  id: number;
  date: string;
  time: string;
}

const BookingPage = () => {
  const [timeSlot, setTimeSlot] = useState<TimeSlotProps[]>(timeSlots);

  const handleAdd = (time: string, date: string) => {
    const newTimeSlot = { id: Date.now(), date: date, time: time };
      setTimeSlot([...timeSlot, newTimeSlot]);
  };
  const handleRemove = (id: number) => {
    setTimeSlot(timeSlot.filter((slot) => slot.id !== id));
  };

  return(
    <main className="flex-column">
      <div className="flex mt-4 m-3">
        <h1 className="font-bold text-lg">
          Book Your Service
        </h1>
      </div>
      {/* <div className="mx-5">
        <h2 className="my-1 text-sm text-gray-500">
          Choose Your Date
        </h2>
        <input type="date"
          value={query}
          onChange={handleQueryChange}
          className="w-40 rounded-lg border p-2 text-gray-700"/>
      </div> */}
      <div className=" mx-5 grid grid-cols-1 grid-rows-1 sm:grid-cols-5 lg:grid-cols-9 gap-6 mt-10">
          {timeSlots.map((slot) => (
            <TimeSlot
            key={slot.id}
            id={slot.id}
            date={slot.date}
            time={slot.time}
            onRemove={handleRemove}
            />
          ))}
      </div>

      {/* Should only be seen and usable to adminstrators */}
      <AddTimeSlotForm onAdd={handleAdd}/>
    </main>
  )
}

export default BookingPage;