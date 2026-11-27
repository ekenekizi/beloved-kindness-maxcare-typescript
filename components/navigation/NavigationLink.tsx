"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { NavigationItem } from "@/config/navigation";
import { isActiveRoute, toHref } from "@/lib/navigation";
import ActiveLink from "./ActiveLink";
import SubMenu from "./SubMenu";

function NavigationLink({ path, label, icon, submenu }: NavigationItem) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const submenuId = useId();
  const pathname = usePathname();

  const Icon = icon;
  const absolutePath = toHref(submenu?.[0]?.path ?? path);

  const isSubmenuActive = submenu?.some((item) =>
    isActiveRoute(pathname, toHref(item.path)),
  );

  useEffect(() => {
    if (!isOpen) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center"
      onPointerEnter={(event) => {
        if (submenu && event.pointerType === "mouse") setIsOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setIsOpen(false);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          setIsOpen(false);
          toggleRef.current?.focus();
        }
        if (event.key === "ArrowDown" && submenu && (event.target === toggleRef.current || event.target === containerRef.current?.querySelector("a"))) {
          event.preventDefault();
          setIsOpen(true);
          requestAnimationFrame(() => {
            containerRef.current?.querySelector<HTMLAnchorElement>(`[id="${submenuId}"] a`)?.focus();
          });
        }
      }}
    >
      <ActiveLink
        href={absolutePath}
        onClick={() => setIsOpen(false)}
        className={({ isActive }) =>
          `flex min-h-11 items-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
            isActive || isSubmenuActive || isOpen ? "text-primary" : "text-slate-700 hover:text-primary focus-visible:text-primary"
          }`
        }
      >
        {label}
        {Icon && !submenu && <Icon className="ml-1 size-4" aria-hidden="true" />}
      </ActiveLink>

      {submenu && (
        <>
          <button
            ref={toggleRef}
            type="button"
            aria-label={`${isOpen ? "Close" : "Open"} ${label} submenu`}
            aria-expanded={isOpen}
            aria-controls={submenuId}
            onClick={() => setIsOpen((previous) => !previous)}
            className={`flex min-h-11 w-8 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-primary/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isOpen || isSubmenuActive ? "text-primary" : "text-slate-700"}`}
          >
            {Icon && <Icon className={`size-4 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />}
          </button>
          <SubMenu id={submenuId} items={submenu} isOpen={isOpen} onNavigate={() => setIsOpen(false)} />
        </>
      )}
    </div>
  );
}

export default NavigationLink;
