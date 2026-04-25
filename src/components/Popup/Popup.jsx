import React from "react";
import { IoMdCloseCircleOutline } from "react-icons/io";
import Button from "../Shared/Button";

const Popup = ({ orderPopup, handleOrderPopup }) => {
  return (
    <>
      {orderPopup && (
        <div>
          <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
            <div className="w-100 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-8 shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 rounded-xl ">
              {/* header section  */}
              <div className="flex items-center justify-between ">
                <h1 className="font-bold text-2xl">Order Now</h1>
                <div>
                  <IoMdCloseCircleOutline
                    className="text-2xl cursor-pointer hover:text-primary hover:scale-115 transition duration-400"
                    onClick={handleOrderPopup}
                  />
                </div>
              </div>
              {/* form section  */}
              <div className="mt-5">
                <input type="text" placeholder="Name" className="form-input" />
                <input
                  type="email"
                  placeholder="Email"
                  className="form-input"
                />
                <input
                  type="text"
                  placeholder="Address"
                  className="form-input"
                />
                <div className="flex justify-center mt-3">
                  <Button
                    text="Order Now"
                    bgColor={"bg-primary"}
                    textColor={"text-white"}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Popup;
