import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const useAos = () => {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 40,
    });
  }, []);
};

export default useAos;
