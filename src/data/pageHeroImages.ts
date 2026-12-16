import { imageAssets } from "./imageAssets";

export const pageHeroImages = {
  about: imageAssets.pageAbout,
  products: imageAssets.pageProducts,
  services: imageAssets.pageServices,
  industries: imageAssets.pageIndustries,
  projects: imageAssets.pageProjects,
  knowledge: imageAssets.pageKnowledge,
  contact: imageAssets.pageContact,
} as const;

export function resolvePageHeroImage(eyebrow: string): string {
  const key = eyebrow.trim().toUpperCase();

  if (key.includes("ABOUT")) return pageHeroImages.about;

  if (key.includes("PRODUCT")) return pageHeroImages.products;

  if (key.includes("SERVICE") || key.includes("ENGINEERING")) {
    return pageHeroImages.services;
  }

  if (key.includes("INDUSTR")) return pageHeroImages.industries;

  if (key.includes("PROJECT") || key.includes("SCENARIO")) {
    return pageHeroImages.projects;
  }

  if (key.includes("CONTACT")) return pageHeroImages.contact;

  return pageHeroImages.knowledge;
}