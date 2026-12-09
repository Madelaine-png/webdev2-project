"use client";

import { useState } from "react";

interface AddServiceFormProps {
  onAdd: (
    name: string,
    description: string,
    price: number,
    duration: number
  ) => Promise<void>;
}

const AddServiceForm = ({ onAdd }: AddServiceFormProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (!name.trim() || !price || !duration) {
      setMessage("Please enter a name, price and duration.");
      return;
    }

    if (Number(price) <= 0 || Number(duration) <= 0 ||
        !Number.isInteger(Number(duration))) {
      setMessage("Enter a valid price and whole-number duration.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await onAdd(
        name.trim(),
        description.trim(),
        Number(price),
        Number(duration)
      );

      setName("");
      setDescription("");
      setPrice("");
      setDuration("");
      setMessage("Service added successfully!");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not add service."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 flex flex-wrap gap-3">
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Service Name"
        className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-900"
      />

      <input
        type="text"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Service Description"
        className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-900"
      />

      <input
        type="number"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        placeholder="Price ($)"
        min="0.01"
        step="0.01"
        className="w-28 rounded-lg border border-slate-300 px-4 py-2 text-slate-900"
      />

      <input
        type="number"
        value={duration}
        onChange={(event) => setDuration(event.target.value)}
        placeholder="Minutes"
        min="1"
        step="1"
        className="w-28 rounded-lg border border-slate-300 px-4 py-2 text-slate-900"
      />

      <button
        onClick={handleClick}
        disabled={loading}
        className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add Service"}
      </button>

      {message && (
        <p className="w-full text-sm text-slate-700">{message}</p>
      )}
    </div>
  );
};

export default AddServiceForm;
