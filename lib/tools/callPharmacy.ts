import { PharmacyCallResult } from "@/types";
import { getPharmacyById, getPharmacyInventory, findPharmaciesWithStock } from "@/lib/mock/pharmacies";

export function callPharmacy(pharmacyId: string, drugId: string, intent: string): PharmacyCallResult {
  const pharmacy = getPharmacyById(pharmacyId);
  if (!pharmacy) {
    return {
      transcript: `Unable to reach pharmacy (ID: ${pharmacyId}). No record found.`,
      status: "out_of_stock",
      can_transfer: false,
    };
  }

  const inv = getPharmacyInventory(pharmacyId, drugId);

  if (!inv) {
    return {
      transcript: `Called ${pharmacy.name} at ${pharmacy.address}. They do not carry this medication.`,
      status: "out_of_stock",
      can_transfer: false,
    };
  }

  if (inv.in_stock) {
    return {
      transcript: `Called ${pharmacy.name} (${pharmacy.phone}). Spoke with pharmacy technician. They confirmed ${drugId.replace(/-/g, " ")} is in stock (${inv.quantity} units available). They accept prescription transfers and can fill same-day.`,
      status: "in_stock",
      can_transfer: inv.accepts_transfer,
    };
  }

  const alternatives = findPharmaciesWithStock(drugId).filter((p) => p.id !== pharmacyId).slice(0, 3);

  return {
    transcript: `Called ${pharmacy.name} at ${pharmacy.address} (${pharmacy.phone}). Spoke with pharmacist. Confirmed out of stock for ${drugId.replace(/-/g, " ")}. ${inv.estimated_restock ? `Estimated restock: ${inv.estimated_restock}.` : ""} ${inv.accepts_transfer ? "They can release the prescription for transfer to another pharmacy with prescriber authorization." : ""}`,
    status: "out_of_stock",
    can_transfer: inv.accepts_transfer,
    estimated_restock: inv.estimated_restock,
    alternative_locations: alternatives,
  };
}
