import React from "react";
import Heading from "../Services/Heading";
import Img1 from "../../assets/blogs/blog-1.jpg";
import Img2 from "../../assets/blogs/blog-2.jpg";
import Img3 from "../../assets/blogs/blog-3.jpg";

const BlogData = [
  {
    title: "How to choose perfect smartwatch",
    subtitle:
      "Learn how to select a smartwatch based on features, battery life, and compatibility. Discover tips to find the best balance between style, performance, and budget.",
    published: "Jan 28, 2026 by Dilshad",
    image: Img1,
    aosDelay: "0",
  },
  {
    title: "How to choose perfect gadget",
    subtitle:
      "Understand key factors like performance, durability, and usability before buying any gadget. Make smart decisions by comparing features and long-term value.",
    published: "Jan 28, 2026 by Satya",
    image: Img2,
    aosDelay: "200",
  },
  {
    title: "How to choose perfect VR headset",
    subtitle:
      "Explore important aspects like display quality, comfort, and tracking performance. Choose a VR headset that delivers an immersive and smooth experience.",
    published: "Jan 28, 2026 by Sabir",
    image: Img3,
    aosDelay: "400",
  },
];

const Blogs = () => {
  return (
    <div className="my-12">
      <div className="container-custom">
        <Heading title="Recent News" subtitle="Explore Our Blogs" />

        {/* blogs section  */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 gap-y-8 sm:gap-4 md:gap-7">
          {/* Blog card  */}
          {BlogData.map((data) => (
            <div
              data-aos="fade-up"
              data-aos-delay={data.aosDelay}
              key={data.title}
              className="bg-white dark:bg-gray-900"
            >
              {/* image section  */}
              <div className="overflow-hidden rounded-2xl mb-2">
                <img
                  className="w-full h-55 object-cover rounded-lg hover:scale-105 duration-500"
                  src={data.image}
                  alt=""
                />
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 dark:text-gray-300">
                  {data.published}
                </p>
                <p className="font-bold line-clamp-1">{data.title}</p>
                <p className="line-clamp-3 text-sm text-gray-600 dark:text-gray-400">
                  {data.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
