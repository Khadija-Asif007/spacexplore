"use client";
import Image from "next/image";

export default function Planets() {
  return (
    <section className="container mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-cyan-400 mb-10 text-center">Planets in Our Solar System</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {["Mercury", "Mars", "Jupiter"].map((planet, i) => (
          <div key={i} className="bg-black/70 p-6 rounded-xl shadow-lg hover:shadow-cyan-500 transition">
            <Image src="/planet.jpg" alt={planet} width={400} height={250} className="rounded-lg" />
            <h3 className="mt-4 text-xl font-semibold">{planet}</h3>
            <p className="mt-2 text-gray-300">
              {planet} is one of the fascinating worlds in our solar system.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
