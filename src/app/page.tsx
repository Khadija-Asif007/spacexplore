"use client";
import Image from "next/image";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center h-[90vh] text-center px-6">
      <h2 className="text-5xl font-bold text-cyan-400 drop-shadow-lg animate-pulse">
        Explore the Wonders of Space
      </h2>
      <p className="mt-6 max-w-2xl text-lg text-gray-300">
        From planets to galaxies far beyond — SpaceXplore brings the cosmos closer to you.
      </p>
      <div className="mt-10">
        <Image
          src="/home.jpg"
          alt="Space"
          width={400}
          height={250}
          className="rounded-lg shadow-2xl animate-bounce"
        />
      </div>
    </section>
  );
}
