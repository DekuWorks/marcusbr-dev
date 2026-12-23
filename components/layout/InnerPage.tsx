import type { ReactNode } from "react";
import PortfolioContainer from "@/components/layout/PortfolioContainer";

export default function InnerPage({
  children,
  labelledBy,
}: {
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      aria-labelledby={labelledBy}
      className="flex w-full flex-col items-center pt-[max(7.5rem,env(safe-area-inset-top,0px)+5.5rem)] pb-16 outline-none"
    >
      <PortfolioContainer>{children}</PortfolioContainer>
    </main>
  );
}
