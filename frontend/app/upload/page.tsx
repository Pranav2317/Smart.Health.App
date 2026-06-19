"use client";

import { useMemo, useState, ChangeEvent, FormEvent } from "react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Modal } from "../../components/ui/modal";
import { Skeleton } from "../../components/ui/skeleton";
import { useToast } from "../../components/ui/toast";
import { NutritionTable } from "../../components/NutritionTable";

// Function to extract numerical values from nutrient strings
function extractNutrientValueFromString(nutrient: string | undefined): number {
  if (!nutrient) return 0;
  return parseFloat(nutrient.replace(/[^\d.-]/g, '')) || 0; // Clean and convert to number
}

// Function to evaluate food health based on its nutrients
function evaluateHealth(data: any) {
  if (!data || typeof data !== 'object') {
    return {
      isHealthy: false,
      message: "⚠️ Invalid input data.",
      healthDetails: [],
      recommendations: [],
    };
  }

  const nutrients = {
    calories: extractNutrientValueFromString(data["Calories"]),
    totalFat: extractNutrientValueFromString(data["Total Fat"]),
    saturatedFat: extractNutrientValueFromString(data["Saturated Fat"]),
    transFat: extractNutrientValueFromString(data["Trans Fat"]),
    polyunsaturatedFat: extractNutrientValueFromString(data["Polyunsaturated Fat"]),
    monounsaturatedFat: extractNutrientValueFromString(data["Monounsaturated Fat"]),
    cholesterol: extractNutrientValueFromString(data["Cholesterol"]),
    sodium: extractNutrientValueFromString(data["Sodium"]),
    potassium: extractNutrientValueFromString(data["Potassium"]),
    totalCarbohydrate: extractNutrientValueFromString(data["Total Carbohydrate"]),
    dietaryFiber: extractNutrientValueFromString(data["Dietary Fiber"]),
    sugars: extractNutrientValueFromString(data["Sugars"]),
    protein: extractNutrientValueFromString(data["Protein"]),
    vitaminA: extractNutrientValueFromString(data["Vitamin A"]),
    vitaminC: extractNutrientValueFromString(data["Vitamin C"]),
    calcium: extractNutrientValueFromString(data["Calcium"]),
    iron: extractNutrientValueFromString(data["Iron"]),
    vitaminD: extractNutrientValueFromString(data["Vitamin D"]),
    thiamin: extractNutrientValueFromString(data["Thiamin"]),
    riboflavin: extractNutrientValueFromString(data["Riboflavin"]),
    niacin: extractNutrientValueFromString(data["Niacin"]),
    vitaminB6: extractNutrientValueFromString(data["Vitamin B6"]),
    folicAcid: extractNutrientValueFromString(data["Folic Acid"]),
    vitaminB12: extractNutrientValueFromString(data["Vitamin B12"]),
    pantothenicAcid: extractNutrientValueFromString(data["Pantothenic Acid"]),
  };

  // Define thresholds and conditions for health evaluation
  const thresholds = {
    calories: 250,
    sugars: 10,
    sodium: 150,
    saturatedFat: 3,
    transFat: 0,
    healthyFat: 1.5,  // Monounsaturated or polyunsaturated fat
    dietaryFiber: 3,
    protein: 3,
    vitaminA: 1,
    vitaminC: 1,
    calcium: 10,
    iron: 1,
    vitaminD: 1,
    vitaminB12: 1,
  };

  const healthDetails = [
    {
      nutrient: "Calories",
      value: nutrients.calories,
      threshold: thresholds.calories,
      isHealthy: nutrients.calories <= thresholds.calories,
      message: nutrients.calories <= thresholds.calories ? "✅ Within healthy range" : "⚠️ Too many calories",
    },
    {
      nutrient: "Sugars",
      value: nutrients.sugars,
      threshold: thresholds.sugars,
      isHealthy: nutrients.sugars <= thresholds.sugars,
      message: nutrients.sugars <= thresholds.sugars ? "✅ Low sugar content" : "⚠️ High sugar content",
    },
    {
      nutrient: "Sodium",
      value: nutrients.sodium,
      threshold: thresholds.sodium,
      isHealthy: nutrients.sodium <= thresholds.sodium,
      message: nutrients.sodium <= thresholds.sodium ? "✅ Low sodium" : "⚠️ High sodium",
    },
    {
      nutrient: "Saturated Fat",
      value: nutrients.saturatedFat,
      threshold: thresholds.saturatedFat,
      isHealthy: nutrients.saturatedFat <= thresholds.saturatedFat,
      message: nutrients.saturatedFat <= thresholds.saturatedFat ? "✅ Low saturated fat" : "⚠️ High saturated fat",
    },
    {
      nutrient: "Trans Fat",
      value: nutrients.transFat,
      threshold: thresholds.transFat,
      isHealthy: nutrients.transFat === thresholds.transFat,
      message: nutrients.transFat === thresholds.transFat ? "✅ No trans fat" : "⚠️ Contains trans fat",
    },
    {
      nutrient: "Healthy Fats (Mono/Polyunsaturated)",
      value: Math.max(nutrients.monounsaturatedFat, nutrients.polyunsaturatedFat),
      threshold: thresholds.healthyFat,
      isHealthy: Math.max(nutrients.monounsaturatedFat, nutrients.polyunsaturatedFat) >= thresholds.healthyFat,
      message: Math.max(nutrients.monounsaturatedFat, nutrients.polyunsaturatedFat) >= thresholds.healthyFat ? "✅ Contains healthy fats" : "⚠️ Lacks healthy fats",
    },
    {
      nutrient: "Dietary Fiber",
      value: nutrients.dietaryFiber,
      threshold: thresholds.dietaryFiber,
      isHealthy: nutrients.dietaryFiber >= thresholds.dietaryFiber,
      message: nutrients.dietaryFiber >= thresholds.dietaryFiber ? "✅ High fiber content" : "⚠️ Low fiber content",
    },
    {
      nutrient: "Protein",
      value: nutrients.protein,
      threshold: thresholds.protein,
      isHealthy: nutrients.protein >= thresholds.protein,
      message: nutrients.protein >= thresholds.protein ? "✅ Adequate protein" : "⚠️ Low protein",
    },
    {
      nutrient: "Vitamins & Minerals (A, C, Calcium, Iron)",
      value: nutrients.vitaminA && nutrients.vitaminC && nutrients.calcium && nutrients.iron,
      threshold: 1,
      isHealthy: nutrients.vitaminA > 0 && nutrients.vitaminC > 0 && nutrients.calcium >= 10 && nutrients.iron >= 1,
      message: nutrients.vitaminA > 0 && nutrients.vitaminC > 0 && nutrients.calcium >= 10 && nutrients.iron >= 1
        ? "✅ Nutrient-rich in vitamins and minerals"
        : "⚠️ Lacks key vitamins/minerals",
    },
  ];

  const isHealthy = healthDetails.every(detail => detail.isHealthy);
  const message = isHealthy ? "✅ This food is considered healthy." : "⚠️ This food may not be healthy.";

  // Generate dietary recommendations based on health details
  const recommendations = [];
  if (nutrients.sodium > 150) {
    recommendations.push("⚠️ High sodium content. Avoid for those with high blood pressure or heart conditions.");
  }
  if (nutrients.sugars > 10) {
    recommendations.push("⚠️ High sugar content. Not suitable for diabetics or those watching sugar intake.");
  }
  if (nutrients.dietaryFiber < 3) {
    recommendations.push("⚠️ Low in fiber. Consider adding fiber-rich foods to your diet for better digestion.");
  }
  if (nutrients.protein < 3) {
    recommendations.push("⚠️ Low protein. Might not be ideal for athletes or those needing high protein intake.");
  }
  if (nutrients.calcium < 10) {
    recommendations.push("⚠️ Low in calcium. Not suitable for those with low bone density or who need calcium-rich foods.");
  }
  if (nutrients.iron < 1) {
    recommendations.push("⚠️ Low iron content. Consider for people needing more iron (e.g., pregnant women).");
  }

  return {
    isHealthy,
    message,
    healthDetails,
    recommendations,
  };
}

