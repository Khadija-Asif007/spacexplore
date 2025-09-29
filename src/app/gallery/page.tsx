"use client";
import Image from "next/image";

export default function Gallery() {
  return (
    <section className="container mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-cyan-400 text-center">Space Gallery</h2>
      <div className="grid md:grid-cols-2 gap-8 mt-10">
        <Image src="/gallery1.jpg" alt="Galaxy" width={500} height={300} className="rounded-lg shadow-lg hover:scale-105 transition" />
        <Image src="/gallery2.jpg" alt="Nebula" width={600} height={400} className="rounded-lg shadow-lg hover:scale-105 transition" />
      </div>
    </section>
  );
}
