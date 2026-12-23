export type AssetType =
  | "icon"
  | "logo"
  | "portrait"
  | "cinematic"
  | "monogram";

export type AssetRecord = {
  entityId: string;
  entityName: string;
  assetType: AssetType;
  localPath: string;
  sourceUrl: string;
  alt: string;
  width: number;
  height: number;
  license: string;
  verificationStatus: "verified-local" | "monogram-fallback";
  lastVerified: string;
  fallbackPath: string;
};

const VERIFIED = "2026-12-23";

function projectIcon(
  entityId: string,
  entityName: string,
): AssetRecord {
  return {
    entityId,
    entityName,
    assetType: "icon",
    localPath: `/projects/${entityId}/icon.webp`,
    sourceUrl: "local-portfolio-asset",
    alt: `${entityName} icon`,
    width: 1024,
    height: 1024,
    license: "Owner-provided portfolio asset",
    verificationStatus: "verified-local",
    lastVerified: VERIFIED,
    fallbackPath: "/brand/monogram.svg",
  };
}

function monogram(
  entityId: string,
  entityName: string,
  assetType: AssetType = "logo",
): AssetRecord {
  return {
    entityId,
    entityName,
    assetType,
    localPath: "/brand/monogram.svg",
    sourceUrl: "generated-monogram-fallback",
    alt: `${entityName} monogram fallback`,
    width: 128,
    height: 128,
    license: "Neutral fallback; not an official brand mark",
    verificationStatus: "monogram-fallback",
    lastVerified: VERIFIED,
    fallbackPath: "/brand/monogram.svg",
  };
}

export const ASSET_REGISTRY: AssetRecord[] = [
  {
    entityId: "marcus-brown",
    entityName: "Marcus Brown",
    assetType: "portrait",
    localPath: "/marcus-brown.webp",
    sourceUrl: "owner-provided",
    alt: "Marcus Brown — Senior Full-Stack Developer and AI Engineer",
    width: 576,
    height: 1024,
    license: "Owner-provided portrait",
    verificationStatus: "verified-local",
    lastVerified: VERIFIED,
    fallbackPath: "/marcus-brown.jpg",
  },
  {
    entityId: "marcusbr-logo",
    entityName: "MarcusBR.dev",
    assetType: "logo",
    localPath: "/logo.webp",
    sourceUrl: "local-portfolio-asset",
    alt: "Marcus Brown logo",
    width: 633,
    height: 346,
    license: "Owner-provided portfolio asset",
    verificationStatus: "verified-local",
    lastVerified: VERIFIED,
    fallbackPath: "/logo.png",
  },
  projectIcon("nexgrail", "NexGrail"),
  projectIcon("daypilot", "DayPilot"),
  projectIcon("avryo", "Avryo"),
  projectIcon("gridlock", "GRIDLOCK"),
  projectIcon("rigscout", "RigScout"),
  projectIcon("shuchu", "Shuchu"),
  projectIcon("questbound", "Questbound"),
  projectIcon("241runners", "241Runners Awareness"),
  projectIcon("241admin", "241Admin"),
  projectIcon("bookmarked", "Bookmarked"),
  monogram("dekuworks", "DekuWorks LLC"),
  monogram("amptier", "Amptier"),
  monogram("event-garage-parking", "Event Garage Parking"),
  monogram("cipher-spectacle-media", "Cipher Spectacle Media"),
  monogram("wgu", "Western Governors University", "logo"),
  monogram("full-sail", "Full Sail University", "logo"),
  monogram("codecademy", "Codecademy", "logo"),
  {
    entityId: "cinematic-hero-lighting",
    entityName: "Hero lighting",
    assetType: "cinematic",
    localPath: "/cinematic/hero-lighting.webp",
    sourceUrl: "local-higgsfield-export",
    alt: "",
    width: 1920,
    height: 1080,
    license: "Original generated atmosphere; not a brand mark",
    verificationStatus: "verified-local",
    lastVerified: VERIFIED,
    fallbackPath: "/cinematic/atmosphere.webp",
  },
];

export function getAssetByEntityId(entityId: string): AssetRecord | undefined {
  return ASSET_REGISTRY.find((asset) => asset.entityId === entityId);
}
