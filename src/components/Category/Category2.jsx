import React from "react";
import Image1 from "../../assets/category/gaming.png";
import Image2 from "../../assets/category/vr.png";
import Image3 from "../../assets/category/speaker.png";
import Button from "../Shared/Button";

const Category2 = () => {
  return (
    <div className="py-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* first col  */}
          <div
            className="sm:col-span-2  py-10 pl-5 bg-linear-to-br from-gray-300/90 to-gray-100/70 text-white rounded-3xl 
          relative h-80 flex items-end"
          >
            <div>
              <div className="mb-4">
                <p className="mb-0.5 text-gray-600">Enjoy</p>
                <p className="text-2xl font-semibold mb-0.2 text-gray-600 opacity-40">
                  With
                </p>
                <p className="text-4xl xl:text-5xl font-bold opacity-30 text-gray-600 mb-5">
                  Console
                </p>
                <Button
                  text="Browse"
                  bgColor={"bg-white"}
                  textColor={"text-black"}
                />
              </div>
            </div>
            <img
              src={Image1}
              className="w-50 sm:w-60 absolute bottom-15 sm:bottom-10 left-45 sm:left-65"
              alt=""
            />
          </div>
          {/* second col  */}
          <div
            className="py-10 pl-5 bg-linear-to-br from-brand-green/90 to-brand-green/90 text-white rounded-3xl 
          relative h-80 flex items-end"
          >
            <div>
              <div className="mb-4">
                <p className="mb-0.5 text-white">Enjoy</p>
                <p className="text-2xl font-semibold mb-0.2 opacity-80">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-5">
                  Oculus
                </p>
                <Button
                  text="Browse"
                  bgColor={"bg-black"}
                  textColor={"text-brand-green"}
                />
              </div>
            </div>
            <img
              src={Image2}
              className="w-55 sm:w-45 absolute bottom-15 sm:bottom-25 left-40 sm:left-20"
              alt=""
            />
          </div>
          {/* third col  */}
          <div
            className="py-10 pl-5 bg-linear-to-br from-brand-blue/90 to-brand-blue/70 text-white rounded-3xl 
          relative h-80 flex items-end"
          >
            <div>
              <div className="mb-4">
                <p className="mb-0.5 text-gray-600">Enjoy</p>
                <p className="text-2xl font-semibold mb-0.2 opacity-80">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-40 mb-5">
                  Speakers
                </p>
                <Button
                  text="Browse"
                  bgColor={"bg-brand-blue"}
                  textColor={"text-white"}
                />
              </div>
            </div>
            <img
              src={Image3}
              className="w-55 sm:w-46 absolute bottom-15 sm:bottom-20 left-40 sm:left-20"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category2;