export default function UploadPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [responseData, setResponseData] = useState<any>(null);
  const [tavilyData, setTavilyData] = useState<any>(null);
  const [groqRecommendations, setGroqRecommendations] = useState<any>(null);
  const [extractedText, setExtractedText] = useState("");
  const [rawOpen, setRawOpen] = useState(false);
  const { toast } = useToast();
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const OCR_API_URL = process.env.NEXT_PUBLIC_OCR_API_URL || API_URL?.replace(/\/process-image$/, "/ocr");
  const GROQ_API_URL = process.env.NEXT_PUBLIC_GROQ_API_URL; // Assuming you have this set in your environment variables

  const health = useMemo(() => evaluateHealth(responseData), [responseData]);
  const groqRaw = useMemo(
    () => groqRecommendations?.choices?.[0]?.message?.content || "",
    [groqRecommendations]
  );
  const groqParsed = useMemo(() => formatGroqResponse(groqRaw), [groqRaw]);

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setSuccess(false);
    setResponseData(null);
    setGroqRecommendations(null);

    if (!OCR_API_URL) {
      toast({ title: "Missing OCR API URL", description: "NEXT_PUBLIC_OCR_API_URL is not set.", variant: "danger" });
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch(OCR_API_URL, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("OCR request failed");

      const data = await response.json();
      console.log(data.text);
      setExtractedText(data.text || "");
    } catch (err) {
      console.error(err);
      toast({ title: "OCR failed", description: "Make sure the OCR backend is running.", variant: "danger" });
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedFile) {
      toast({ title: "Select an image first", description: "Choose a nutrition label photo to upload.", variant: "warning" });
      return;
    }
    if (!API_URL) {
      toast({ title: "Missing API URL", description: "NEXT_PUBLIC_API_URL is not set.", variant: "danger" });
      return;
    }

    const formData = new FormData();
    formData.append("File", selectedFile);
    
    try {
      setIsUploading(true);
      setSuccess(false);
      const res = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");

      const data = await res.json();
      setResponseData(data);
      setSuccess(true);
      toast({ title: "Upload complete", description: "Nutrition data extracted successfully.", variant: "success" });
const groqData = {
  nutrients: {
    calories: data["Calories"],
    totalFat: data["Total Fat"],
    saturatedFat: data["Saturated Fat"],
    transFat: data["Trans Fat"],
    polyunsaturatedFat: data["Polyunsaturated Fat"],
    monounsaturatedFat: data["Monounsaturated Fat"],
    cholesterol: data["Cholesterol"],
    sodium: data["Sodium"],
    potassium: data["Potassium"],
    totalCarbohydrate: data["Total Carbohydrate"],
    dietaryFiber: data["Dietary Fiber"],
    sugars: data["Sugars"],
    protein: data["Protein"],
    vitaminA: data["Vitamin A"],
    vitaminC: data["Vitamin C"],
    calcium: data["Calcium"],
    iron: data["Iron"],
    vitaminD: data["Vitamin D"],
    thiamin: data["Thiamin"],
    riboflavin: data["Riboflavin"],
    niacin: data["Niacin"],
    vitaminB6: data["Vitamin B6"],
    folicAcid: data["Folic Acid"],
    vitaminB12: data["Vitamin B12"],
    pantothenicAcid: data["Pantothenic Acid"],
  },
};
const groqPrompt = `
    Based on the nutritional values: ${JSON.stringify(groqData)}, 
    please analyze the potential health benefits, risks, and provide actionable recommendations.
    
    Health Benefits: 
    List the potential health benefits based on the nutrients provided (e.g., high fiber, low sugar, etc.).
    
    Health Risks:
    Identify any health risks based on high levels of certain nutrients (e.g., high sodium, sugar, etc.).
    
    Recommendations:
    Provide dietary recommendations or suggestions for improvement, based on the analysis of the nutritional values.
    `;
      // Pass the response data to Tavily API for more results
       const groqRes = await fetch(`https://api.groq.com/openai/v1/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_URL}`,
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",  // same model as the curl example
            messages: [
            {
                role: "user",
                content: groqPrompt
            },
            ],
        }),
        });

      if (groqRes.ok) {
        const groqRecommendations = await groqRes.json();
        // console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaa "+groqRecommendations)
        setGroqRecommendations(groqRecommendations);
      }

    //   if (tavilyRes.ok) {
    //     const tavilyData = await tavilyRes.json();
    //     console.log("Talllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllll"+tavilyData)
    //     setTavilyData(tavilyData);
    //   }

      // Reset file input after successful upload
      setSelectedFile(null);
      setPreviewUrl(null);

      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error(err);
      setSuccess(false);
      toast({ title: "Upload failed", description: "Please try again with a clearer photo.", variant: "danger" });
    } finally {
      setIsUploading(false);
    }
  }
