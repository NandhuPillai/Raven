import { TransferResult } from "@/types";
import { getPharmacyById } from "@/lib/mock/pharmacies";

let transferCounter = 1000;

export function requestTransfer(
  fromPharmacyId: string,
  toPharmacyId: string,
  prescriptionId: string,
  requiresPrescriberAuth: boolean
): TransferResult {
  const from = getPharmacyById(fromPharmacyId);
  const to = getPharmacyById(toPharmacyId);

  if (!from || !to) {
    return {
      transfer_id: `TXF-ERR-${++transferCounter}`,
      status: "failed",
    };
  }

  if (requiresPrescriberAuth) {
    return {
      transfer_id: `TXF-${++transferCounter}`,
      status: "initiated",
      eta_minutes: 45,
    };
  }

  return {
    transfer_id: `TXF-${++transferCounter}`,
    status: "completed",
    eta_minutes: 15,
  };
}
