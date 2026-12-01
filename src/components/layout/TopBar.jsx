"use client";

import { usePathname } from "next/navigation";
import { MOQ_STANDARD_TEXT } from "@/lib/site-config";

export function TopBar() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }

  return (
    <div className="topbar">
      <div className="topbar__track">
        <span>Modern Fashion Manufacturer & Exporter Worldwide</span>
        <span>Custom Knitted and Woven Garments</span>
        <span>Private Label and OEM Development</span>
        <span>{MOQ_STANDARD_TEXT}</span>
        <span>Worldwide Export Support</span>
      </div>
    </div>
  );
}
