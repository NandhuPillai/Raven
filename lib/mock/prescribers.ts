import { Prescriber } from "@/types";

export const prescribers: Prescriber[] = [
  {
    id: "dr-patel",
    name: "Dr. Priya Patel",
    practice_name: "Maryland Family Medicine",
    address: "3301 University Boulevard",
    city: "College Park",
    state: "MD",
    zip: "20740",
    phone: "(301) 555-0156",
    fax: "(301) 555-0157",
    specialty: "Family Medicine",
  },
  {
    id: "dr-nguyen",
    name: "Dr. Michael Nguyen",
    practice_name: "Greenbelt Internal Medicine",
    address: "7500 Hanover Parkway",
    city: "Greenbelt",
    state: "MD",
    zip: "20770",
    phone: "(301) 555-0278",
    fax: "(301) 555-0279",
    specialty: "Internal Medicine",
  },
  {
    id: "dr-washington",
    name: "Dr. Keisha Washington",
    practice_name: "Capital Region Psychiatry",
    address: "8500 Georgia Avenue",
    city: "Silver Spring",
    state: "MD",
    zip: "20910",
    phone: "(301) 555-0391",
    fax: "(301) 555-0392",
    specialty: "Psychiatry",
  },
  {
    id: "dr-roberts",
    name: "Dr. James Roberts",
    practice_name: "Hyattsville Family Health",
    address: "6200 Belcrest Road",
    city: "Hyattsville",
    state: "MD",
    zip: "20782",
    phone: "(301) 555-0423",
    fax: "(301) 555-0424",
    specialty: "Family Medicine",
  },
];

export function getPrescriberById(id: string): Prescriber | undefined {
  return prescribers.find((p) => p.id === id);
}