function extractSectionContent(response, sectionTitle) {
    const content = response?.choices[0]?.message?.content || "";
    console.log("Full Response Content:", content); // Debugging log

    // Adjust the search for section titles by considering the `**`
    const startIndex = content.indexOf(`${sectionTitle}`);
    if (startIndex === -1) {
        console.log("start ssssssssssssdhbsjfhbfjdsf idsfigsfgsdfghdsgfhsdgfigds f hsdfhjdf");
        return [];  // Section not found, returning empty array
    }

    // Find where the section ends
    const endIndex = content.indexOf(startIndex + 1);
    if (endIndex === -1) {
        console.log("Section end not found.");
        return [content.slice(startIndex + sectionTitle.length).trim()]; // In case there's no bold title ending
    }

    // Slice the content between the start and end of the section
    const sectionContent = content.slice(startIndex + sectionTitle.length + 2, endIndex).trim();  // +2 for the bold mark
    console.log(`Extracted ${sectionTitle}:`, sectionContent); // Debugging log

    // Split the section into lines and filter out empty lines
    const formattedContent = sectionContent
        .split("\n")
        .map(line => line.trim())
        .filter(line => line !== "");

    console.log("Extracted section content:", formattedContent); // Debugging log

    return formattedContent;  // Return the formatted content
}

