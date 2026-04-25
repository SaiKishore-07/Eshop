import React from "react";
import { FaLocationArrow, FaMobileAlt } from "react-icons/fa";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa6";

const FooterLinks = [
  {
    title: "Home",
    link: "/#",
  },
  {
    title: "About",
    link: "/#about",
  },
  {
    title: "Contact",
    link: "/#contact",
  },
  {
    title: "Blog",
    link: "/#blog",
  },
];

const Footer = () => {
  return (
    <div className="dark:bg-gray-950">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 pb-20 pt-5">
          <div className="py-8 px-4">
            <a
              href="#"
              className="text-primary font-semibold tracking-widest text-2xl uppercase sm:text-3xl"
            >
              Eshop
            </a>
            <p className="text-gray-600 dark:text-white/70 pt-3">
              Eshop is your one-stop destination for the latest gadgets and
              electronics. We provide high-quality products with the best deals
              and seamless shopping experience.
            </p>
            <p className="text-gray-500 mt-4">Made with ❤️ by Eshop Team</p>
          </div>

          <div className="col-span-2 grid grid-cols-2 sm:grid-cols-3 md:pl-10 mt-1">
            <div className="py-8 px-4">
              <h1 className="text-xl font-bold sm:text-left mb-3">
                Important Links
              </h1>
              <ul className="space-y-2">
                {FooterLinks.map((data, index) => (
                  <li key={index}>
                    <a
                      href={data.link}
                      className="text-gray-600 font-medium hover:text-black dark:text-gray-400 dark:hover:text-white duration-300"
                    >
                      {data.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="py-8 px-4">
              <h1 className="text-xl font-bold sm:text-left mb-3">
                Quick Links
              </h1>
              <ul className="space-y-2">
                {FooterLinks.map((data, index) => (
                  <li key={index}>
                    <a
                      href={data.link}
                      className="text-gray-600 font-medium hover:text-black dark:text-gray-400 dark:hover:text-white duration-300"
                    >
                      {data.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="py-8 px-2 col-span-2 sm:col-auto">
              <h1 className="text-xl font-bold sm:text-left mb-3">Address</h1>
              <div>
                <div className="flex items-center gap-3">
                  <FaLocationArrow className="dark:text-gray-400" />
                  <p className="dark:text-gray-400 ">Chennai, Tamil Nadu</p>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <FaMobileAlt className="dark:text-gray-400" />
                  <p className="dark:text-gray-400">+91 9876543210</p>
                </div>

                <div className="flex items-center gap-3 mt-5">
                  <a href="#">
                    <FaInstagram className="text-3xl hover:text-primary duration-300" />
                  </a>
                  <a href="#">
                    <FaFacebook className="text-3xl hover:text-primary duration-300" />
                  </a>
                  <a href="#">
                    <FaWhatsapp className="text-3xl hover:text-primary duration-300" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center py-4 border-t border-gray-300 dark:border-gray-700">
        <p className="text-lg text-gray-500">
          © {new Date().getFullYear()} Eshop. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
