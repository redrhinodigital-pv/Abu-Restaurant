import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Menu } from "@/components/Menu";
import { Contact } from "@/components/Contact";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function Home({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const table = resolvedParams.table;

  if (table && typeof table === "string") {
    redirect(`/order?table=${table}`);
  }
  return (
    <main className="min-h-screen bg-abu-black overflow-hidden relative">
      <Suspense fallback={null}>
        <Navbar />
      </Suspense>
      <Suspense fallback={null}>
        <Hero />
      </Suspense>
      <About />
      <Menu />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-black py-8 border-t border-white/10 text-center">
        <p className="text-white/40 text-sm">
          &copy; {new Date().getFullYear()} New Abu Restaurant. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
