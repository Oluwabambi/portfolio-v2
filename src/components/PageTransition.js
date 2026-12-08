import { useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import AOS from "aos";
import About from "./About";
import Contact from "./Contact";
import Home from "./Home";
import Works from "./Works";
import { getRouteIndex } from "../constants/navRoutes";

const routeTree = (
  <>
    <Route path="/" element={<Home />} />
    <Route path="/about-me" element={<About />} />
    <Route path="/portfolio" element={<Works />} />
    <Route path="/contact" element={<Contact />} />
  </>
);

const PageTransition = () => {
  const location = useLocation();
  const [activeLocation, setActiveLocation] = useState(location);
  const [outgoingLocation, setOutgoingLocation] = useState(null);
  const [direction, setDirection] = useState("forward");
  const [enterActive, setEnterActive] = useState(false);
  const reduceMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (location.pathname === activeLocation.pathname) return;

    const from = getRouteIndex(activeLocation.pathname);
    const to = getRouteIndex(location.pathname);
    const nextDirection = to >= from ? "forward" : "back";

    if (reduceMotion.current) {
      setOutgoingLocation(null);
      setEnterActive(false);
      setActiveLocation(location);
      window.scrollTo(0, 0);
      window.setTimeout(() => AOS.refreshHard(), 40);
      return;
    }

    setDirection(nextDirection);
    setOutgoingLocation(activeLocation);
    setActiveLocation(location);
    setEnterActive(true);
    window.scrollTo(0, 0);
  }, [location, activeLocation]);

  const finishOutgoing = (event) => {
    if (event.target !== event.currentTarget) return;
    setOutgoingLocation(null);
  };

  const finishEnter = (event) => {
    if (event.target !== event.currentTarget) return;
    setEnterActive(false);
    AOS.refreshHard();
  };

  return (
    <div
      className={`page-transition-viewport${
        outgoingLocation ? " is-transitioning" : ""
      }`}
    >
      {outgoingLocation && (
        <div
          className={`page-layer page-layer--exit page-layer--${direction}`}
          onAnimationEnd={finishOutgoing}
          aria-hidden="true"
        >
          <Routes location={outgoingLocation}>{routeTree}</Routes>
        </div>
      )}

      <div
        className={`page-layer page-layer--active${
          enterActive ? ` page-layer--enter page-layer--${direction}` : ""
        }`}
        onAnimationEnd={enterActive ? finishEnter : undefined}
      >
        <Routes location={activeLocation}>{routeTree}</Routes>
      </div>
    </div>
  );
};

export default PageTransition;
