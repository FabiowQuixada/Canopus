"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import type { UserDTO } from "@/types/user";
import { MenuItem } from '@/types/menu-item';

interface DesktopMenuProps {
  user: UserDTO;
  menuSections: MenuItem[][];
}

export default function DesktopMenu({ user, menuSections }: DesktopMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <nav className="flex items-center space-x-8">
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-900"
        >
          {/* Avatar */}
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-8 w-8 rounded-full object-cover"
              />
            ) : (
              user.initials
            )}
          </div>

          {/* User Name */}
          <span className="text-sm font-medium text-zinc-900 dark:text-white">
            {user.name}
          </span>

          {/* Chevron */}
          <svg
            className={`h-4 w-4 text-zinc-600 transition-transform dark:text-zinc-400 ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-lg border border-zinc-200 bg-white shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
            <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
              <p className="text-sm font-medium text-zinc-900 dark:text-white">
                {user.name}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {user.email}
              </p>
            </div>
            <div className="py-1">
              {menuSections.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                  {section.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-700"
                    >
                      {item.label}
                    </Link>
                  ))}
                  {sectionIndex < menuSections.length - 1 && (
                    <div className="my-1 border-t border-zinc-200 dark:border-zinc-700" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
