"use client";

import { useState, useEffect } from "react";
import { usePathname } from "@/i18n/routing";

export function useHeroVisibility() {
  const pathname = usePathname();
  const [isOverHero, setIsOverHero] = useState(pathname === "/");

  useEffect(() => {
    const updateVisibility = () => {
      const hero = document.getElementById("hero-video");

      setIsOverHero(
        pathname === "/" &&
        hero !== null &&
        hero.getBoundingClientRect().bottom > 150
      );
    };

    updateVisibility();

    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [pathname]);

  return isOverHero;
}