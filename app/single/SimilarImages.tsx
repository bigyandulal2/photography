'use client';

import { IoMdCloudDownload } from "react-icons/io";
import { useState } from "react";
import ImageModal from "../components/ImageModal";

const similarImages = [
  "/image-2.png",
  "/image-5.png",
  "/image-3.png",
  "/image-4.png",
  "/image-2.png",
  "/image-5.png",
  "/image-3.png",
  "/image-4.png",
];

export default function SimilarImagesSection() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openModal = (src: string) => {
    setSelectedImg(src);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedImg(null); // Optional: clear selection
  };

  return (
    <>
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h4 className="text-3xl font-bold text-gray-800">Similar Images</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {similarImages.map((src, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                onClick={() => openModal(src)}
              >
                <img
                  src={src}
                  alt={`Hiker with backpack sitting on top of mountain - similar image ${index + 1}`}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                  <p className="text-white text-sm font-medium">
                    Hiker backpack sitting on top of mountain
                  </p>

                  <IoMdCloudDownload className="w-6 h-6 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImageModal
        isOpen={isOpen}
        onClose={closeModal}
        imageUrl={selectedImg || ""}
      />
    </>
  );
}