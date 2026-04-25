import React from "react";
import Image1 from "../../assets/category/earphone.png";
import Image2 from "../../assets/category/watch.png";
import Image3 from "../../assets/category/macbook.png";
import Button from "../Shared/Button";

const Category = () => {
  return (
    <div className="py-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* first col  */}
          <div
            className="py-10 pl-5 bg-linear-to-br from-black/90 to-black/70 text-white rounded-3xl 
          relative h-80 flex items-end"
          >
            <div>
              <div className="mb-4">
                <p className="mb-0.5 text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold mb-0.2 opacity-80">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-5">
                  Earphone
                </p>
                <Button
                  text="Browse"
                  bgColor={"bg-primary"}
                  textColor={"text-white"}
                />
              </div>
            </div>
            <img
              src={Image1}
              className="w-[320px] absolute bottom-0 left-20 sm:left-0"
              alt=""
            />
          </div>
          {/* second col  */}
          <div
            className="py-10 pl-5 bg-linear-to-br from-brand-yellow to-brand-yellow/70 text-white rounded-3xl 
          relative h-80 flex items-end"
          >
            <div>
              <div className="mb-4">
                <p className="mb-0.5 text-gray-600">Enjoy</p>
                <p className="text-2xl font-semibold mb-0.2 opacity-80">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-40 mb-5">
                  Gadget
                </p>
                <Button
                  text="Browse"
                  bgColor={"bg-black"}
                  textColor={"text-brand-yellow"}
                />
              </div>
            </div>
            <img
              src={Image2}
              className="w-[320px] absolute bottom-10 sm:bottom-19 left-35 sm:left-16"
              alt=""
            />
          </div>
          {/* third col  */}
          <div
            className="sm:col-span-2  py-10 pl-5 bg-linear-to-br from-primary/90 to-primary/70 text-white rounded-3xl 
          relative h-80 flex items-end"
          >
            <div>
              <div className="mb-4">
                <p className="mb-0.5 text-gray-800">Enjoy</p>
                <p className="text-2xl font-semibold mb-0.2 opacity-80">With</p>
                <p className="text-4xl xl:text-5xl font-bold opacity-40 mb-5">
                  Laptop
                </p>
                <Button
                  text="Browse"
                  bgColor={"bg-white"}
                  textColor={"text-primary"}
                />
              </div>
            </div>
            <img
              src={Image3}
              className="w-70 sm:w-75 absolute bottom-5 sm:bottom-0 left-32 sm:left-55"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
