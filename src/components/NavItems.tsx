"use client";
import { NAV_ITEMS } from "@/lib/constants";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavItems = () => {
  const pathName = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return pathName === "/";
    return pathName.startsWith(path);
  };

  return (
    <ul className="flex flex-col sm:flex-row p-2 gap-3 sm:gap-10 font-medium">
      {NAV_ITEMS.map((x, idx) => (
        <li key={idx}>
          <Link
            href={x.href}
            className={clsx(
              "hover:text-yellow-500 transition-colors",
              isActive(x.href) ? "text-gray-100" : ""
            )}>
            {x.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavItems;
