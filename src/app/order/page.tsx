import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Menu } from "@/components/Menu";

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-abu-black overflow-hidden relative">
      <Suspense fallback={null}>
        <Navbar />
      </Suspense>
      <Suspense fallback={null}>
        <Menu />
      </Suspense>
      
      {/* Streamlined Footer */}
      <footer className="bg-black py-8 border-t border-white/10 text-center">
        <p className="text-white/40 text-sm">
          &copy; {new Date().getFullYear()} New Abu Restaurant. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
