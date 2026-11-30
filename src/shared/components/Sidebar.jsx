"use client";

import { useState } from "react";
import Link from "next/link";

export function Sidebar({
  items = [],
  theme = "dark",
  isOpen = true,
  onToggle,
  logo,
  logoText = "Brand",
  onLogout,
}) {
  const [openSubmenus, setOpenSubmenus] = useState({});
  const [activeItem, setActiveItem] = useState(null);

  const toggleSubmenu = (id) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const themeStyles = {
    dark: {
      container: "bg-black text-white",
      header: "border-b border-gray-800",
      item: "hover:bg-gray-900 text-gray-300 hover:text-white",
      itemActive: "bg-gray-900 text-white border-white",
      submenu: "bg-gray-950",
      icon: "text-gray-500",
      divider: "border-gray-800",
    },
    light: {
      container: "bg-white text-gray-900",
      header: "border-b border-gray-200",
      item: "hover:bg-gray-100 text-gray-700 hover:text-gray-900",
      itemActive: "bg-gray-100 text-gray-900 border-l-4 border-gray-900",
      submenu: "bg-gray-50",
      icon: "text-gray-400",
      divider: "border-gray-200",
    },
  };

  const styles = themeStyles[theme] || themeStyles.dark;

  return (
    <aside
      className={`${styles.container} h-screen overflow-y-auto transition-all duration-300 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Header / Logo */}
      <div className={`${styles.header} p-6 flex items-center justify-between`}>
        {logo && (
          <img
            src={logo}
            alt="Logo"
            className={`h-8 w-8 transition-opacity duration-300 ${
              isOpen ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        <div
          className={`font-bold text-xl transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        >
          {logoText}
        </div>
        {onToggle && (
          <button
            onClick={onToggle}
            className={`p-2 rounded-lg transition-colors ${
              theme === "dark" ? "hover:bg-gray-900" : "hover:bg-gray-200"
            }`}
            aria-label="Toggle sidebar"
          >
            {isOpen ? "←" : "→"}
          </button>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="p-4 space-y-2">
        {items.map((item, index) => (
          <div key={index}>
            {item.divider ? (
              <div className={`my-4 border-t ${styles.divider}`} />
            ) : item.submenu ? (
              <div>
                <button
                  onClick={() => toggleSubmenu(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                    activeItem === item.id ? styles.itemActive : styles.item
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon && (
                      <span className={`text-lg ${styles.icon}`}>
                        {item.icon}
                      </span>
                    )}
                    {isOpen && <span>{item.label}</span>}
                  </div>
                  {isOpen && (
                    <span
                      className={`transition-transform duration-300 ${
                        openSubmenus[item.id] ? "rotate-180" : ""
                      }`}
                    >
                      ▼
                    </span>
                  )}
                </button>

                {openSubmenus[item.id] && isOpen && (
                  <div
                    className={`${styles.submenu} rounded-lg mt-1 overflow-hidden`}
                  >
                    {item.submenu.map((subitem, subindex) => (
                      <Link
                        key={subitem.id || subindex}
                        href={subitem.href || "#"}
                        className={`block px-6 py-2 text-sm transition-colors ${
                          activeItem === subitem.id
                            ? styles.itemActive
                            : styles.item
                        }`}
                        onClick={() => setActiveItem(subitem.id)}
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <>
                {item.action === "logout" ? (
                  <button
                    onClick={() => {
                      if (onLogout) {
                        onLogout();
                      }
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                      styles.item
                    }`}
                  >
                    {item.icon && (
                      <span className={`text-lg ${styles.icon}`}>
                        {item.icon}
                      </span>
                    )}
                    {isOpen && <span>{item.label}</span>}
                  </button>
                ) : (
                  <Link
                    href={item.href || "#"}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeItem === item.id ? styles.itemActive : styles.item
                    }`}
                    onClick={() => setActiveItem(item.id)}
                  >
                    {item.icon && (
                      <span className={`text-lg ${styles.icon}`}>
                        {item.icon}
                      </span>
                    )}
                    {isOpen && <span>{item.label}</span>}
                  </Link>
                )}
              </>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
