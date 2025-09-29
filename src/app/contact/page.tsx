"use client";
import Image from "next/image";

export default function Contact() {
  return (
    <section className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-4xl font-bold text-cyan-400">Contact Us</h2>
        <p className="mt-4 text-gray-300">
          Reach out to the SpaceXplore team for astronomy updates, collaborations, or inquiries.
        </p>
        <form className="mt-6 space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-3 bg-black/70 border border-gray-700 rounded-lg" />
          <input type="email" placeholder="Your Email" className="w-full p-3 bg-black/70 border border-gray-700 rounded-lg" />
          <textarea placeholder="Your Message" className="w-full p-3 bg-black/70 border border-gray-700 rounded-lg h-32"></textarea>
          <button type="submit" className="bg-cyan-500 text-black px-6 py-3 rounded-lg shadow hover:bg-cyan-400">
            Send Message
          </button>
        </form>
      </div>
      <div className="flex justify-center">
        <Image src="/contact.jpg" alt="Contact" width={600} height={400} className="rounded-lg shadow-lg" />
      </div>
    </section>
  );
}
