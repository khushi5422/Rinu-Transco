import type { Metadata } from "next";

import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'remixicon/fonts/remixicon.css'
import "./globals.css";

import BootstrapClient from "./bootstrap";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Rinu Transco",
  description: "Transformer Breather Manufacturer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">

      <head>

        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css"

        />

      </head>

      <body>

        <BootstrapClient />

        <Navbar />
        <main className="layout-main">
          <FloatingButtons />
          <PageTransition>
            {children}
          </PageTransition>
        </main>


        <Footer />

      </body>

    </html>
  );
}