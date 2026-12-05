import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    const refreshTimer = window.setTimeout(() => AOS.refreshHard(), 250);
    return () => window.clearTimeout(refreshTimer);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
