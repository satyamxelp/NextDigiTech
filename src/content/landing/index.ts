import { GOOGLE_ADS } from "./google-ads";
import { SERVICE_PAGES } from "./services";

export const LANDING_PAGES = [GOOGLE_ADS, ...SERVICE_PAGES];
export const getLanding = (slug: string) => LANDING_PAGES.find((page) => page.slug === slug);
export type { LandingContent } from "./types";
