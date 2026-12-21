"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function NyxLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [routeVisible, setRouteVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 850);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    setRouteVisible(true);
    const timer = window.setTimeout(() => setRouteVisible(false), 420);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <>
    {visible && <div className="nyx-loader" role="status" aria-label="Loading NYX Productions"><div className="loader-mark"><span>NYX</span><i /></div><div className="loader-line"><span /></div></div>}
    {routeVisible && <div className="route-wipe" aria-hidden="true"><span /></div>}
  </>;
}
