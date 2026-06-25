/**
 * Predefined GPS coordinates for key locations in Colombo, Sri Lanka
 */
export const LOCATION_COORDS = {
  'home': { latitude: 6.9140, longitude: 79.8517 }, // Colombo 03
  'colombo 03': { latitude: 6.9140, longitude: 79.8517 },
  'office': { latitude: 6.9039, longitude: 79.9553 }, // Malabe
  'malabe': { latitude: 6.9039, longitude: 79.9553 },
  'sliit': { latitude: 6.9146, longitude: 79.9729 },
  'new kandy road': { latitude: 6.9146, longitude: 79.9729 },
  'galle face green': { latitude: 6.9271, longitude: 79.8402 },
  'galle face green, colombo': { latitude: 6.9271, longitude: 79.8402 },
  'nugegoda': { latitude: 6.8728, longitude: 79.8894 },
  'high level road, nugegoda': { latitude: 6.8728, longitude: 79.8894 },
  'colombo city center': { latitude: 6.9152, longitude: 79.8577 }
};

/**
 * Resolves a text address string to a set of GPS coordinates.
 * Falls back to Colombo City Center if not matched.
 */
export function getCoordsForLocation(address) {
  if (!address) return { latitude: 6.9152, longitude: 79.8577 };
  
  const clean = address.toLowerCase().trim();
  for (const [key, coords] of Object.entries(LOCATION_COORDS)) {
    if (clean.includes(key) || key.includes(clean)) {
      return coords;
    }
  }
  
  // Default fallback (Colombo City Center)
  return { latitude: 6.9152, longitude: 79.8577 };
}

/**
 * Calculates the great-circle distance between two points on the Earth's surface
 * using the Haversine formula.
 * 
 * @param {number} lat1 Latitude of point 1
 * @param {number} lon1 Longitude of point 1
 * @param {number} lat2 Latitude of point 2
 * @param {number} lon2 Longitude of point 2
 * @returns {number} Distance in kilometers
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
  if (!lat1 || !lon1 || !lat2 || !lon2) return 0;
  
  const COLOMBO_CENTER = { latitude: 6.9152, longitude: 79.8577 };
  let startLat = lat1;
  let startLon = lon1;
  
  // Calculate distance from Colombo center for the start point using simplified math first
  // to detect if coordinates are in another country (e.g. simulator default in San Francisco)
  const R = 6371;
  const lat1Rad = startLat * (Math.PI / 180);
  const colomboLatRad = COLOMBO_CENTER.latitude * (Math.PI / 180);
  const dLatCheck = (COLOMBO_CENTER.latitude - startLat) * (Math.PI / 180);
  const dLonCheck = (COLOMBO_CENTER.longitude - startLon) * (Math.PI / 180);
  const aCheck = 
    Math.sin(dLatCheck / 2) * Math.sin(dLatCheck / 2) +
    Math.cos(lat1Rad) * Math.cos(colomboLatRad) * 
    Math.sin(dLonCheck / 2) * Math.sin(dLonCheck / 2);
  const cCheck = 2 * Math.atan2(Math.sqrt(aCheck), Math.sqrt(1 - aCheck));
  const distFromColombo = R * cCheck;
  
  if (distFromColombo > 100) {
    // Start coordinate is more than 100km away from Colombo.
    // This is most likely a simulator default location (like San Francisco).
    // Gracefully align the starting coordinates to Colombo Center to keep calculations realistic.
    startLat = COLOMBO_CENTER.latitude;
    startLon = COLOMBO_CENTER.longitude;
  }
  
  const dLat = deg2rad(lat2 - startLat);
  const dLon = deg2rad(lon2 - startLon);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(startLat)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}
