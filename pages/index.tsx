
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="relative bg-[url('/world_map_translucent_rectangular.png')] bg-cover bg-center py-20">
        <div className="container mx-auto px-6 text-center bg-white/80 backdrop-blur-sm py-10 rounded-lg">
          <h1 className="text-3xl font-serif text-gray-700">SAVE THE DATE</h1>
          <h2 className="text-5xl font-bold text-rose-700 mt-4">We are getting married!</h2>
          <p className="mt-6 text-xl font-light">
            Ian Belfield Alexander & Lars Trygve
          </p>
          <p className="text-md text-gray-600 mt-2">Edinburgh, Scotland</p>
          <p className="text-md text-gray-600">1 & 2 September 2026</p>
          <p className="mt-4 text-sm italic text-gray-500">Invitation to follow</p>
        </div>
      </section>

      <section className="bg-rose-100 text-center py-10">
        <div className="text-2xl font-semibold tracking-wider">EDI</div>
        <div className="text-xl mt-1">1 & 2</div>
        <div className="text-xl">09/26</div>
        <div className="mt-4 text-3xl font-serif">I & LT</div>
        <div className="mt-4">
          <Image
            src="/flourish.png"
            alt="flourish"
            width={100}
            height={100}
            className="mx-auto"
          />
        </div>
      </section>
    </main>
  );
}
