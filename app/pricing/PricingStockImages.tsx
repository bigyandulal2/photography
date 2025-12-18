"use client";
export default function PricingStockImages() {
  return (
    <section className="relative w-full h-[70vh] sm:h-[80vh] md:h-[90vh] lg:h-[100vh]">
    {/* Background Image */}
    <img
      src="/bg-banner.jpg"
      alt="Banner"
      className="w-full h-full object-cover"
    />

     {/* Dark overlay */}
    <div className="absolute inset-0 bg-black/20"></div> 

    {/* Overlay content */}
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8">
      <h3 className="max-w-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 uppercase">    
     Get the ideal image plan for your projects 
      </h3>
      <p className="text-white max-w-lg text-base sm:text-lg md:text-xl lg:text-2xl mb-8">
      Access over 350 million images with 101,000 new images added every day.
      </p>
    </div>

  </section>
  )
}
