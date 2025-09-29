"use client";
import Image from "next/image";

export default function Discoveries() {
  return (
    <section className="container mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-cyan-400 text-center mb-10">Latest Discoveries</h2>
      <div className="bg-black/70 p-6 rounded-lg shadow-xl text-center">
        <Image src="/discoveries.jpg" alt="Discovery" width={800} height={400} className="rounded-lg mx-auto" />
        <h3 className="mt-6 text-2xl font-semibold">New Exoplanets Found</h3>
        <p className="mt-4 text-gray-300">
          Scientists have discovered Earth-like planets orbiting distant stars, opening the door to
          possibilities of life beyond.
        </p>
      </div>
    </section>
  );
}
