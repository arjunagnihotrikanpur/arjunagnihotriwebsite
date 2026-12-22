// Combines all content files in one place. Pages import from here.

import { serviceDetails as coreServiceDetails } from "@/lib/service-details";
import { extraServiceDetailsA } from "./services-extra-a";
import { extraServiceDetailsB } from "./services-extra-b";
import { cityServicesKanpur } from "./city-services-kanpur";
import { cityServicesDelhi } from "./city-services-delhi";
import { areas } from "./areas";
import { industries } from "./industries";
import type { ServiceDetail, CityServicePage } from "./types";

export const allServiceDetails: Record<string, ServiceDetail> = {
  ...coreServiceDetails,
  ...extraServiceDetailsA,
  ...extraServiceDetailsB,
};

export const cityServices: CityServicePage[] = [...cityServicesKanpur, ...cityServicesDelhi];

export const cityNames: Record<string, string> = { kanpur: "Kanpur", delhi: "Delhi" };

export function getCityService(slug: string) {
  return cityServices.find((c) => c.slug === slug);
}

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}

export { areas, industries };
