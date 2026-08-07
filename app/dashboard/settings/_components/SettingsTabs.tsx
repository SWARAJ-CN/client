"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { tabs } from "../_config/tabs";

export default function SettingsTabs() {
  const pathname = usePathname();

  return (
    <div className="flex gap-3 border-b pb-4">
      {tabs.map((tab) => (
        <Link
          key={tab.slug}
          href={`/dashboard/settings/${tab.slug}`}
          className={
            pathname.endsWith(tab.slug)
              ? "font-bold text-blue-600"
              : "text-gray-500"
          }
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}