import type { Metadata } from "next";
import "./globals.css";
import RegisterSW from "./components/RegisterSW";
import InstallPrompt from "./components/InstallPrompt";
import ToasterProvider from "./components/ToasterProvider";


export const metadata: Metadata = {
title: "My PWA App",
description: "PWA + Auth Demo",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<head>
<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#0ea5e9" />
</head>
<body>
<RegisterSW />
<header className="p-4 shadow-sm bg-white flex justify-between items-center">
<h1 className="text-xl font-semibold">MyPWA</h1>
<InstallPrompt />
</header>
<main className="p-6">{children}</main>
 <ToasterProvider />
</body>
</html>
);
}