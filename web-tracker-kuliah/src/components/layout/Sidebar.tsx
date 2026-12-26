"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const menu = [
  { href: "/", label: "Dashboard" },
  { href: "/mata-kuliah", label: "Mata Kuliah" },
  { href: "/tugas", label: "Tugas" },
  { href: "/materi", label: "Materi" },
  { href: "/jadwal", label: "Jadwal" },
];

export function Sidebar({ footer }: { footer: ReactNode }) {
  const pathname = usePathname();

  return (
    <aside className="flex w-full flex-col gap-4 border-b border-gray-200 bg-white p-4 md:min-h-screen md:w-60 md:border-b-0 md:border-r">
      <p className="text-lg font-semibold text-gray-900">Tracker Kuliah</p>

      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {menu.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-md px-3 py-2 text-sm ${
                isActive
                  ? "bg-gray-900 font-medium text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="md:mt-auto">{footer}</div>
    </aside>
  );
}