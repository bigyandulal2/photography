"use client";

import { useState } from "react";
import { FiDownload, FiUser } from "react-icons/fi";
import { RiArrowDropDownLine } from "react-icons/ri";
import { CiCirclePlus } from "react-icons/ci";
import ImageModal from "../components/ImageModal";

const sizes = [
  {
    label: "Large",
    pixels: "5410 × 3607",
    details: "45.8 × 30.5 cm • 300 DPI • JPEG",
  },
  {
    label: "Medium",
    pixels: "1000 × 667",
    details: "8.5 × 5.6 cm • 300 DPI • JPEG",
  },
  {
    label: "small",
    pixels: "1000 × 667",
    details: "8.5 × 5.6 cm • 300 DPI • JPEG",
  },
];

export default function ImageDescription() {
  const [open, setOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-start">
          {/* IMAGE */}
          <div
            className={`flex relative ${
              open ? "justify-start" : "justify-center"
            } items-start`}
          >
            <img
              src="/image-1.png"
              alt="Preview"
              className="rounded-lg max-w-full max-h-[400px] object-contain cursor-pointer"
             
            />
            <div
              className="bg-white rounded-full absolute bottom-2 right-2 p-2 cursor-pointer shadow-lg"
              onClick={() => setModalOpen(true)}
            >
              <CiCirclePlus size={40} />
            </div>
          </div>

          {/* DETAILS */}
          <div className="space-y-6 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 scroll-smooth">
            {/* SIZE SELECT */}
            <div>
              <p className="font-medium mb-2">Select size / format</p>
              <button
                onClick={() => setOpen(!open)}
                className="w-full text-left px-4 py-3 flex justify-between"
              >
                <div>
                  <strong className="text-primary">
                    Large • 5410 × 3607 pixels
                  </strong>
                  <p className="text-sm text-gray-500">
                    45.8 × 30.5 cm • 300 DPI • JPEG
                  </p>
                </div>
                <span
                  className={`inline-block transition-all duration-300 ease-in-out ${
                    open ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <RiArrowDropDownLine size={40} />
                </span>
              </button>
                <div className={`border  mt-2 px-2 divide-y divide-footer/40 bg-footer/10 ${open?'h-[150px]' : 'h-0'} overflow-y-auto transition-all duration-300`}>
                  {sizes.map((s) => (
                    <button
                      key={s.label}
                      className="w-full text-left px-4 py-3 text-primary"
                    >
                      <strong>
                        {s.label} • {s.pixels} pixels
                      </strong>
                      <p className="text-sm text-[#666]">{s.details}</p>
                    </button>
                  ))}
                </div>
             
            </div>

            {/* SHARE */}
            <div className="flex justify-between items-center text-xl border-footer/20 border-b pb-4 font-bold">
              <span>Share:</span>
              <div className="sharethis-inline-share-buttons" />
            </div>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap gap-4">
              <button className="border border-primary px-5 py-3 text-primary center-flex gap-2 hover:text-white btn btn-secondary  uppercase text-lg font-bold">
                Download this photo <FiDownload />
              </button>

              <button className="border border-primary text-primary btn btn-secondary center-flex hover:text-white    px-6 gap-2 py-3 uppercase text-lg font-bold">
                Login <FiUser />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <ImageModal
        imageUrl="/image-1.png"
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
