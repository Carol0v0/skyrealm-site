import { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => (
  <div className="relative min-h-screen overflow-hidden text-ink">
    <div className="fixed inset-0 -z-20 bg-gradient-to-b from-cloud via-sky-50 to-white" />
    <div className="fixed inset-0 -z-10 pixel-grid opacity-60" />
    <div className="sky-dots fixed -z-10" />
    <Navbar />
    <main>{children}</main>
    <Footer />
  </div>
);

export default Layout;
