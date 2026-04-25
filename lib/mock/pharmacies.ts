import { Pharmacy, PharmacyRef } from "@/types";

export interface PharmacyInventoryEntry {
  drug_id: string;
  in_stock: boolean;
  quantity?: number;
  estimated_restock?: string;
  accepts_transfer: boolean;
}

export interface PharmacyWithInventory extends Pharmacy {
  inventory: PharmacyInventoryEntry[];
  accepts_new_prescriptions: boolean;
  distance_from_patient_miles: number;
}

export const pharmacies: PharmacyWithInventory[] = [
  {
    id: "cvs-main-st",
    name: "CVS Pharmacy",
    address: "1247 Main Street",
    city: "College Park",
    state: "MD",
    zip: "20740",
    phone: "(301) 555-0142",
    chain: "CVS",
    accepts_new_prescriptions: true,
    distance_from_patient_miles: 0.4,
    inventory: [
      { drug_id: "adderall-xr-20mg", in_stock: false, estimated_restock: "2-3 weeks (national shortage)", accepts_transfer: true },
      { drug_id: "lisinopril-10mg", in_stock: true, quantity: 200, accepts_transfer: true },
      { drug_id: "atorvastatin-20mg", in_stock: true, quantity: 150, accepts_transfer: true },
    ],
  },
  {
    id: "walgreens-baltimore-ave",
    name: "Walgreens",
    address: "4892 Baltimore Avenue",
    city: "College Park",
    state: "MD",
    zip: "20740",
    phone: "(301) 555-0187",
    chain: "Walgreens",
    accepts_new_prescriptions: true,
    distance_from_patient_miles: 1.2,
    inventory: [
      { drug_id: "adderall-xr-20mg", in_stock: true, quantity: 14, accepts_transfer: true },
      { drug_id: "adderall-xr-10mg", in_stock: true, quantity: 28, accepts_transfer: true },
      { drug_id: "lisinopril-10mg", in_stock: true, quantity: 300, accepts_transfer: true },
    ],
  },
  {
    id: "cvs-greenbelt",
    name: "CVS Pharmacy",
    address: "7500 Greenbelt Road",
    city: "Greenbelt",
    state: "MD",
    zip: "20770",
    phone: "(301) 555-0219",
    chain: "CVS",
    accepts_new_prescriptions: true,
    distance_from_patient_miles: 2.1,
    inventory: [
      { drug_id: "adderall-xr-20mg", in_stock: false, estimated_restock: "Unknown", accepts_transfer: true },
      { drug_id: "amphetamine-salts-20mg", in_stock: true, quantity: 60, accepts_transfer: true },
    ],
  },
  {
    id: "rite-aid-hyattsville",
    name: "Rite Aid",
    address: "6311 Riggs Road",
    city: "Hyattsville",
    state: "MD",
    zip: "20783",
    phone: "(301) 555-0334",
    chain: "Rite Aid",
    accepts_new_prescriptions: true,
    distance_from_patient_miles: 3.4,
    inventory: [
      { drug_id: "adderall-xr-20mg", in_stock: true, quantity: 8, accepts_transfer: true },
      { drug_id: "vyvanse-40mg", in_stock: true, quantity: 12, accepts_transfer: true },
    ],
  },
  {
    id: "walgreens-silver-spring",
    name: "Walgreens",
    address: "8701 Colesville Road",
    city: "Silver Spring",
    state: "MD",
    zip: "20910",
    phone: "(301) 555-0451",
    chain: "Walgreens",
    accepts_new_prescriptions: true,
    distance_from_patient_miles: 5.7,
    inventory: [
      { drug_id: "adderall-xr-20mg", in_stock: false, estimated_restock: "3-4 weeks", accepts_transfer: true },
    ],
  },
  {
    id: "university-pharmacy",
    name: "University Pharmacy",
    address: "7302 Baltimore Avenue",
    city: "College Park",
    state: "MD",
    zip: "20740",
    phone: "(301) 555-0522",
    chain: "Independent",
    accepts_new_prescriptions: true,
    distance_from_patient_miles: 1.8,
    inventory: [
      { drug_id: "adderall-xr-20mg", in_stock: false, estimated_restock: "Unknown", accepts_transfer: false },
    ],
  },
  {
    id: "cvs-takoma-park",
    name: "CVS Pharmacy",
    address: "6909 Laurel Avenue",
    city: "Takoma Park",
    state: "MD",
    zip: "20912",
    phone: "(301) 555-0611",
    chain: "CVS",
    accepts_new_prescriptions: true,
    distance_from_patient_miles: 6.3,
    inventory: [
      { drug_id: "adderall-xr-20mg", in_stock: true, quantity: 5, accepts_transfer: true },
    ],
  },
  {
    id: "giant-pharmacy-beltsville",
    name: "Giant Pharmacy",
    address: "10801 Baltimore Avenue",
    city: "Beltsville",
    state: "MD",
    zip: "20705",
    phone: "(301) 555-0788",
    chain: "Giant",
    accepts_new_prescriptions: true,
    distance_from_patient_miles: 4.2,
    inventory: [
      { drug_id: "adderall-xr-20mg", in_stock: false, estimated_restock: "2 weeks", accepts_transfer: true },
      { drug_id: "lisinopril-10mg", in_stock: true, quantity: 180, accepts_transfer: true },
    ],
  },
];

export function getPharmacyById(id: string): PharmacyWithInventory | undefined {
  return pharmacies.find((p) => p.id === id);
}

export function getPharmacyInventory(pharmacyId: string, drugId: string): PharmacyInventoryEntry | undefined {
  const pharmacy = getPharmacyById(pharmacyId);
  return pharmacy?.inventory.find((i) => i.drug_id === drugId);
}

export function findPharmaciesWithStock(drugId: string): PharmacyRef[] {
  return pharmacies
    .filter((p) => p.inventory.some((i) => i.drug_id === drugId && i.in_stock))
    .sort((a, b) => a.distance_from_patient_miles - b.distance_from_patient_miles)
    .map((p) => ({
      id: p.id,
      name: p.name,
      address: `${p.address}, ${p.city}, ${p.state}`,
      distance_miles: p.distance_from_patient_miles,
    }));
}
