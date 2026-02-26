import { locationGraph } from "./locationMap.js";

export const getLocationScore = (riderLoc, driverLoc) => {
  if (riderLoc === driverLoc) return 0;

  if (locationGraph[riderLoc]?.includes(driverLoc)) return 1;

  return 2; // farther but acceptable
};