function formatGroqResponse(raw: string): {
  benefits: string[];
  risks: string[];
  recommendations: string[];
} {
  const sections = {
    benefits: [] as string[],
    risks: [] as string[],
    recommendations: [] as string[],
  };

  if (!raw) return sections;

  const content = raw
    .replace(/\*\*/g, "") // remove markdown bold
    .replace(/[\r\n]+/g, "\n")
    .trim();

  // Try to split using emoji-based anchors or fallback headers
  const parts = content.split(/✅\s*Health Benefits|⚠️\s*Health Risks|💡\s*Recommendations/i);

  // Match headings with extracted chunks
  if (parts.length >= 2) {
    // Check which comes first
    const benefitMatch = content.match(/✅\s*Health Benefits/i);
    const riskMatch = content.match(/⚠️\s*Health Risks/i);
    const recMatch = content.match(/💡\s*Recommendations/i);

    const order = [benefitMatch, riskMatch, recMatch]
      .map((m, i) => (m ? { index: m.index!, label: i } : null))
      .filter(Boolean)
      .sort((a, b) => a!.index - b!.index)
      .map((entry) => entry!.label);

    const orderedParts = parts.slice(1); // Remove the pre-heading text

    order.forEach((labelIndex, i) => {
      const sectionText = orderedParts[i]?.trim() || "";

      const lines = sectionText
        .split(/\n|(?<=\.)\s(?=[A-Z])/g) // Split by line or period+space+capital letter
        .map((s) => s.trim())
        .filter((s) => s.length > 0 && s.length < 300);

      if (labelIndex === 0) sections.benefits = lines;
      if (labelIndex === 1) sections.risks = lines;
      if (labelIndex === 2) sections.recommendations = lines;
    });
  }

  return sections;
}


