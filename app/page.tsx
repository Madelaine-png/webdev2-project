"use client";

import { useEffect, useState } from "react";
import ServiceCard from "@/components/ServiceCard";
import AddServiceForm from "@/components/AddServiceForm";
import { ServiceCardProps } from "@/components/ServiceCard";
import { supabase } from "@/lib/supabase";

const Home = () => {
  const [services, setServices] = useState<ServiceCardProps[]>([]);
  const [query, setQuery] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (session) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .single();

        setIsAdmin(profile?.role === "admin");
      } else {
        setIsAdmin(false);
      }

      const response = await fetch("/api/services");
      if (response.ok) {
        const data = await response.json();
        setServices(data);
      }

      setLoading(false);
    };

    loadData();

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange(() => {
        loadData();
      });

    return () => subscription.unsubscribe();
  }, []);

  const handleAdd = async (
    name: string,
    description: string,
    price: number,
    duration: number
  ) => {
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      throw new Error("Please log in first.");
    }

    const response = await fetch("/api/services", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        name,
        description,
        price,
        duration_minutes: duration,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Could not add service.");
    }

    setServices((previous) => [...previous, result]);
  };

  const matching = services.filter((service) =>
    service.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main>
      <div className="flex mt-4">
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Services"
          className="flex-1 rounded-lg border border-slate-300 px-4 py-2 mx-3 text-slate-900 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {loading ? (
        <p className="mx-5 mt-10">Loading services...</p>
      ) : (
        <div className="mx-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {matching.map((service) => (
            <ServiceCard
              key={service.id}
              id={service.id}
              name={service.name}
              description={service.description}
            />
          ))}
        </div>
      )}

      {isAdmin && <AddServiceForm onAdd={handleAdd} />}
    </main>
  );
};

export default Home;
