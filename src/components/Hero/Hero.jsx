import React from "react";
import SliderImport from "react-slick";
import Image1 from "../../assets/hero/headphone.png";
import Image2 from "../../assets/category/vr.png";
import Image3 from "../../assets/category/macbook.png";
import Button from "../Shared/Button";

const Slider = SliderImport.default;

const HeroData = [
  {
    id: 1,
    img: Image1,
    subtitle: "Premium Sound",
    title: "Wireless",
    title2: "Headphones",
    description:
      "Wireless headphones deliver clear sound with deep bass and noise cancellation.They provide long battery life and comfortable ear cushioning for daily use. Best choice for music lovers who want both quality and convenience.",
  },
  {
    id: 2,
    img: Image2,
    subtitle: "Next Gen Tech",
    title: "Virtual Reality",
    title2: "Headset",
    description:
      "Virtual reality headset creates an immersive digital experience with 3D visuals.It enhances gaming, movies, and simulations with smooth performance.Ideal for users who want next-level interactive entertainment.",
  },
  {
    id: 3,
    img: Image3,
    subtitle: "Power & Style",
    title: "MacBook Pro",
    title2: "Laptop",
    description:
      "MacBook offers powerful performance with a sleek and lightweight design.It is perfect for coding, designing, and professional multitasking.Reliable battery life and macOS make it a top choice for developers.",
  },
];

const Hero = ({ handleOrderPopup }) => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true, // optional but useful
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };
  return (
    <div className="container-custom">
      <div className="hero-bg-color overflow-hidden rounded-3xl min-h-125 sm:min-h-150 flex items-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10 w-full">
          <Slider {...settings}>
            {HeroData.map((data) => (
              <div key={data.id}>
                <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-8">
                  {/* TEXT */}
                  <div
                    className="flex flex-col justify-center gap-4 sm:pl-3 sm:pt-0
                  text-center sm:text-left order-2 "
                  >
                    <h2
                      data-aos="zoom-out"
                      data-aos-duration="500"
                      data-aos-once="true"
                      className="text-md text-gray-500 dark:text-gray-400 tracking-wide -mb-2 "
                    >
                      {data.subtitle}
                    </h2>

                    <h1
                      data-aos="zoom-out"
                      data-aos-duration="500"
                      data-aos-once="true"
                      className="text-4xl -mb-4 sm:text-5xl lg:text-6xl font-bold leading-tight"
                    >
                      {data.title}
                    </h1>

                    <h1
                      data-aos="zoom-out"
                      data-aos-duration="500"
                      data-aos-once="true"
                      className="text-4xl uppercase sm:text-5xl lg:text-6xl font-bold text-primary"
                    >
                      {data.title2}
                    </h1>

                    <p
                      data-aos="zoom-out"
                      data-aos-duration="500"
                      data-aos-once="true"
                      className="text-gray-600 dark:text-gray-400 mt-3 text-md sm:text-base leading-relaxed max-w-md mx-auto sm:mx-0"
                    >
                      {data.description}
                    </p>

                    <div
                      data-aos="zoom-in"
                      data-aos-duration="500"
                      data-aos-once="true"
                    >
                      <Button
                        text="Shop By Cart"
                        bgColor="bg-primary"
                        textColor="text-white"
                        handler={handleOrderPopup}
                      />
                    </div>
                  </div>

                  {/* IMAGE */}
                  <div
                    data-aos="zoom-in"
                    data-aos-duration="500"
                    data-aos-once="true"
                    className="flex justify-center items-center w-75 h-75 sm:w-112.5 sm:h-112.5 sm:scale-105 lg:scale-110 object-contain mx-auto drop-shadow-[-8px_4px_6px_rgba(0,0,0,0.4) relative z-40]"
                  >
                    <img src={data.img} alt={data.title} className="hero-img" />
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Hero;
