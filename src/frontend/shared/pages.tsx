import type { ComponentType } from "react";

import { SiteErrorPage } from "./../pages/error";
import { PATHS } from "./paths";

const ERROR_ROUTE = /^\/(\d{3})$/u;

const PAGES: Record<string, () => Promise<ComponentType>> = {
  [PATHS.cafe]: async() => (await import("./../pages/gastronomie/kavarna")).CafePage,
  [PATHS.contact]: async() => (await import("./../pages/kontakt")).ContactPage,
  [PATHS.events]: async() => (await import("./../pages/gastronomie/akce")).EventsPage,
  [PATHS.gastro]: async() => (await import("./../pages/gastronomie")).GastronomyPage,
  [PATHS.home]: async() => (await import("./../pages/home")).HomePage,
  [PATHS.pool]: async() => (await import("./../pages/volny-cas/koupaliste")).PoolPage,
  [PATHS.privacy]: async() => (await import("./../pages/ochrana-osobnich-udaju")).PrivacyPage,
  [PATHS.restaurant]: async() => (await import("./../pages/gastronomie/restaurace")).RestaurantPage,
  [PATHS.stay]: async() => (await import("./../pages/ubytovani")).StayPage,
  [PATHS.stayLiskovec]: async() => (await import("./../pages/ubytovani/liskovec")).StayLiskovecPage,
  [PATHS.stayStrilky]: async() => (await import("./../pages/ubytovani/strilky")).StayStrilkyPage,
};

function errorPage(status: number) {
  return function StatusPage() {
    return <SiteErrorPage status={status} />;
  };
}

export async function pageForRoute(route: string): Promise<ComponentType> {
  const load = PAGES[route];
  if (load) return await load();
  const error = ERROR_ROUTE.exec(route);
  return errorPage(error ? Number(error[1]) : 404);
}
