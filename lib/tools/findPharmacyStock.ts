import { PharmacyStockResult } from "@/types";
import { pharmacies } from "@/lib/mock/pharmacies";

export function findPharmacyStock(drugName: string, dose: string, zipCode: string, radiusMiles: number): PharmacyStockResult {
  const drugId = drugName.toLowerCase().replace(/\s+/g, "-") + "-" + dose.toLowerCase();

  const results = pharmacies
    .filter((p) => p.distance_from_patient_miles <= radiusMiles)
    .map((p) => {
      const inv = p.inventory.find((i) => i.drug_id === drugId);
      return {
        id: p.id,
        name: p.name,
        address: `${p.address}, ${p.city}, ${p.state} ${p.zip}`,
        distance_miles: p.distance_from_patient_miles,
        in_stock: inv?.in_stock ?? false,
        accepts_transfer: inv?.accepts_transfer ?? p.accepts_new_prescriptions,
      };
    })
    .sort((a, b) => a.distance_miles - b.distance_miles);

  return { pharmacies: results };
}
