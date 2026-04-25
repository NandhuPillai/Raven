import { Drug, DrugAlternative } from "@/types";

interface DrugWithFormularyHints extends Drug {
  typical_pa_reasons: string[];
}

export const drugs: DrugWithFormularyHints[] = [
  {
    id: "adderall-xr-20mg",
    name: "Adderall XR 20mg",
    generic_name: "amphetamine/dextroamphetamine extended-release",
    brand_name: "Adderall XR",
    dose: "20mg",
    form: "capsule",
    controlled: true,
    schedule: "II",
    manufacturer: "Takeda Pharmaceuticals",
    shortage_status: "National shortage ongoing since 2022 (FDA confirmed)",
    alternatives: ["adderall-xr-10mg", "vyvanse-40mg", "amphetamine-salts-20mg"],
    typical_pa_reasons: ["quantity limit exceeded", "age criteria", "ADHD diagnosis required"],
  },
  {
    id: "adderall-xr-10mg",
    name: "Adderall XR 10mg",
    generic_name: "amphetamine/dextroamphetamine extended-release",
    brand_name: "Adderall XR",
    dose: "10mg",
    form: "capsule",
    controlled: true,
    schedule: "II",
    manufacturer: "Takeda Pharmaceuticals",
    alternatives: ["adderall-xr-20mg", "amphetamine-salts-20mg"],
    typical_pa_reasons: [],
  },
  {
    id: "vyvanse-40mg",
    name: "Vyvanse 40mg",
    generic_name: "lisdexamfetamine dimesylate",
    brand_name: "Vyvanse",
    dose: "40mg",
    form: "capsule",
    controlled: true,
    schedule: "II",
    manufacturer: "Takeda Pharmaceuticals",
    alternatives: ["adderall-xr-20mg", "amphetamine-salts-20mg"],
    typical_pa_reasons: ["step therapy — must try Adderall XR first"],
  },
  {
    id: "amphetamine-salts-20mg",
    name: "Amphetamine Salts 20mg",
    generic_name: "amphetamine/dextroamphetamine",
    brand_name: "Adderall (generic)",
    dose: "20mg",
    form: "tablet",
    controlled: true,
    schedule: "II",
    manufacturer: "Teva Pharmaceuticals",
    alternatives: ["adderall-xr-20mg"],
    typical_pa_reasons: [],
  },
  {
    id: "ozempic-1mg",
    name: "Ozempic 1mg",
    generic_name: "semaglutide",
    brand_name: "Ozempic",
    dose: "1mg",
    form: "injection pen",
    controlled: false,
    manufacturer: "Novo Nordisk",
    alternatives: [],
    typical_pa_reasons: ["diabetes diagnosis required", "BMI criteria", "step therapy"],
  },
  {
    id: "lisinopril-10mg",
    name: "Lisinopril 10mg",
    generic_name: "lisinopril",
    brand_name: "Prinivil",
    dose: "10mg",
    form: "tablet",
    controlled: false,
    manufacturer: "Zestril (Astra Zeneca) / generics",
    alternatives: [],
    typical_pa_reasons: [],
  },
  {
    id: "atorvastatin-20mg",
    name: "Atorvastatin 20mg",
    generic_name: "atorvastatin calcium",
    brand_name: "Lipitor",
    dose: "20mg",
    form: "tablet",
    controlled: false,
    manufacturer: "Pfizer / generics",
    alternatives: [],
    typical_pa_reasons: [],
  },
];

export function getDrugById(id: string): DrugWithFormularyHints | undefined {
  return drugs.find((d) => d.id === id);
}

export function getDrugAlternatives(drugId: string): DrugAlternative[] {
  const drug = getDrugById(drugId);
  if (!drug) return [];
  return drug.alternatives.map((altId) => {
    const alt = getDrugById(altId);
    return {
      drug_name: alt?.name ?? altId,
      dose: alt?.dose ?? "",
      covered: true,
      tier: altId.includes("generic") || altId.includes("salts") ? 2 : 3,
      copay_estimate: altId.includes("salts") ? 15 : altId.includes("10mg") ? 35 : 55,
      requires_pa: altId === "vyvanse-40mg",
      note: altId === "adderall-xr-10mg" ? "Two capsules = equivalent dose" : undefined,
    };
  });
}
