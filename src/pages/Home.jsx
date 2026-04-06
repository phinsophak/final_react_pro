import React, { useEffect, useState } from "react";

const images = [
  "https://dlcdnwebimgs.asus.com/gain/1A296398-BDB2-4733-8F1B-BEA2813A5763/fwebp",
  "https://dlcdnwebimgs.asus.com/gain/6EAEEE43-331D-4D7B-BF36-5F2AD40B65BB/fwebp",
  "https://dlcdnwebimgs.asus.com/gain/95711EF8-2C4A-4A69-9AFB-3161CB5E2858/fwebp"
];

function Home() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  useEffect(() => {
  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % images.length);
  }, 2000);

  return () => clearInterval(interval);
}, []);

  return (
    <div className="">
      <div className="banner w-full bg-black mt-3">
        <div className="w-full relative">
          {/* Image */}
          <img
            src={images[current]}
            alt="slide"
            className="w-full object-cover transition-all duration-500"
          />

          {/* Left Button */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/50 text-white text-4xl px-3 py-1 rounded-full"
          >
            ‹
          </button>

          {/* Right Button */}
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/50 text-white text-4xl px-3 py-1 rounded-full"
          >
            ›
          </button>
        </div>
      </div>
      <div className="top-selling">
        <h2>Top Selling</h2>
      </div>
    </div>
  );
}

export default Home;
