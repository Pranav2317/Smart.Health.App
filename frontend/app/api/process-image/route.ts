import { NextRequest, NextResponse } from "next/server";
import { createWorker } from "tesseract.js";
import path from "path";
import os from "os";

const nutrientPatterns: Record<string, RegExp> = {
  Calories: /calories\s+(\d+)/,
  "Total Fat": /total\s+fat\s+(\d+)g/,
  "Saturated Fat": /saturated\s+fat\s+(\d+)g/,
  "Trans Fat": /trans\s+fat\s+(\d+)g/,
  "Polyunsaturated Fat": /polyunsaturated\s+fat\s+(\d+\.?\d*)g/,
  "Monounsaturated Fat": /monounsaturated\s+fat\s+(\d+\.?\d*)g/,
  Cholesterol: /cholesterol\s+(\d+)mg/,
  Sodium: /sodium\s+(\d+)mg/,
  Potassium: /potassium\s+(\d+)mg/,
  "Total Carbohydrate": /total\s+carbohydrate\s+(\d+)g/,
  "Dietary Fiber": /dietary\s+fiber\s+(\d+)g/,
  Sugars: /sugars\s+(\d+)g/,
  Protein: /protein\s+(\d+)g/,
  "Vitamin A": /vitamin\s+a\s+(\d*)/,
  "Vitamin C": /vitamin\s+c\s+(\d*)/,
  Calcium: /calcium\s+(\d+)mg/,
  Iron: /iron\s+(\d+)mg/,
  "Vitamin D": /vitamin\s+d\s+(\d*)/,
  Thiamin: /thiamin\s+(\d*)/,
  Riboflavin: /riboflavin\s+(\d*)/,
  Niacin: /niacin\s+(\d*)/,
  "Vitamin B6": /vitamin\s+b6\s+(\d*)/,
  "Folic Acid": /folic\s+acid\s+(\d*)/,
  "Vitamin B12": /vitamin\s+b12\s+(\d*)/,
  "Pantothenic Acid": /pantothenic\s+acid\s+(\d*)/,
};

function cleanText(text: string): string {
  return text
    .replace(/\n/g, " ")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .replace(/[^\x00-\x7F]+/g, "")
    .replace(/[^a-z0-9%.,() ]+/g, "");
}

function parseNutritionFacts(text: string) {
  const cleanedText = cleanText(text);
  const data: Record<string, any> = {};

  for (const [nutrient, pattern] of Object.entries(nutrientPatterns)) {
    const match = cleanedText.match(pattern);
    if (match && match[1] !== "") {
      data[nutrient] = match[1];
    }
  }

  const percentages = Array.from(cleanedText.matchAll(/(\d+)%/g));
  if (percentages.length >= 2) {
    data["Daily Value"] = {
      "Total Fat %": Number(percentages[0][1]),
      "Total Carbohydrate %": Number(percentages[1][1]),
    };
  }

  return data;
}

export async function POST(request: NextRequest) {
  let worker: Awaited<ReturnType<typeof createWorker>> | null = null;
  try {
    const formData = await request.formData();
    const file = (formData.get("File") || formData.get("image")) as File | null;

    if (!file) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Resolve the worker script path explicitly so Next.js doesn't
    // try to serve them from the .next/ build directory (which causes MODULE_NOT_FOUND).
    const workerPath = path.join(
      process.cwd(),
      "node_modules",
      "tesseract.js",
      "src",
      "worker-script",
      "node",
      "index.js"
    );
    const cachePath = path.join(os.tmpdir(), "tesseract-cache");

    worker = await createWorker("eng", 1, {
      workerPath,
      cachePath,
      logger: () => {},
    });

    const { data } = await worker.recognize(buffer);
    const text = data.text || "";
    const parsedData = parseNutritionFacts(text);

    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error("Process Image API Route error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to process image" },
      { status: 500 }
    );
  } finally {
    if (worker) await worker.terminate();
  }
}
