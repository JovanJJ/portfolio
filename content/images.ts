import type { StaticImageData } from "next/image";
import invoice from "../images/monitor-invoice.png";
import portrait from "../images/profile-image.jpg";
import restaurant from "../images/restaurant.png";
import singleProduct from "../images/signgle-product.png";
import soundproof from "../images/soundproof.png";
import desktopHome from "../portfolio-screenshots/desktop/01-homepage.webp";
import desktopSchedule from "../portfolio-screenshots/desktop/02-schedule.webp";
import desktopReview from "../portfolio-screenshots/desktop/03-office-review.webp";
import desktopReport from "../portfolio-screenshots/desktop/04-service-report.webp";
import mobileHome from "../portfolio-screenshots/mobile/01-homepage.webp";
import mobileSchedule from "../portfolio-screenshots/mobile/02-schedule.webp";
import mobileVisit from "../portfolio-screenshots/mobile/03-field-visit.webp";
import mobileReport from "../portfolio-screenshots/mobile/04-service-report.webp";
import morava1 from "../images/morava-online-desktop-1.png";
import morava2 from "../images/morava-online-desktop-2.png";
import morava3 from "../images/morava-online-desktop-3.png";
import morava4 from "../images/morava-online-desktop-4.png";
import morava5 from "../images/morava-online-mobile-1.png";
import morava6 from "../images/morava-online-mobile-2.png";
import morava7 from "../images/morava-online-mobile-3.png";
import morava8 from "../images/morava-online-mobile.png";
import type { ProjectId } from "./projects";

export type Asset = {
  src: StaticImageData;
  temporary: boolean;
  alt?: string;
  position?: string;
};

export const images: {
  portrait: Asset | null;
  projects: Record<ProjectId, Asset | null>;
} = {
  portrait: { src: portrait, temporary: false, alt: "Portrait of Jovan Jovanović", position: "center top" },
  projects: {
    "hvac-saas": { src: desktopHome, temporary: false, alt: "HVAC SaaS desktop homepage" },
    "velika-morava": { src: morava1, temporary: false, alt: "Velika Morava Online storefront homepage" },
    "local-restaurant": { src: restaurant, temporary: false, alt: "Restaurant wine menu with a category sidebar" },
    "single-product": { src: singleProduct, temporary: false, alt: "Product landing page showing hoodies in four colors" },
    "soundproof-creations": { src: soundproof, temporary: false, alt: "Soundproof Creations blog featuring acoustic panels" },
    "monitor-invoice": { src: invoice, temporary: false, alt: "Monitor Invoice landing page for invoicing and time tracking" },
  },
};

export const hvacScreenshots = [
  { src: desktopHome, device: "desktop", view: "homepage" },
  { src: desktopSchedule, device: "desktop", view: "schedule" },
  { src: desktopReview, device: "desktop", view: "review" },
  { src: desktopReport, device: "desktop", view: "report" },
  { src: mobileHome, device: "mobile", view: "homepage" },
  { src: mobileSchedule, device: "mobile", view: "schedule" },
  { src: mobileVisit, device: "mobile", view: "visit" },
  { src: mobileReport, device: "mobile", view: "report" },
] as const;

export const moravaScreenshots = [
  { src: morava1, device: "desktop", view: "homepage" },
  { src: morava2, device: "desktop", view: "schedule" },
  { src: morava3, device: "desktop", view: "review" },
  { src: morava4, device: "desktop", view: "report" },
  { src: morava5, device: "mobile", view: "homepage" },
  { src: morava6, device: "mobile", view: "schedule" },
  { src: morava7, device: "mobile", view: "visit" },
  { src: morava8, device: "mobile", view: "report" },
] as const;
