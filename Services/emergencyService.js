export const calculateEmergencyLevel = (type) => {
  switch (type) {
    case "medical":
      return "high";
    case "fire":
      return "critical";
    case "flood":
    case "earthquake":
    case "disaster":
      return "critical";
    default:
      return "low";
  }
};

export const allowedVehicles = (type) => {
  switch (type) {
    case "medical":
      return ["ambulance"];
    case "flood":
      return ["boat"];
    case "fire":
      return ["ambulance", "firetruck"];
    default:
      return ["car", "bike", "auto"];
  }
};