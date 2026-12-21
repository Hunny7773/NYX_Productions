"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function NyxLoader() {
  const pathname = usePathname();
  const [routeVisible, setRouteVisible] = useState(false);

  useEffect(() => {
    setRouteVisible(true);
    const timer = window.setTimeout(() => setRouteVisible(false), 420);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <>
    {routeVisible && <div className="route-wipe" aria-hidden="true"><span /></div>}
  </>;
}
