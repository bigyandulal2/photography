"use client";

const packagesData = [
  { id: 1, title: "Travel Packages", price: 100, img: "/category-1.png" },
  { id: 2, title: "Corporate Package", price: 100, img: "/category-2.png" },
  { id: 3, title: "Holidays Package", price: 100, img: "/category-5.png" },
  { id: 4, title: "Festival Package", price: 100, img: "/category-6.png" },
];

export default function Packages() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4 relative ">
        <h4 className="text-center text-2xl font-bold mb-8 uppercase">
          Browse Popular Packages
        </h4>
    
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {packagesData.map((pkg) => (
            <div key={pkg.id} className="relative  overflow-hidden  shadow-lg">
              <img
                src={pkg.img}
                alt={pkg.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
                    {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>
              <div className="absolute top-2 right-0 transition-opacity duration-300 flex flex-col justify-center items-center text-white">
                <span className=" px-3 py-1 rounded-full text-sm mb-2">
                  Starting at Price <strong className="bg-red-600 p-2 mx-1 hover:rotate-90 cursor-pointer">  Rs.{pkg.price}   </strong>
                </span>
             
              </div>
              <h5 className="absolute bottom-2 left-2 mx-2 uppercase  text-sm font-bold text-white">{pkg.title}</h5>
            </div>
          ))}
          
        </div>
      
      </div>
    </section>
  );
}
