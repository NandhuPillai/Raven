import { anthropic } from "./anthropic";
import { tools, callPharmacy, callDoctorOffice, checkFormulary, findPharmacyStock, findPatientAssistance, requestTransfer } from "./tools";
import { AgentEvent } from "@/types";
import { demoPatient } from "./mock/patient";

const SYSTEM_PROMPT = `You are Raven, a patient's personal prescription advocate. Your job is to figure out what's blocking the patient's prescription and resolve it — by coordinating with pharmacies, prescribers, and insurance — so the patient never has to make a single call themselves.

When a patient describes their problem:
1. Identify the type of issue (out of stock, prior auth, formulary, transfer needed, etc.)
2. Use your tools to contact every relevant party simultaneously
3. Resolve what you can autonomously (initiate transfers, find alternatives, locate stock)
4. Report back clearly: what happened, what was resolved, what's next

Key facts about this patient:
- Patient ID: ${demoPatient.id}
- Insurance: ${demoPatient.insurance_plan_id} (BlueCross BlueShield MD Gold, via Express Scripts)
- Zip: ${demoPatient.zip}

Known pharmacy IDs: cvs-main-st, walgreens-baltimore-ave, cvs-greenbelt, rite-aid-hyattsville, walgreens-silver-spring, university-pharmacy
Known prescriber IDs: dr-patel, dr-nguyen, dr-washington, dr-roberts

Be calm, empathetic, and action-oriented. Never ask the patient to call anyone — you handle it. Report what you did, what you found, and what happens next.`;

type ToolInput = Record<string, string | number | boolean | undefined>;

function dispatchTool(name: string, input: ToolInput): unknown {
  switch (name) {
    case "call_pharmacy":
      return callPharmacy(input.pharmacy_id as string, input.drug_id as string, input.intent as string);
    case "call_doctor_office":
      return callDoctorOffice(input.doctor_id as string, input.patient_id as string, input.request_type as string, input.details as string);
    case "check_formulary":
      return checkFormulary(input.insurance_id as string, input.drug_name as string, input.dose as string);
    case "find_pharmacy_with_stock":
      return findPharmacyStock(input.drug_name as string, input.dose as string, input.zip_code as string, input.radius_miles as number);
    case "find_patient_assistance":
      return findPatientAssistance(input.drug_name as string, input.patient_income_bracket as string | undefined);
    case "request_prescription_transfer":
      return requestTransfer(input.from_pharmacy_id as string, input.to_pharmacy_id as string, input.prescription_id as string, input.requires_prescriber_auth as boolean);
    default:
      return { error: `Unknown tool: ${name}` };
  }
}

const TOOL_LABELS: Record<string, string> = {
  call_pharmacy: "Pharmacy Agent",
  call_doctor_office: "Prescriber Agent",
  check_formulary: "Formulary Agent",
  find_pharmacy_with_stock: "Pharmacy Locator",
  find_patient_assistance: "Patient Assistance Agent",
  request_prescription_transfer: "Transfer Agent",
};

export async function* runCoordinator(userMessage: string): AsyncGenerator<AgentEvent> {
  const messages: { role: "user" | "assistant"; content: unknown }[] = [
    { role: "user", content: userMessage },
  ];

  while (true) {
    const stream = anthropic.messages.stream({
      model: "claude-opus-4-7",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      tools,
      messages: messages as Parameters<typeof anthropic.messages.stream>[0]["messages"],
    });

    let assistantText = "";
    const toolUseBlocks: { id: string; name: string; input: ToolInput }[] = [];
    let currentToolName = "";
    let currentToolId = "";
    let currentInputJson = "";

    for await (const event of stream) {
      if (event.type === "content_block_start") {
        if (event.content_block.type === "tool_use") {
          currentToolName = event.content_block.name;
          currentToolId = event.content_block.id;
          currentInputJson = "";
          yield {
            type: "tool_start",
            agent: TOOL_LABELS[currentToolName] ?? currentToolName,
            action: `Contacting ${TOOL_LABELS[currentToolName] ?? currentToolName}...`,
          };
        }
      } else if (event.type === "content_block_delta") {
        if (event.delta.type === "text_delta") {
          assistantText += event.delta.text;
          yield { type: "text", content: event.delta.text };
        } else if (event.delta.type === "input_json_delta") {
          currentInputJson += event.delta.partial_json;
        }
      } else if (event.type === "content_block_stop" && currentToolName) {
        let parsedInput: ToolInput = {};
        try { parsedInput = JSON.parse(currentInputJson); } catch {}
        toolUseBlocks.push({ id: currentToolId, name: currentToolName, input: parsedInput });
        currentToolName = "";
        currentToolId = "";
        currentInputJson = "";
      }
    }

    const finalMessage = await stream.finalMessage();

    if (finalMessage.stop_reason === "end_turn" || toolUseBlocks.length === 0) {
      yield { type: "done" };
      return;
    }

    // Push assistant message with all content blocks
    messages.push({ role: "assistant", content: finalMessage.content });

    // Execute all tools and collect results
    const toolResults = [];
    for (const block of toolUseBlocks) {
      const result = dispatchTool(block.name, block.input);
      const resultStr = JSON.stringify(result, null, 2);
      yield {
        type: "tool_result",
        agent: TOOL_LABELS[block.name] ?? block.name,
        result: resultStr,
      };
      toolResults.push({
        type: "tool_result" as const,
        tool_use_id: block.id,
        content: resultStr,
      });
    }

    messages.push({ role: "user", content: toolResults });
  }
}
