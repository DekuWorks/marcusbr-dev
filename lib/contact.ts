import { SITE } from "@/lib/site";

export const INQUIRY_TYPES = [
  {
    id: "role",
    label: "Full-time role",
    subject: "Full-time role inquiry",
  },
  {
    id: "contract",
    label: "Contract or consulting",
    subject: "Contract or consulting inquiry",
  },
  {
    id: "collab",
    label: "Collaboration",
    subject: "Collaboration inquiry",
  },
  {
    id: "product",
    label: "Product question",
    subject: "Product inquiry",
  },
] as const;

export function inquiryMailto(subject: string): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
}
