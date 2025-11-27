"use client";

import React from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();

  const handleLogout = () => {
     localStorage.clear();
    Object.keys(Cookies.get()).forEach((cookieName) => {
      Cookies.remove(cookieName, { path: "/" });
    });

    router.push("/"); 
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Products list</h1>

      <button
        onClick={handleLogout}
        className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
        style={{cursor:"pointer"}}
      >
        Logout
      </button>
    </div>
  );
};

export default Page;
