export const NAV_ROUTES = [
  "/",
  "/about-me",
  "/portfolio",
  "/contact",
];

export const getRouteIndex = (pathname) => {
  const index = NAV_ROUTES.indexOf(pathname);
  return index === -1 ? 0 : index;
};
