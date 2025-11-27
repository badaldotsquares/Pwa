"use client";
import React, { useEffect, useState } from "react";
import "../styles/Sidebar.css";
import Link from "next/link";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import {
  FaTachometerAlt,
  FaUser,
  FaBox,
  FaShoppingCart,
  FaUserCircle,
} from "react-icons/fa";

type MenuItem =
  | "overview"
  | "customer"
  | "orders"
  | "products"
  | "account";

const Sidebar: React.FC = () => {
  const [active, setActive] = useState<MenuItem>("overview");
  const router = useRouter();

  useEffect(() => {
    const savedActive = localStorage.getItem("active") as MenuItem | null;
    if (savedActive) {
      setActive(savedActive);
    }
  }, []);

  useEffect(() => {
    router.push(`/${active}`);
  }, [active, router]);

  const handleMenuClick = (menu: MenuItem) => {
    setActive(menu);
    localStorage.setItem("active", menu);
    Cookies.set("active", menu, {
      expires: 7,
      secure: true,
      sameSite: "Strict",
    });
  };

  return (
    <div className="sidebar">
      <ul className="sidebar-menu">

        <li
          className={`sidebar-item ${active === "overview" ? "active" : ""}`}
          onClick={() => handleMenuClick("overview")}
        >
          <Link href="/overview" className="sidebar-link">
            <FaTachometerAlt className="sidebar-icon" /> Overview
          </Link>
        </li>

        <li
          className={`sidebar-item ${active === "customer" ? "active" : ""}`}
          onClick={() => handleMenuClick("customer")}
        >
          <Link href="/customer" className="sidebar-link">
            <FaUser className="sidebar-icon" /> Customers
          </Link>
        </li>

        <li
          className={`sidebar-item ${active === "orders" ? "active" : ""}`}
          onClick={() => handleMenuClick("orders")}
        >
          <Link href="/orders" className="sidebar-link">
            <FaShoppingCart className="sidebar-icon" /> Orders
          </Link>
        </li>

        <li
          className={`sidebar-item ${active === "products" ? "active" : ""}`}
          onClick={() => handleMenuClick("products")}
        >
          <Link href="/products" className="sidebar-link">
            <FaBox className="sidebar-icon" /> Products
          </Link>
        </li>

        <li
          className={`sidebar-item ${active === "account" ? "active" : ""}`}
          onClick={() => handleMenuClick("account")}
        >
          <Link href="/account" className="sidebar-link">
            <FaUserCircle className="sidebar-icon" /> Account
          </Link>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;
