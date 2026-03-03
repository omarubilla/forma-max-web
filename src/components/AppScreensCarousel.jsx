import { useEffect, useState } from "react";

const screens = [
  "/img/FormaMax_Screenshot1.png",
  "/img/ElisXRAppScreen.png",
  "/img/formaxx_web1.png",
  "/img/formamax_appstore.png",
];

const AppScreensCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % screens.length);
    }, 3500);

    return () => clearInterval(intervalId);
  }, []);

  const goPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + screens.length) % screens.length);
  };

  const goNext = () => {
    setCurrentSlide((prev) => (prev + 1) % screens.length);
  };

  return (
    <section className="bg-black px-5 py-24 text-blue-50 sm:px-10">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-circular-web text-lg">App Screens</p>
        <p className="mt-2 max-w-md font-circular-web text-lg opacity-60">
          Swipe through the Forma Max experience.
        </p>

        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            className="rounded-full border border-white/30 px-4 py-2 text-xs uppercase"
          >
            Prev
          </button>

          <div className="relative w-[260px] overflow-hidden rounded-3xl border border-white/20 bg-black/20 p-2 sm:w-[300px]">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {screens.map((screen) => (
                <img
                  key={screen}
                  src={screen}
                  alt="App screen"
                  className="h-[520px] w-full shrink-0 rounded-2xl object-cover"
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={goNext}
            className="rounded-full border border-white/30 px-4 py-2 text-xs uppercase"
          >
            Next
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {screens.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              className={`h-2 w-2 rounded-full ${
                currentSlide === index ? "bg-blue-50" : "bg-blue-50/40"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppScreensCarousel;
