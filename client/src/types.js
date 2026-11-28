export const DISTRICTS = ["Kathmandu", "Lalitpur", "Bhaktapur"];

export const ROOM_TYPE_LABELS = {
  single: "Single Room",
  double: "Double Room",
  flat: "Full Flat",
  shared: "Shared Room",
};

export const AMENITY_LABELS = {
  wifi: "High-Speed WiFi",
  parking: "Bike / Car Parking",
  kitchen: "Kitchen Access",
  bathroom_attached: "Attached Bathroom",
  hot_water: "Solar / Hot Water",
  laundry: "Laundry Area",
  furnishing: "Furnished",
  balcony: "Private Balcony",
  rooftop: "Rooftop Access",
  garden: "Courtyard / Garden",
  cctv: "CCTV Security",
  generator_backup: "Inverter / Backup",
  water_tank: "24/7 Water Reserve",
};

export const ALL_AMENITIES = Object.keys(AMENITY_LABELS);

export const DOCUMENT_TYPE_LABELS = {
  citizenship: "Nepali Citizenship Certificate",
  ownership_proof: "Property Ownership (Lalpurja)",
  college_id: "Institutional / College ID",
};

export const VALLEY_ASSETS = {
  modernFlat: "/assets/aistudio/8e1fdf0b-557a-4c73-9f55-fdf426a5a9f5_c7dbbc3a.jpeg",
  rooftopSunset: "/assets/aistudio/490e9352-85cf-4538-aab4-abe245507933_dbd532fb.jpeg",
  brickSingle: "/assets/aistudio/9303aad1-a51d-4e47-843e-516186d2bcd4_71268c90.jpeg",
  newariHeritage: "/assets/aistudio/a9b752ce-87d5-4c56-a7a6-c4adeb0fde42_3a6741af.jpeg",
};

export function formatNPR(amount) {
  return `NPR ${Number(amount || 0).toLocaleString("en-IN")}`;
}

export function formatShortDate(dateStr) {
  if (!dateStr) return "Immediately";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "Immediately";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