return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-border bg-card shadow-sm">
        <div className="container-max py-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground">
              Upload
            </p>
            <h1 className="mt-4 text-balance font-semibold tracking-tight [font-size:clamp(1.9rem,3vw,3rem)] leading-[1.1]">
              Upload a Food Label
            </h1>
            <p className="mt-3 max-w-2xl text-muted-foreground [font-size:clamp(1rem,1.4vw,1.125rem)]">
              Get instant AI insights from any nutrition label.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card shadow-sm">
          <div className="border-b border-border px-6 py-4">
            <div className="text-sm font-semibold">Upload</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Choose a clear, well-lit photo of the nutrition label.
            </div>
          </div>

          <div className="p-6">
            <label
              htmlFor="file-upload"
              className="group flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-background/60 p-8 text-center transition-colors hover:bg-muted/60"
            >
              <input
                id="file-upload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="sr-only"
                aria-label="Upload a label image"
              />

              {previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt="Selected label preview"
                  className="max-h-56 w-auto rounded-lg border border-border shadow-sm"
                />
              ) : (
                <>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-2xl" aria-hidden="true">
                    📤
                  </div>
                  <div className="mt-4 text-sm font-semibold text-foreground">
                    Click to choose an image
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">PNG, JPG, or WebP</div>
                </>
              )}

              {selectedFile ? (
                <div className="mt-4 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground">
                  Selected: <span className="font-medium text-foreground">{selectedFile.name}</span>
                </div>
              ) : null}
            </label>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button type="submit" disabled={!selectedFile || isUploading} className="w-full sm:w-auto">
                {isUploading ? "Uploading…" : success ? "Uploaded" : "Upload"}
              </Button>

              {responseData ? (
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full sm:w-auto"
                  onClick={() => setRawOpen(true)}
                >
                  View raw response
                </Button>
              ) : null}
            </div>

            <div className="mt-4 text-xs text-muted-foreground">
              Tip: keep the label flat and avoid glare.
            </div>

            {extractedText ? (
              <div className="mt-4 rounded-xl border border-border bg-background p-4">
                <h3 className="text-sm font-semibold">Extracted Text</h3>
                <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap text-xs text-muted-foreground">
                  {extractedText}
                </pre>
              </div>
            ) : null}
          </div>
        </form>

        <div className="space-y-6">
          {isUploading ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-6 w-20" />
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <Skeleton className="h-14" />
                  <Skeleton className="h-14" />
                  <Skeleton className="h-14" />
                  <Skeleton className="h-14" />
                </div>
              </div>
              <Skeleton className="h-64 w-full rounded-2xl" />
            </div>
          ) : success && responseData ? (
            <>
              <div className="rounded-2xl border border-border bg-card shadow-sm">
                <div className="border-b border-border px-6 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold">Health evaluation</div>
                    <Badge variant={health.isHealthy ? "success" : "danger"}>
                      {health.isHealthy ? "Healthy" : "Needs attention"}
                    </Badge>
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">{health.message}</div>
                </div>

                <div className="p-6">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {health.healthDetails.map((detail: any, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-start justify-between gap-3 rounded-xl border border-border bg-background p-4"
                      >
                        <div>
                          <div className="text-sm font-semibold text-foreground">{detail.nutrient}</div>
                          <div className="mt-1 text-sm text-muted-foreground">{detail.message}</div>
                        </div>
                        <Badge variant={detail.isHealthy ? "success" : "danger"}>
                          {detail.isHealthy ? "OK" : "High"}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  {health.recommendations.length > 0 ? (
                    <div className="mt-6 rounded-xl border border-border bg-muted/40 p-4">
                      <div className="text-sm font-semibold">Dietary recommendations</div>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                        {health.recommendations.map((rec: string, idx: number) => (
                          <li key={idx}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>

              <NutritionTable title="Extracted nutrients" data={responseData} />

              {groqRecommendations ? (
                <div className="rounded-2xl border border-border bg-card shadow-sm">
                  <div className="border-b border-border px-6 py-4">
                    <div className="text-sm font-semibold">AI-generated nutrition insights</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      Summarized benefits, risks, and recommendations.
                    </div>
                  </div>

                  <div className="grid gap-6 p-6 lg:grid-cols-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="success">Benefits</Badge>
                        <span className="text-sm font-semibold">Health benefits</span>
                      </div>
                      {groqParsed.benefits.length > 0 ? (
                        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                          {groqParsed.benefits.map((item: string, i: number) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <div className="mt-3 text-sm text-muted-foreground">No benefits detected.</div>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="danger">Risks</Badge>
                        <span className="text-sm font-semibold">Health risks</span>
                      </div>
                      {groqParsed.risks.length > 0 ? (
                        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                          {groqParsed.risks.map((item: string, i: number) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <div className="mt-3 text-sm text-muted-foreground">No risks detected.</div>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="default">Tips</Badge>
                        <span className="text-sm font-semibold">Recommendations</span>
                      </div>
                      {groqParsed.recommendations.length > 0 ? (
                        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                          {groqParsed.recommendations.map((item: string, i: number) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <div className="mt-3 text-sm text-muted-foreground">No recommendations detected.</div>
                      )}
                    </div>
                  </div>
                </div>
              ) : null}
            </>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="text-sm font-semibold">No results yet</div>
              <div className="mt-2 text-sm text-muted-foreground">
                Upload a label image to see nutrition extraction, health evaluation, and AI insights.
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal
        open={rawOpen}
        onOpenChange={setRawOpen}
        title="Server response"
        description="Raw JSON returned by the existing backend API."
        size="lg"
      >
        <pre className="max-h-[60vh] overflow-auto rounded-lg border border-border bg-background p-4 text-xs text-foreground">
          {responseData ? JSON.stringify(responseData, null, 2) : "No data"}
        </pre>
      </Modal>
    </section>
  );
}
