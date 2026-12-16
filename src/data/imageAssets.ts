
import { publicAsset } from "../utils/publicAsset";

export const imageAssets = {
  refractoryBricks: publicAsset("images/refractory-bricks.jpg"),
  industrialCastables: publicAsset("images/industrial-castables.jpg"),
  ceramicFiber: publicAsset("images/ceramic-fiber.jpg"),
  refractoryMortar: publicAsset("images/refractory-mortar.jpg"),
  precastRefractories: publicAsset("images/precast-refractories.jpg"),
  insulationBoards: publicAsset("images/insulation-boards.jpg"),

  engineeringProcess: publicAsset("images/engineering-process.jpg"),
  industrialEngineering: publicAsset("images/industrial-engineering.jpg"),

  cementIndustry: publicAsset("images/cement-industry.jpg"),
  petrochemicalIndustry: publicAsset("images/petrochemical-industry.jpg"),
  miningIndustry: publicAsset("images/mining-industry.jpg"),
  energyIndustry: publicAsset("images/energy-industry.jpg"),

  pageAbout: publicAsset("images/page-hero/about.jpg"),
  pageProducts: publicAsset("images/page-hero/products.jpg"),
  pageServices: publicAsset("images/page-hero/services.jpg"),
  pageIndustries: publicAsset("images/page-hero/industries.jpg"),
  pageProjects: publicAsset("images/page-hero/projects.jpg"),
  pageKnowledge: publicAsset("images/page-hero/knowledge.jpg"),
  pageContact: publicAsset("images/page-hero/contact.jpg"),

  logo: publicAsset("brand-mark.svg"),
} as const;
