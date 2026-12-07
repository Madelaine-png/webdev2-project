"use client";

import { useState } from "react";

interface AddServiceFormProps {
onAdd: (name: string, description: string) => void;
}

const AddServiceForm = ({ onAdd }: AddServiceFormProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setName(event.target.value);
    };
    const handleDescriptionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setDescription(event.target.value);
    };

    const handleClick = () => {
      if (name === "") {
        return;
      }
      onAdd(name, description);
        setName("");
        setDescription("");
    };
  
  return(
    <div className=" p-5 flex gap-3">
      <input
        type="text"
        value={name}
        onChange={handleNameChange}
        placeholder="Service Name"
        className="flex-1 rounded-lg border border-slate-300 px-4 py-2
         text-slate-900 focus:border-blue-500 focus:outline-none"
      />
      <input
        type="text"
        value={description}
        onChange={handleDescriptionChange}
        placeholder="Service Description"
        className="flex-2 w-20 rounded-lg border border-slate-300 px-4 py-2
         text-slate-900 focus:border-blue-500 focus:outline-none"
      />
      <button
        onClick={handleClick}
        className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white
         hover:bg-blue-700 transition cursor-pointer"
      >
          Add Service
      </button>
    </div>
  )
}

export default AddServiceForm;