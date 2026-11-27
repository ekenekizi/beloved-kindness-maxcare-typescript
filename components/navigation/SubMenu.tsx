"use client";

import type { NavigationItem } from "@/config/navigation";
import ActiveLink from "./ActiveLink";

function SubMenu({ id, items, isOpen, onNavigate }: {
  id: string;
  items: NonNullable<NavigationItem["submenu"]>;
  isOpen: boolean;
  onNavigate: () => void;
}) {
  return (
    <div
      id={id}
      hidden={!isOpen}
      className="absolute top-full left-0 w-64 pt-2"
    >
      <ul className="rounded-md bg-white p-2 shadow-lg">
        {items.map((item) => (
          <li key={item.path}>
            <ActiveLink
              href={`/${item.path.replace(/^\/+/, "")}`}
              onClick={onNavigate}
              className={({ isActive }) =>
                `block rounded-md px-4 py-3 transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-gray-700 hover:bg-primary/5 hover:text-primary focus-visible:bg-primary/5 focus-visible:text-primary"
                }`
              }
            >
              {item.label}
            </ActiveLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SubMenu;
