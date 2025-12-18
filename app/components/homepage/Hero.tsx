"use client";

export default function Hero() {
  return (
    <section className="relative w-full h-[70vh] sm:h-[80vh] md:h-[90vh] lg:h-[100vh]">
      {/* Background Image */}
      <img
        src="/bg-banner.jpg"
        alt="Banner"
        className="w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Overlay content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8">
        <h3 className="max-w-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 uppercase">
          Find the perfect stock asset for <br className="hidden sm:block" />
          your next creative project
        </h3>
        <p className="text-white max-w-lg text-base sm:text-lg md:text-xl lg:text-2xl mb-8">
          Discover a curated collection that will spark your creativity
          and help your messaging take a stand.
        </p>
      </div>

      {/* Bottom Free Trial Section */}
      <div className="absolute bottom-0 w-full bg-black py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left px-4 sm:px-6 md:px-8">
          <p className="text-white font-medium uppercase text-sm sm:text-base md:text-lg">
            Download 10 FREE images now with a risk-free trial.
          </p>
          <button
           
            className="btn-secondary text-lg px-5 uppercase"
          >
            Start Free Trial
          </button>
        </div>
      </div>
    </section>
  );
}
