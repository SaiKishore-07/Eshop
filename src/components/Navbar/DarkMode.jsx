import React from "react";
import LightButton from "../../assets/website/light-mode-button.png";
import DarkButton from "../../assets/website/dark-mode-button.png";
const DarkMode = () => {
  const [theme, setTheme] = React.useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light",
  );
  const element = document.documentElement;
    // console.log(element);

    // set theme to localstorage and html element
    React.useEffect(() => {
        localStorage.setItem("theme", theme);
        if (theme === "dark") {
            element.classList.add("dark")
            element.classList.add("dark");
        } else {
            element.classList.remove("light")
            element.classList.remove("dark");
        }
    })
  return (
    <div className="relative hover:scale-115 transition duration-100">
      <img
        src={LightButton}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        alt=""
        className={`w-12 cursor-pointer absolute right-0 z-10 ${theme === "dark" ? "opacity-0" : "opacity-100"} transition-all duration-300`}
      />
      <img
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        src={DarkButton}
        alt=""
        className={`w-12 cursor-pointer `}
      />
    </div>
  );
};

export default DarkMode;
