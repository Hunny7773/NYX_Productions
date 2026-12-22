"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function NyxLoader() {
  const pathname = usePathname();
  const [routeVisible, setRouteVisible] = useState(false);
  const previousPath = useRef(pathname);
  const hideTimer = useRef<number | null>(null);
  const fallbackTimer = useRef<number | null>(null);

  useEffect(() => {
    const clearHideTimer = () => {
      if (hideTimer.current !== null) window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    };
    const startNavigation = () => {
      setRouteVisible(true);
      if (fallbackTimer.current !== null) window.clearTimeout(fallbackTimer.current);
      fallbackTimer.current = window.setTimeout(() => setRouteVisible(false), 8000);
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download")) return;
      let destination: URL;
      try { destination = new URL(link.href, window.location.href); } catch { return; }
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
      clearHideTimer();
      startNavigation();
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearHideTimer();
      if (fallbackTimer.current !== null) window.clearTimeout(fallbackTimer.current);
    };
  }, []);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (fallbackTimer.current !== null) window.clearTimeout(fallbackTimer.current);
    setRouteVisible(true);
    hideTimer.current = window.setTimeout(() => setRouteVisible(false), 220);
    return () => {
      if (hideTimer.current !== null) window.clearTimeout(hideTimer.current);
    };
  }, [pathname]);

  return routeVisible ? <div className="route-wipe" role="progressbar" aria-label="Loading page" aria-valuemin={0} aria-valuemax={100}><span /></div> : null;
}
