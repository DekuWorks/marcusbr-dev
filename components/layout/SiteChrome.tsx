import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import SkipLink from "@/components/SkipLink";
import Footer from "@/components/Footer";
import CommandSideRail from "@/components/cinematic/CommandSideRail";

export default function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <Navbar />
      <CommandSideRail />
      {children}
      <Footer />
    </>
  );
}
