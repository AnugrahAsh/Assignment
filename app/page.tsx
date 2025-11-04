"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  LayoutGrid,
  Plus,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const IMAGE_URL =
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=600";

export default function Page() {
  const [activeTab, setActiveTab] = useState<
    "about" | "experiences" | "recommended"
  >("about");
  const [images, setImages] = useState<string[]>([
    IMAGE_URL,
    IMAGE_URL,
    IMAGE_URL,
  ]);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const addImage = () => setImages((prev) => [...prev, IMAGE_URL]);

  const nextSlide = () =>
    setCarouselIndex((i) => Math.min(i + 1, Math.max(0, images.length - 3)));

  const prevSlide = () => setCarouselIndex((i) => Math.max(i - 1, 0));

const NavTab = ({
  label,
  id,
}: {
  label: string;
  id: "about" | "experiences" | "recommended";
}) => {
  const isActive = activeTab === id;
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      onClick={() => setActiveTab(id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileTap={{ scale: 0.97 }}
      className={`relative px-10 py-2.5 rounded-lg font-medium text-lg transition-all duration-300 
        ${isActive ? "text-white" : "text-neutral-400 hover:text-white"}`}
    >
      {isActive && (
        <motion.div
          layoutId="activeTabBg"
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
         className="absolute inset-0 rounded-2xl bg-[#28292f]
           shadow-[0_10px_80px_30px_rgba(0,0,0,0.75)]"

        />
      )}

      <AnimatePresence>
        {hovered && (
          <motion.div
            key="glare"
            initial={{ x: "-120%", opacity: 0.2 }}
            animate={{ x: "120%", opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-400/20 to-transparent"
          />
        )}
      </AnimatePresence>

      <span className="relative z-10">{label}</span>
    </motion.button>
  );
};

  const CardIcons = () => (
    <div className="flex flex-col gap-20 p-5 text-neutral-500">
      <HelpCircle className="w-5 h-5" />
      <LayoutGrid className="w-5 h-5" />
    </div>
  );

  return (
    <>
      <style>
        {`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #555;
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #777;
          }
          .custom-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: #555 transparent;
          }
        `}
      </style>

      <div className="flex justify-end items-center min-h-screen px-12 py-10 bg-[#14161a] text-white">
        <div className="flex flex-col gap-10 w-[45%]">
          {/* ----------- Static Tabs Card ----------- */}
          <div className="flex w-full rounded-2xl bg-[#363C43] shadow-lg">
            <CardIcons />

            <div className="flex-grow p-5 pl-0">
              <div className="mb-4 flex items-center">
                <nav
                  className="flex items-center justify-between bg-[#1a1b1e] p-1 rounded-2xl space-x-2 w-full
             shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),_0_2px_8px_rgba(0,0,0,0.6)]
             overflow-hidden relative"
  style={{ overflow: "visible" }}
                >
                  <NavTab label="About Me" id="about" />
                  <NavTab label="Experiences" id="experiences" />
                  <NavTab label="Recommended" id="recommended" />
                </nav>
              </div>

              {/* ----------- Static Content ----------- */}
              <div className="custom-scrollbar h-40 overflow-y-auto pr-4 text-neutral-300">
                <motion.div
                  key="static"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>
                    Hello! I’m Dave, your sales rep from Salesforce.  
                    These tabs are now static — click them to activate, but the content
                    doesn’t change. Perfect if you want a clean UI demo or placeholder
                    interaction.  
                    <br />
                    <br />
                    I was born and raised in Albany, NY, and have been living in Santa Carla for the past 10 years with my wife Tiffany and our twin daughters, Emma and Ella. My mornings are usually family time — 9–10 AM is my no-meeting hour.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* ----------- Gallery Card ----------- */}
          <div className="flex w-full rounded-2xl bg-[#363C43] shadow-lg">
            <CardIcons />

            <div className="flex-grow p-5 pl-0 overflow-hidden">
              <div className="mb-4 flex items-center justify-between">
                <div className="px-10 py-2.5 rounded-2xl bg-black text-lg font-medium">
                  Gallery
                </div>

                <div className="flex items-center space-x-2 mr-10">
                  <button
                    onClick={addImage}
                    className="flex items-center space-x-2 px-4 py-3 mr-5 text-xs font-bold rounded-2xl
                               bg-neutral-500/30 text-white transition hover:bg-neutral-500/50
                               shadow-[0_2px_10px_rgba(255,255,255,0.25)]"
                  >
                    <Plus className="w-4 h-4" />
                    <span>ADD IMAGE</span>
                  </button>

                  <button
                    onClick={prevSlide}
                    disabled={carouselIndex === 0}
                    className="p-2 rounded-full bg-neutral-800/60 hover:bg-neutral-800/90 
                               disabled:opacity-30 transition-all shadow-[0_2px_10px_rgba(255,255,255,0.25)]"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>

                  <button
                    onClick={nextSlide}
                    disabled={carouselIndex >= Math.max(0, images.length - 3)}
                    className="p-2 rounded-full bg-neutral-800/60 hover:bg-neutral-800/90
                               disabled:opacity-30 transition-all shadow-[0_2px_10px_rgba(255,255,255,0.25)]"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="relative w-full overflow-hidden">
                <div
                  className="flex transition-transform duration-300 ease-in-out"
                  style={{
                    transform: `translateX(-${carouselIndex * (100 / 3)}%)`,
                  }}
                >
                  {images.map((src, i) => (
                    <div key={i} className="w-1/3 flex-shrink-0 p-2">
                      <div
                        className="aspect-square w-full overflow-hidden rounded-lg 
                                      transition-all duration-300 ease-in-out
                                      hover:-rotate-3 hover:scale-105 hover:-translate-y-2"
                      >
                        <img
                          src={src}
                          alt={`Gallery item ${i + 1}`}
                          className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
