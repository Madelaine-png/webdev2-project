import Link from "next/link";

export interface TimeSlotProps {
  id: number;
  date: string;
  time: string;
  onRemove: (id: number) => void;
}

const TimeSlot = ({id, date, time, onRemove}: TimeSlotProps) => {
  const handleRemove = () => {
    if (time === "") {
      return;
    }
    onRemove(id);
  };
  return(
    <main>
      <div className="flex-1 bg-blue-300 rounded-2xl shadow-md p-6">
        <h2 className="text-lg font-bold">
          {date}
        </h2>
        <h3 className="text-lg font-semibold">
          {time}
        </h3>

        
        <Link href={"/"}>
        <button
          onClick={handleRemove}
          className="rounded-lg bg-violet-400 font-semibold px-3 py-2 mt-3 hover:bg-violet-600">
          Book Service
        </button>
            
        </Link>
      </div>
    </main>
  )
}

export default TimeSlot;