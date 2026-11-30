"use client";

import { hasRole, logout } from "@/src/lib/auth";
import { Sidebar } from "@/src/shared/components/Sidebar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CiLogout } from "react-icons/ci";
import { FaUsers } from "react-icons/fa";
import { GrContact } from "react-icons/gr";
import { PiPaperPlaneFill } from "react-icons/pi";

import { LuBriefcaseBusiness, LuShoppingCart } from "react-icons/lu";
import { TfiGallery } from "react-icons/tfi";
import { KeyRound } from "lucide-react";

// Base menu items that will be filtered based on user role
const baseMenuItems = [
  { id: 1, label: "Dashboard", icon: "📊", href: "/dashboard/home" },

  {
    id: 3,
    label: "Add Product",
    icon: <LuBriefcaseBusiness />,
    href: "/dashboard/add-product",
    requiredRole: "user",
  },
  {
    id: 4,
    label: "Users",
    icon: <FaUsers />,
    href: "/dashboard/users",
    requiredRole: "super_admin",
  },

  {
    id: 7,
    label: "CMS",
    icon: <PiPaperPlaneFill />,
    href: "/dashboard/cms",
    requiredRole: "super_admin",
  },
  {
    id: 8,
    label: "Contact Submissions",
    icon: <GrContact />,
    href: "/dashboard/contact-submissions",
    requiredRole: "user",
  },
  {
    id: 9,
    label: "Orders",
    icon: <LuShoppingCart />,
    href: "/dashboard/orders",
    requiredRole: "super_admin",
  },
  {
    id: 13,
    label: "Price Orders",
    icon: <LuShoppingCart />,
    href: "/dashboard/price-orders",
    requiredRole: "super_admin",
  },
  {
    id: 14,
    label: "Free Quotes",
    icon: <PiPaperPlaneFill />,
    href: "/dashboard/free-quotes",
    requiredRole: "super_admin",
  },
  {
    id: 10,
    label: "Complaints",
    icon: <GrContact />,
    href: "/dashboard/complaints",
    requiredRole: "super_admin",
  },
  {
    id: 12,
    label: "Gallery",
    icon: <TfiGallery />,
    href: "/dashboard/gallery",
    requiredRole: "super_admin",
  },
  {
    id: 15,
    label: "Change Password",
    icon: <KeyRound />,
    href: "/dashboard/change-password",
  },

  { divider: true },
  { id: 11, label: "Logout", icon: <CiLogout />, action: "logout" },
];

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [menuItems, setMenuItems] = useState([]);

  // Filter menu items based on user role
  useEffect(() => {
    const filteredMenuItems = baseMenuItems.filter((item) => {
      // Show items without requiredRole (like Dashboard, divider, Logout)
      if (!item.requiredRole) {
        return true;
      }
      // Check if user has the required role
      return hasRole(item.requiredRole);
    });
    setMenuItems(filteredMenuItems);
  }, []);

  // useEffect(() => {
  //   // Check if user is authenticated
  //   const token = getToken();
  //   if (!token) {
  //     router.replace("/dashboard/login");
  //   } else {
  //     setIsChecking(false);
  //   }
  // }, [router]);

  const handleLogout = () => {
    logout();
    router.push("/dashboard/login");
  };

  // if (isChecking) {
  //   return <div>Loading...</div>;
  // }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        items={menuItems}
        theme="dark"
        logoText="Admin"
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-auto">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
