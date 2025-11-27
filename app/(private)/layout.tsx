import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/AdminLayout.css";
import { RootLayoutProps } from "@/types/module";



export default function RootLayout({ children }: RootLayoutProps) {
  return (
    
      <div className="sidebar-div">
        <Sidebar />
        <div className="children-div">{children}</div>
      </div>
  );
}
