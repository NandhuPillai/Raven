import { DoctorCallResult } from "@/types";
import { getPrescriberById } from "@/lib/mock/prescribers";

export function callDoctorOffice(
  doctorId: string,
  patientId: string,
  requestType: string,
  details: string
): DoctorCallResult {
  const doctor = getPrescriberById(doctorId);
  if (!doctor) {
    return {
      transcript: `Unable to reach provider (ID: ${doctorId}). No record found.`,
      response: "office_closed",
    };
  }

  if (requestType === "transfer_authorization" || requestType === "transfer" || details.toLowerCase().includes("transfer")) {
    return {
      transcript: `Called ${doctor.practice_name} (${doctor.phone}). Spoke with ${doctor.name}'s medical assistant, Sarah. Explained the situation — CVS Main St is out of stock due to the national Adderall XR shortage. Requested authorization to transfer the prescription to Walgreens on Baltimore Ave, which has confirmed stock. Sarah placed a note in the chart and confirmed Dr. ${doctor.name.split(" ").pop()} approves the transfer. Authorization faxed to Walgreens (301) 555-0187.`,
      response: "approved",
      action_taken: "Transfer authorization faxed to Walgreens Baltimore Ave. Prescription released from CVS Main St.",
      follow_up_eta: "30-45 minutes for transfer to complete",
    };
  }

  if (requestType === "new_rx" || requestType === "renewal") {
    return {
      transcript: `Called ${doctor.practice_name} (${doctor.phone}). Left message for ${doctor.name} regarding prescription renewal for patient ${patientId}. Office will call back within 24 hours.`,
      response: "needs_review",
      follow_up_eta: "24 hours",
    };
  }

  return {
    transcript: `Called ${doctor.practice_name} (${doctor.phone}). Spoke with front desk regarding: ${details}. They will relay the message to ${doctor.name}.`,
    response: "needs_review",
    follow_up_eta: "2-4 hours",
  };
}
