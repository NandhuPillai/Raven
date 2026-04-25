import Anthropic from "@anthropic-ai/sdk";

export const tools: Anthropic.Tool[] = [
  {
    name: "call_pharmacy",
    description: "Place a call to a pharmacy to inquire about a prescription's status, stock, or to request an action like a transfer.",
    input_schema: {
      type: "object" as const,
      properties: {
        pharmacy_id: { type: "string", description: "The pharmacy ID (e.g. cvs-main-st, walgreens-baltimore-ave)" },
        drug_id: { type: "string", description: "The drug ID to inquire about (e.g. adderall-xr-20mg)" },
        intent: { type: "string", description: "What you want to find out or request" },
      },
      required: ["pharmacy_id", "drug_id", "intent"],
    },
  },
  {
    name: "call_doctor_office",
    description: "Contact a prescriber's office to request a prescription action (transfer, renewal, PA support).",
    input_schema: {
      type: "object" as const,
      properties: {
        doctor_id: { type: "string", description: "The doctor ID (e.g. dr-patel)" },
        patient_id: { type: "string", description: "The patient ID" },
        request_type: { type: "string", description: "Type of request: transfer_authorization, new_rx, renewal, pa_support" },
        details: { type: "string", description: "Specific details of the request" },
      },
      required: ["doctor_id", "patient_id", "request_type", "details"],
    },
  },
  {
    name: "check_formulary",
    description: "Look up insurance/PBM coverage for a drug, including alternatives and prior auth requirements.",
    input_schema: {
      type: "object" as const,
      properties: {
        insurance_id: { type: "string", description: "Insurance plan ID (e.g. bcbs-md-gold)" },
        drug_name: { type: "string", description: "Drug name or ID (e.g. adderall-xr-20mg)" },
        dose: { type: "string", description: "Dose (e.g. 20mg)" },
      },
      required: ["insurance_id", "drug_name", "dose"],
    },
  },
  {
    name: "find_pharmacy_with_stock",
    description: "Find nearby pharmacies that currently have a specific drug in stock.",
    input_schema: {
      type: "object" as const,
      properties: {
        drug_name: { type: "string", description: "Drug name or ID" },
        dose: { type: "string", description: "Dose (e.g. 20mg)" },
        zip_code: { type: "string", description: "Patient zip code" },
        radius_miles: { type: "number", description: "Search radius in miles" },
      },
      required: ["drug_name", "dose", "zip_code", "radius_miles"],
    },
  },
  {
    name: "find_patient_assistance",
    description: "Search for manufacturer copay cards, patient assistance programs, and discount options for a drug.",
    input_schema: {
      type: "object" as const,
      properties: {
        drug_name: { type: "string", description: "Drug name or ID" },
        patient_income_bracket: { type: "string", description: "Optional: low, medium, high" },
      },
      required: ["drug_name"],
    },
  },
  {
    name: "request_prescription_transfer",
    description: "Initiate a prescription transfer from one pharmacy to another.",
    input_schema: {
      type: "object" as const,
      properties: {
        from_pharmacy_id: { type: "string", description: "Source pharmacy ID" },
        to_pharmacy_id: { type: "string", description: "Destination pharmacy ID" },
        prescription_id: { type: "string", description: "Prescription ID or drug name" },
        requires_prescriber_auth: { type: "boolean", description: "True for controlled substances" },
      },
      required: ["from_pharmacy_id", "to_pharmacy_id", "prescription_id", "requires_prescriber_auth"],
    },
  },
];

export { callPharmacy } from "./callPharmacy";
export { callDoctorOffice } from "./callDoctorOffice";
export { checkFormulary } from "./checkFormulary";
export { findPharmacyStock } from "./findPharmacyStock";
export { findPatientAssistance } from "./findPatientAssistance";
export { requestTransfer } from "./requestTransfer";
