import type { Metadata } from "next";
import SiteChrome from "@/components/layout/SiteChrome";
import InnerPage from "@/components/layout/InnerPage";
import CommandGate from "@/components/command/CommandGate";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Command Center",
    description:
      "Public sign-in gate for the private Command Center. No dashboard data is published here.",
    path: "/command/",
  }),
  robots: { index: false, follow: true },
};

export default function CommandPage() {
  return (
    <SiteChrome>
      <InnerPage labelledBy="command-heading">
        <CommandGate />
      </InnerPage>
    </SiteChrome>
  );
}
