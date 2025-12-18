"use client";
import { TiTick } from "react-icons/ti";

const categories = [
  {
    title: "Videos Footages",
    img: "/category-1.png",
    alt: "Video Footages",
  },
  {
    title: "Photos",
    img: "/category-2.png",
    alt: "Photos",
  },
  {
    title: "Illustrations",
    img: "/category-3.png",
    alt: "Illustrations",
  },
  {
    title: "Vectors",
    img: "/category-4.png",
    alt: "Vectors",
  },
];

const features = [
  "High quality video & templates",
  "High quality Photos",
  "High quality Vectors & Illustration",
];

export default function StockImages() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-10">
        {/* Text Section */}
        <div className="flex flex-col justify-center">
          <h4 className="text-3xl font-bold mb-4">All the stock you need</h4>
          <p className="mb-4">
            Traditional stock sites limit content with a pay-per-clip model – gives you unlimited downloads so you can create more.
          </p>
          <ul className="flex flex-col gap-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <TiTick className="text-green-500 w-6 h-6" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div key={cat.title} className="relative group overflow-hidden rounded-lg shadow-lg">
              <img
                src={cat.img}
                alt={cat.alt}
                className="w-full sm:h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 flex flex-row justify-between items-end p-4
                              md:flex-col md:justify-center md:items-center md:opacity-0 md:group-hover:opacity-100
                              transition-opacity duration-300 text-center">
                <h5 className="text-white font-semibold mb-0 md:mb-2">{cat.title}</h5>
                <button
                className="btn-secondary"
                >
                  Explore More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
