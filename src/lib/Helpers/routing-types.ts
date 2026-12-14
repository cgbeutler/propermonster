// Routing types for this app's router (src/lib/router.ts). Formerly mirrored
// svelte-routing's types; the app now owns its routing, so these describe the
// shapes passed to Link's getProps.
export type RouteLocation = {
  pathname: string;
};

export type GetPropsParams = {
  location: RouteLocation;
  href: string;
  isPartiallyCurrent: boolean;
  isCurrent: boolean;
};
