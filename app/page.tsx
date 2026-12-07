"use client"
import ServiceCard from "@/components/ServiceCard"
import AddServiceForm from "@/components/AddServiceForm"
import { allServices } from "@/data/services";
import { useState } from "react";
import { ServiceCardProps } from "@/components/ServiceCard"



const Home = () => {
  const [services, setServices] = useState<ServiceCardProps[]>(allServices);
  const [query, setQuery] = useState("");
  const [sorted, setSorted] = useState(false);

  const matching = services.filter((ServiceCardProps) =>
    ServiceCardProps.name.toLowerCase().includes(query.toLowerCase())
  );
  const shown = sorted
    ? [...matching].sort((a, b) => a.name.localeCompare(b.name))
    : matching;

  // const handleRemove = (id: number) => {
  //   setItems(items.filter((item) => item.id !== id));
  // };
  // const handleAdd = (name: string, quantity: number) => {
  //   const newItem = { id: Date.now(), name: name, quantity: quantity };
  //   setItems([...items, newItem]);
  // };
  // const handleClear = () => {
  //   setItems([]);
  // };
  const handleQueryChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setQuery(event.target.value);
  };

  const handleAdd = (name: string, description: string) => {
    const newService = { id: Date.now(), name: name, description: description };
      setServices([...services, newService]);
  };

  return(
    <main>
      <div className="flex mt-4">
        <input
          type="text"
          value={query}
          onChange={handleQueryChange}
          placeholder="Search Services"
          className="flex-1 rounded-lg border border-slate-300 px-4 py-2 mx-3
          text-slate-900 focus:border-blue-500
          focus:outline-none"
        />
      </div>
      <div className=" mx-5 grid grid-cols-1 grid-rows-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {shown.map((service) => (
            <ServiceCard
            key={service.id}
            id={service.id}
            name={service.name}
            description={service.description}
            />
          ))}
      </div>

      {/* Should only be seen and usable to adminstrators */}
      <AddServiceForm onAdd={handleAdd}/>
    </main>
  );
};

export default Home;