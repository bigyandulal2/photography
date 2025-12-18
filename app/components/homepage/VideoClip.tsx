"use client";
import { useState, useRef } from "react";
import { LuCirclePlay } from "react-icons/lu";

export default function VideoClip() {
  const [open, setOpen] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const closeModal = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setOpen(false);
  };

  return (
    <section className=" py-6 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Thumbnail */}
        <div className="relative center-flex">
          <button
            onClick={() => setOpen(true)}
            className="absolute inset-0 center-flex z-10 cursor-pointer"
          >
            <LuCirclePlay
              size={70}
              className="text-white hover:scale-110 transition-transform"
            />
          </button>

          <img
            src="/video.png"
            alt="Play Video"
            className="max-w-full"
          />
        </div>

        {/* Modal */}
        {open && (
          <div
            className="fixed inset-0 z-50 center-flex bg-black/80 px-4"
            onClick={closeModal}
          >
            <div
              className="relative w-full max-w-5xl"
              onClick={(e: React.MouseEvent<HTMLDivElement>) =>
                e.stopPropagation()
              }
            >
              <button
                onClick={closeModal}
                className="absolute -top-10 right-0 text-white text-3xl hover:text-primary cursor-pointer"
              >
                ✕
              </button>

              <video
                ref={videoRef}
                src="https://yootheme.com/site/images/media/yootheme-pro.mp4"
                controls
                autoPlay
                className="w-full rounded-lg shadow-xl"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
