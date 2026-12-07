import Link from "next/link";

export interface ServiceCardProps {
  id: number;
  name: string;
  description: string;
}

const ServiceCard = ({ id, name, description}: ServiceCardProps) => {
  return(
  <main>
      <div className="flex-1 bg-blue-300 rounded-2xl shadow-md p-6">
        <h3 className="text-lg font-bold">
          {name}
        </h3>

        <p className="font-mono mx-3 my-2">
          {description}
        </p>

        
        <Link href={"/service/" + id}>
        <button
          className="rounded-lg bg-violet-400 font-semibold px-3 py-2 mt-3 hover:bg-violet-600">
          Book Service
        </button>
            
        </Link>
      </div>
  </main>
  )
}

export default ServiceCard;