export default function ClipStock() {
    return (
      <section className="free-stock-image min-h-[80vh] lg:py-[300px] py-[160px]">
        <div className="container mx-auto px-4 py-4 lg:py-0">
          <div className="flex flex-col lg:flex-row items-center lg:justify-between gap-8">
            {/* Text Section */}
            <div className="lg:w-1/2 flex flex-col items-center  text-center  py-4 lg:py-0">
              <h4 className="text-2xl lg:text-3xl text-white font-bold mb-4 uppercase">
                Free Stock Image of the week
              </h4>
              <p className="mb-6 text-footer lg:text-[14px]">
                Traditional stock sites limit content with a pay-per-clip
                model – gives you unlimited downloads so you can create more.
              </p>
              <button
                className="btn btn-primary "
              >
                Explore
              </button>
            </div>
  
            {/* Image Section */}
            <div className="lg:w-1/2 flex justify-center lg:justify-end order-2">
              <img
                src="/free-image.png"
                alt="Free Stock Image of the week"
                className="w-full max-w-md shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }
  